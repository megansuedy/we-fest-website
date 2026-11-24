import placements from './festival-photos.json';

export const PHOTO_ADVANCE_INTERVAL_MS = 1800;

export type FestivalPhoto = { src: string; alt: string; width: number; height: number };

export function festivalPhoto(placement: keyof typeof placements): FestivalPhoto {
  const { file, alt, width, height } = placements[placement];
  return { src: '/assets/' + file, alt, width, height };
}
