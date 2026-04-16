import { NextRequest } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { buildGeneratePrompt } from '@/lib/claude';
import type { BrandDNA } from '@/lib/claude';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  let dna: BrandDNA;
  try {
    const body = await req.json();
    dna = body.dna as BrandDNA;
    if (!dna || !dna.businessName) {
      return new Response(JSON.stringify({ error: 'Brand DNA is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const prompt = buildGeneratePrompt(dna);

  const stream = await client.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: 8000,
    system: `You are a world-class frontend web designer. You create stunning, modern, self-contained single-page websites. Return ONLY the complete HTML document starting with <!DOCTYPE html> — no explanations, no markdown, just pure HTML.`,
    messages: [{ role: 'user', content: prompt }],
  });

  const encoder = new TextEncoder();

  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          if (
            chunk.type === 'content_block_delta' &&
            chunk.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(chunk.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
  });

  return new Response(readable, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'X-Accel-Buffering': 'no',
    },
  });
}
