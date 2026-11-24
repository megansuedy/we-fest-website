"use client";

import {useEffect, useRef, useState} from 'react';
import {FestivalImage} from '@/components/festival-image';
import {Carousel, CarouselContent, CarouselItem, type CarouselApi} from '@/components/ui/carousel';
import {festivalPhoto, PHOTO_ADVANCE_INTERVAL_MS} from '@/lib/festival-photos';

import {festivalGalleries} from '@/lib/festival-galleries';

export function FestivalGallery({slug}: {slug: string}) {
  const gallery = festivalGalleries[slug];
  if (!gallery) return null;
  return <PhotoCarousel slug={slug} {...gallery}/>;
}

function PhotoCarousel({slug, title, photos}: {
  slug: string;
  title: string;
  photos: readonly Parameters<typeof festivalPhoto>[0][];
}) {
  const id = slug === 'camping' ? 'camping-gallery' : 'festival-gallery';
  const Heading = slug === 'camping' ? 'h1' : 'h2';
  const section = useRef<HTMLElement>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!api || !element || paused) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const canHover = window.matchMedia('(hover: hover)');
    let inView = false;
    let timer: number | undefined;

    function sync() {
      window.clearInterval(timer);
      const hovering = canHover.matches && element?.matches(':hover');
      if (inView && !document.hidden && !reducedMotion.matches && !hovering && !element?.matches(':focus-within')) {
        timer = window.setInterval(() => api?.scrollNext(), PHOTO_ADVANCE_INTERVAL_MS);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .25;
      sync();
    }, {threshold: .25});

    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    const interactions = ['pointerenter', 'pointerleave', 'focusin', 'focusout'] as const;
    interactions.forEach(event => element.addEventListener(event, sync));
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
      interactions.forEach(event => element.removeEventListener(event, sync));
    };
  }, [api, paused]);

  const className = slug === 'stay' ? 'wf-festival-gallery wf-stay-gallery' : 'wf-festival-gallery';

  return <section ref={section} id={id} className={className} aria-labelledby={id + '-title'}>
    <Heading id={id + '-title'}>{title}</Heading>
    <p className="sr-only" id={id + '-keys'}>Use the arrow keys to browse. Press Space to pause or resume auto-advance.</p>
    <span className="sr-only" role="status">{paused ? 'Auto-advance paused' : 'Auto-advance enabled'}</span>
    <Carousel tabIndex={0} aria-describedby={id + '-keys'} onKeyDown={event => {
      if (event.target === event.currentTarget && event.key === ' ') {
        event.preventDefault();
        setPaused(value => !value);
      }
    }} setApi={setApi} opts={{loop: true, align: 'start', slidesToScroll: 1, breakpoints: {'(prefers-reduced-motion: reduce)': {duration: 0}}}} aria-label={slug === 'camping' ? 'Camping photos' : 'WE Fest photos'}>
      <CarouselContent className="wf-festival-gallery-track">
        {photos.map((placement, index) => <CarouselItem key={placement} className="wf-festival-gallery-slide" aria-label={`${index + 1} of ${photos.length}`}>
          <FestivalImage photo={festivalPhoto(placement)} loading="lazy" draggable={false}/>
        </CarouselItem>)}
      </CarouselContent>
    </Carousel>
  </section>;
}
