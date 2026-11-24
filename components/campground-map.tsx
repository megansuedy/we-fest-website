"use client";

import {useRef, useState} from 'react';
import {Accessibility, Minus, Plus, RotateCcw, X} from 'lucide-react';
import {campgrounds} from '@/lib/camping-page';

type Campground = (typeof campgrounds)[number];

export function CampgroundMap() {
  const viewport = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLSelectElement>(null);
  const activeMarker = useRef<HTMLButtonElement>(null);
  const [zoom, setZoom] = useState(100);
  const [selected, setSelected] = useState('');
  const [preview, setPreview] = useState('');
  const current = campgrounds.find(camp => camp.id === (preview || selected));

  function selectCampground(camp?: Campground) {
    setSelected(camp?.id ?? '');
    setPreview('');
    const scroller = viewport.current;
    if (camp && scroller) {
      const point = camp.points[0];
      scroller.scrollTo({
        left: scroller.scrollWidth * point.x / 100 - scroller.clientWidth / 2,
        top: scroller.scrollHeight * point.y / 100 - scroller.clientHeight / 2,
      });
    }
  }

  function dismiss() {
    setSelected('');
    setPreview('');
  }

  return (
    <div className="wf-camp-map" onKeyDown={event => {
      if (event.key === 'Escape' && current) {
        if (event.target instanceof HTMLElement && event.target.closest('.wf-camp-popup')) {
          (activeMarker.current ?? picker.current)?.focus({preventScroll: true});
        }
        dismiss();
      }
    }}>
      <div className="wf-seating-controls wf-camp-map-controls">
        <label>
          Find a campground
          <select ref={picker} value={selected} onChange={event => {
            activeMarker.current = null;
            selectCampground(campgrounds.find(camp => camp.id === event.target.value));
          }}>
            <option value="">Show all campgrounds</option>
            {campgrounds.map(camp => <option key={camp.id} value={camp.id}>{camp.name}</option>)}
          </select>
        </label>
        <div role="group" aria-label="Map zoom">
          <button type="button" aria-label="Zoom out" disabled={zoom === 100} onClick={() => setZoom(zoom - 50)}><Minus aria-hidden="true"/></button>
          <span aria-live="polite">{zoom}%</span>
          <button type="button" aria-label="Zoom in" disabled={zoom === 200} onClick={() => setZoom(zoom + 50)}><Plus aria-hidden="true"/></button>
        </div>
        <button type="button" onClick={() => {
          dismiss();
          setZoom(100);
          viewport.current?.scrollTo(0, 0);
        }}><RotateCcw aria-hidden="true"/> Reset map</button>
      </div>
      <div className="wf-camp-map-body">
        <div className="wf-camp-map-scroll" ref={viewport} role="region" aria-label="Scrollable ranch map" tabIndex={0}>
          <div className="wf-camp-map-image" style={{width: zoom + '%'}}>
            <img src="/assets/inner/map-ranch.jpg" width={1500} height={1492} alt="Official Soo Pass Ranch map with campground logos, concert gates, roads, parking and shuttle stops" loading="lazy"/>
            {campgrounds.flatMap(camp => camp.points.map((point, index) => (
              <button className="wf-camp-marker" type="button" key={camp.id + index}
                style={{left: point.x + '%', top: point.y + '%'}}
                aria-label={camp.name + (camp.id === 'accessible' ? index === 0 ? ' camping at Northwoods' : ' camping at Lake Sallie' : ' campground')}
                aria-pressed={selected === camp.id}
                onPointerEnter={event => {if (event.pointerType === 'mouse') setPreview(camp.id)}}
                onPointerLeave={() => setPreview('')}
                onFocus={() => setPreview(camp.id)}
                onBlur={() => setPreview('')}
                onClick={event => {
                  activeMarker.current = event.currentTarget;
                  setSelected(camp.id);
                  setPreview('');
                }}>
                {camp.id === 'accessible' ? <Accessibility aria-hidden="true"/> : <Plus aria-hidden="true"/>}
              </button>
            )))}
          </div>
        </div>
        {current && <div className="wf-camp-popup" aria-live="polite">
          {selected === current.id && <button type="button" aria-label="Close campground details" onClick={() => {
            (activeMarker.current ?? picker.current)?.focus({preventScroll: true});
            dismiss();
          }}><X aria-hidden="true"/></button>}
          <h3>{current.name}</h3>
          <p>{current.detail}</p>
          {selected === current.id && <a href={'#compare-campground-' + current.id}>Compare campground details</a>}
        </div>}
      </div>
    </div>
  );
}
