"use client";

import {useEffect, useRef, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import {FestivalImage} from '@/components/festival-image';
import {PHOTO_ADVANCE_INTERVAL_MS, type FestivalPhoto} from '@/lib/festival-photos';

export type HeroPhotos = readonly [FestivalPhoto, FestivalPhoto, FestivalPhoto];

export function HeroPhotoStack({photos}: {photos: HeroPhotos}) {
  const stack = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const current = turn % photos.length;
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!stack.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= .25), {threshold: .25});
    observer.observe(stack.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const timer = window.setInterval(() => {
      if (document.hidden || motion.matches) return;
      const images = stack.current?.querySelectorAll('img');
      const next = (current + 1) % photos.length;
      if (images?.[next]?.complete && images[next].naturalWidth > 0) setTurn(turn + 1);
    }, PHOTO_ADVANCE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [current, inView, paused, photos.length, turn]);

  return (
    <>
      <div className="wf-hero-photo wf-hero-photo-stack" ref={stack} data-shuffled={turn > 0 ? '' : undefined}>
        {photos.map((photo, index) => {
          const position = (index - current + photos.length) % photos.length;
          return <div key={photo.src} className="wf-hero-photo-card" data-position={position}
            data-primary={index === 0 ? '' : undefined} aria-hidden={position !== 0}>
            <FestivalImage photo={photo} fetchPriority={index === 0 ? 'high' : 'low'}/>
          </div>;
        })}
      </div>
      <button type="button" className="wf-hero-photo-toggle" onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Resume photo shuffle' : 'Pause photo shuffle'}>
        {paused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}
      </button>
    </>
  );
}
