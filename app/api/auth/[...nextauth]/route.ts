import { handlers, ownerAuthConfigured } from '@/lib/owner-auth';

export function GET(request: Parameters<typeof handlers.GET>[0]) {
  if (!ownerAuthConfigured) return new Response('Owner sign-in unavailable', { status: 503 });
  return handlers.GET(request);
}

export function POST(request: Parameters<typeof handlers.POST>[0]) {
  if (!ownerAuthConfigured) return new Response('Owner sign-in unavailable', { status: 503 });
  return handlers.POST(request);
}
