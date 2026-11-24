"use client";

import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Pause, Play} from 'lucide-react';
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
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const element = section.current;
    if (!api || !element || paused || reducedMotion ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let inView = false;
    let timer: number | undefined;

    function sync() {
      window.clearInterval(timer);
      if (inView && !document.hidden && !element?.matches(':hover, :focus-within')) {
        timer = window.setInterval(() => api?.scrollNext(), 4400);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, {threshold: .25});

    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    const interactions = ['pointerenter', 'pointerleave', 'focusin', 'focusout'] as const;
    interactions.forEach(event => element.addEventListener(event, sync));
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      interactions.forEach(event => element.removeEventListener(event, sync));
    };
  }, [api, paused, reducedMotion]);

  return <section ref={section} id="camping-gallery" className="wf-camp-gallery" aria-labelledby="camping-gallery-title">
    <h1 id="camping-gallery-title">Let&apos;s Tent It!</h1>
    <Carousel setApi={setApi} opts={{loop: true, align: 'start', slidesToScroll: 1, breakpoints: {'(prefers-reduced-motion: reduce)': {duration: 0}}}} aria-label="Camping photos">
      <CarouselContent className="wf-camp-gallery-track">
        {photos.map((placement, index) => <CarouselItem key={placement} className="wf-camp-gallery-slide" aria-label={`${index + 1} of ${photos.length}`}>
          <FestivalImage photo={festivalPhoto(placement)} loading="lazy" draggable={false}/>
        </CarouselItem>)}
      </CarouselContent>
      <div className="wf-camp-gallery-controls">
        <button type="button" disabled={!api} aria-label="Previous camping photo" onClick={() => api?.scrollPrev()}><ArrowLeft aria-hidden="true"/></button>
        {!reducedMotion && <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Resume photo slideshow' : 'Pause photo slideshow'}>
          {paused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}
        </button>}
        <button type="button" disabled={!api} aria-label="Next camping photo" onClick={() => api?.scrollNext()}><ArrowRight aria-hidden="true"/></button>
      </div>
    </Carousel>
  </section>;
}
