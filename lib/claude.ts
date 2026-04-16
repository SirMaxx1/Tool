import Anthropic from '@anthropic-ai/sdk';
import type { RawPageData } from './scraper';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface BrandDNA {
  businessName: string;
  industry: string;
  primaryColor: string;
  secondaryColors: string[];
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  headingFont: string;
  bodyFont: string;
  personality: string;
  tagline: string;
  services: string[];
  tone: string;
}

const DNA_SYSTEM_PROMPT = `You are a brand design analyst. Your job is to extract the visual and brand DNA from website source code. You must return a single valid JSON object — no markdown, no code fences, no extra text.`;

const DNA_USER_TEMPLATE = (data: RawPageData) => `
Analyze this website's CSS and text content to extract its brand DNA.

PAGE TITLE: ${data.title}
PAGE DESCRIPTION: ${data.description}
THEME COLOR META TAG: ${data.themeColor}
PAGE TEXT SAMPLE:
${data.pageText}

CSS/STYLES:
${data.cssBlob}

Return ONLY this JSON structure (fill in all fields, make educated guesses if needed):
{
  "businessName": "string - company name",
  "industry": "string - e.g. SaaS, Restaurant, Law Firm, E-commerce, Healthcare",
  "primaryColor": "#xxxxxx - most prominent brand color (hex)",
  "secondaryColors": ["#xxxxxx", "#xxxxxx"],
  "accentColor": "#xxxxxx - CTA/button color (hex)",
  "backgroundColor": "#xxxxxx - main background color",
  "textColor": "#xxxxxx - main body text color",
  "headingFont": "font name for headings",
  "bodyFont": "font name for body text",
  "personality": "one of: professional, playful, luxury, technical, friendly, bold, minimal",
  "tagline": "main tagline or value proposition",
  "services": ["service1", "service2", "service3"],
  "tone": "one of: formal, casual, inspirational, authoritative, conversational"
}
`;

export async function analyzeDNA(data: RawPageData): Promise<BrandDNA> {
  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    system: DNA_SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: DNA_USER_TEMPLATE(data),
      },
    ],
  });

  const text = message.content
    .filter((b) => b.type === 'text')
    .map((b) => (b as { type: 'text'; text: string }).text)
    .join('');

  // Strip any accidental markdown fences
  const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

  try {
    return JSON.parse(cleaned) as BrandDNA;
  } catch {
    // Retry with a stricter prompt if parsing fails
    const retry = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: DNA_SYSTEM_PROMPT,
      messages: [
        { role: 'user', content: DNA_USER_TEMPLATE(data) },
        {
          role: 'assistant',
          content: 'Here is the brand DNA JSON:\n{',
        },
      ],
    });
    const retryText =
      '{' +
      retry.content
        .filter((b) => b.type === 'text')
        .map((b) => (b as { type: 'text'; text: string }).text)
        .join('');
    return JSON.parse(retryText.replace(/```/g, '').trim()) as BrandDNA;
  }
}

export function buildGeneratePrompt(dna: BrandDNA): string {
  return `Create a complete, modern 2024 redesign website for this brand.

BRAND DNA:
${JSON.stringify(dna, null, 2)}

REQUIREMENTS:
1. Self-contained: all CSS inline in <style> tags, no external CSS, only Google Fonts import allowed
2. Use CSS custom properties (--primary, --secondary, --accent, --bg, --text) based on the brand colors
3. Import 1-2 Google Fonts that match the brand personality (${dna.headingFont}, ${dna.bodyFont})
4. 6 sections:
   - Nav: sticky, transparent → solid on scroll, logo text + nav links
   - Hero: full-height, animated gradient mesh background, headline + subline + CTA button
   - Services: 3-column card grid with glassmorphism cards and icons (use SVG or unicode emoji)
   - About: two-column layout with a large decorative shape and brand story paragraph
   - Stats: 4 animated counters (e.g. "2,000+ clients", "15 years", etc. — make them realistic for ${dna.industry})
   - Testimonials: horizontal scroll or 3 cards with quote marks
   - Footer: logo, links, copyright
5. Modern design patterns:
   - Glassmorphism cards (backdrop-filter: blur + rgba background)
   - Subtle CSS animations: fadeInUp on scroll (use IntersectionObserver in <script>)
   - Gradient text for main headline
   - Hover effects on cards and buttons
   - Smooth scroll behavior
6. Fully responsive (CSS Grid + Flexbox, mobile-first)
7. Use the brand's actual tagline, services, and tone in the copy
8. Business name: ${dna.businessName}, Industry: ${dna.industry}

Return the complete <!DOCTYPE html>...</html> document now:`;
}
