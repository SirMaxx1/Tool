import * as cheerio from 'cheerio';

const FETCH_TIMEOUT = 10000;
const MAX_CSS_BYTES = 40000;
const MAX_CSS_FILES = 3;

const BROWSER_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
  Accept:
    'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  'Accept-Language': 'en-US,en;q=0.9',
  'Accept-Encoding': 'gzip, deflate, br',
  'Cache-Control': 'no-cache',
};

export interface RawPageData {
  cssBlob: string;
  pageText: string;
  title: string;
  description: string;
  faviconUrl: string;
  baseUrl: string;
  themeColor: string;
}

function resolveUrl(href: string, baseUrl: string): string {
  try {
    return new URL(href, baseUrl).href;
  } catch {
    return '';
  }
}

export async function fetchPage(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
  try {
    const res = await fetch(url, {
      headers: BROWSER_HEADERS,
      signal: controller.signal,
      redirect: 'follow',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchCssFile(url: string): Promise<string> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(url, { headers: BROWSER_HEADERS, signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return '';
    const text = await res.text();
    return text.slice(0, MAX_CSS_BYTES / MAX_CSS_FILES);
  } catch {
    return '';
  }
}

export async function extractRawData(html: string, pageUrl: string): Promise<RawPageData> {
  const $ = cheerio.load(html);
  const baseUrl = pageUrl;

  // --- Extract page metadata ---
  const title = $('title').text().trim() || $('meta[property="og:title"]').attr('content') || '';
  const description =
    $('meta[name="description"]').attr('content') ||
    $('meta[property="og:description"]').attr('content') ||
    '';
  const themeColor = $('meta[name="theme-color"]').attr('content') || '';

  // Favicon
  const faviconHref =
    $('link[rel="icon"]').attr('href') ||
    $('link[rel="shortcut icon"]').attr('href') ||
    $('link[rel="apple-touch-icon"]').attr('href') ||
    '/favicon.ico';
  const faviconUrl = resolveUrl(faviconHref, baseUrl);

  // --- Extract text content ---
  $('script, style, noscript, svg, img, [hidden], [aria-hidden="true"]').remove();
  const pageText = [
    title,
    description,
    ...$('h1, h2, h3').map((_, el) => $(el).text().trim()).get(),
    ...$('p, li, a, button, span').map((_, el) => $(el).text().trim()).get().slice(0, 80),
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .slice(0, 5000);

  // --- Reload to get full HTML for CSS extraction ---
  const $full = cheerio.load(html);

  // Inline <style> blocks
  const inlineStyles: string[] = [];
  $full('style').each((_, el) => {
    inlineStyles.push($full(el).html() || '');
  });

  // Inline style attributes (sample first 200)
  const inlineAttr: string[] = [];
  $full('[style]')
    .slice(0, 200)
    .each((_, el) => {
      const s = $full(el).attr('style');
      if (s) inlineAttr.push(s);
    });

  // External stylesheet URLs
  const cssUrls: string[] = [];
  $full('link[rel="stylesheet"]').each((_, el) => {
    const href = $full(el).attr('href');
    if (href) {
      const resolved = resolveUrl(href, baseUrl);
      if (resolved && !resolved.includes('fonts.googleapis.com')) {
        cssUrls.push(resolved);
      }
    }
  });

  // Fetch CSS files (capped)
  const cssFilesContent = await Promise.all(
    cssUrls.slice(0, MAX_CSS_FILES).map((u) => fetchCssFile(u))
  );

  // Build CSS blob
  const cssBlob = [
    ...inlineStyles,
    `/* inline style attrs */ ${inlineAttr.join('; ')}`,
    ...cssFilesContent,
  ]
    .join('\n')
    .slice(0, MAX_CSS_BYTES);

  return {
    cssBlob,
    pageText,
    title,
    description,
    faviconUrl,
    baseUrl,
    themeColor,
  };
}
