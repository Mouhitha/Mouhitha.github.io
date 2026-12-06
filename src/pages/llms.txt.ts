import type { APIRoute } from 'astro';
import { buildAgentMarkdown } from '../data/profile';

export const GET: APIRoute = () => {
  return new Response(buildAgentMarkdown(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
