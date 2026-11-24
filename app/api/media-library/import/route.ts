import { timingSafeEqual } from 'node:crypto';
import { PutObjectCommand } from '@aws-sdk/client-s3';
import { getMediaStorage } from '@/lib/media-storage';
import inventory from '@/lib/media-registry.json';

export const dynamic = 'force-dynamic';
const maxBytes = 4_000_000;

export async function PUT(request: Request) {
  const secret = process.env.MEDIA_IMPORT_KEY;
  const supplied = Buffer.from(request.headers.get('Authorization') || '');
  const expected = Buffer.from(`Bearer ${secret}`);
  if (!secret || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return new Response('Unauthorized', { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const variant = searchParams.get('variant');
  if (!inventory.some(photo => photo.id === id) || (variant !== 'web' && variant !== 'thumb')) {
    return new Response('Invalid asset', { status: 400 });
  }

  if (Number(request.headers.get('Content-Length')) > maxBytes) {
    return new Response('Image too large', { status: 413 });
  }
  const body = Buffer.from(await request.arrayBuffer());
  if (body.length > maxBytes) return new Response('Image too large', { status: 413 });
  if (body.toString('ascii', 0, 4) !== 'RIFF' || body.toString('ascii', 8, 12) !== 'WEBP') {
    return new Response('Expected WebP', { status: 400 });
  }

  const storage = getMediaStorage();
  if (!storage) return new Response('Storage unavailable', { status: 503 });
  try {
    const object = await storage.client.send(new PutObjectCommand({
      Bucket: storage.bucket,
      Key: `photos/${id}/${variant}.webp`,
      Body: body,
      ContentType: 'image/webp',
    }));
    return Response.json({ saved: true, id, variant, bytes: body.length, etag: object.ETag });
  } catch {
    return new Response('Storage unavailable', { status: 503 });
  }
}
