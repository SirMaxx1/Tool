import { NextRequest, NextResponse } from 'next/server';
import { fetchPage, extractRawData } from '@/lib/scraper';
import { analyzeDNA } from '@/lib/claude';

export async function POST(req: NextRequest) {
  let url: string;
  try {
    const body = await req.json();
    url = body.url as string;
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }
    // Ensure protocol
    if (!/^https?:\/\//i.test(url)) {
      url = 'https://' + url;
    }
    new URL(url); // validate
  } catch {
    return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 });
  }

  try {
    const html = await fetchPage(url);
    const rawData = await extractRawData(html, url);
    const dna = await analyzeDNA(rawData);
    return NextResponse.json({ dna, originalUrl: url });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    if (message.includes('fetch') || message.includes('abort') || message.includes('ENOTFOUND')) {
      return NextResponse.json(
        {
          error: `Could not reach ${url}. The site may be blocking automated requests. Try a different URL.`,
        },
        { status: 422 }
      );
    }
    return NextResponse.json(
      { error: `Analysis failed: ${message}` },
      { status: 500 }
    );
  }
}
