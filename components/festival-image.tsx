import type { ComponentPropsWithoutRef } from 'react';
import type { FestivalPhoto } from '@/lib/festival-photos';

type FestivalImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'alt' | 'width' | 'height'> & {
  photo: FestivalPhoto;
};

export function FestivalImage({ photo, ...props }: FestivalImageProps) {
  return <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} {...props} />;
}
