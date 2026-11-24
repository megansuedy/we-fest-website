"use client";

import {useEffect, useRef, useState} from 'react';
import {FestivalImage} from '@/components/festival-image';
import {Carousel, CarouselContent, CarouselItem, type CarouselApi} from '@/components/ui/carousel';
import {festivalPhoto} from '@/lib/festival-photos';

const photos = [
  'stay-camping', 'hero-camping', 'getting-there-ranch', 'home-story-camp-wide',
  'stay-ranch', 'home-card-camping', 'home-story-camp-people',
] as const;

export function CampingGallery() {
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
        timer = window.setInterval(() => api?.scrollNext(), 4400);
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

  return <section ref={section} id="camping-gallery" className="wf-camp-gallery" aria-labelledby="camping-gallery-title">
    <h1 id="camping-gallery-title">Let&apos;s Tent It!</h1>
    <p className="sr-only" id="camping-gallery-keys">Use the arrow keys to browse. Press Space to pause or resume auto-advance.</p>
    <span className="sr-only" role="status">{paused ? 'Auto-advance paused' : 'Auto-advance enabled'}</span>
    <Carousel tabIndex={0} aria-describedby="camping-gallery-keys" onKeyDown={event => {
      if (event.target === event.currentTarget && event.key === ' ') {
        event.preventDefault();
        setPaused(value => !value);
      }
    }} setApi={setApi} opts={{loop: true, align: 'start', slidesToScroll: 1, breakpoints: {'(prefers-reduced-motion: reduce)': {duration: 0}}}} aria-label="Camping photos">
      <CarouselContent className="wf-camp-gallery-track">
        {photos.map((placement, index) => <CarouselItem key={placement} className="wf-camp-gallery-slide" aria-label={`${index + 1} of ${photos.length}`}>
          <FestivalImage photo={festivalPhoto(placement)} loading="lazy" draggable={false}/>
        </CarouselItem>)}
      </CarouselContent>
    </Carousel>
  </section>;
}
