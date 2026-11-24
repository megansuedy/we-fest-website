import { GetObjectCommand, S3ServiceException } from '@aws-sdk/client-s3';
import { getOwner } from '@/lib/owner-auth';
import { getMediaStorage } from '@/lib/media-storage';
import inventory from '@/lib/media-registry.json';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string; variant: string }> },
) {
  const { id, variant } = await params;
  const photo = inventory.find(entry => entry.id === id);
  if (!photo || !['web', 'thumb'].includes(variant)) {
    return new Response('Not found', { status: 404 });
  }

  const isRestricted = photo.approval === 'Needs approval';
  if (isRestricted && !(await getOwner())) {
    return new Response('Approval required', {
      status: 403,
      headers: { 'Cache-Control': 'private, no-store' },
    });
  }

  const storage = getMediaStorage();
  if (!storage) return new Response('Media storage unavailable', { status: 503 });

  try {
    const object = await storage.client.send(new GetObjectCommand({
      Bucket: storage.bucket,
      Key: `photos/${id}/${variant}.webp`,
    }));
    const headers = new Headers({
      'Content-Type': 'image/webp',
      'Cache-Control': isRestricted ? 'private, no-store' : 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
    });
    if (object.ETag) {
      headers.set('ETag', object.ETag);
      if (request.headers.get('If-None-Match') === object.ETag) {
        await object.Body?.transformToWebStream().cancel();
        return new Response(null, { status: 304, headers });
      }
    }
    return new Response(object.Body?.transformToWebStream(), { headers });
  } catch (error) {
    if (error instanceof S3ServiceException && error.name === 'NoSuchKey') {
      return new Response('Image not imported', { status: 404 });
    }
    return new Response('Media storage unavailable', { status: 503 });
  }
}
