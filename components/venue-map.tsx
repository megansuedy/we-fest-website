"use client";

import {useId, useRef, useState} from 'react';
import {Maximize2, RotateCcw, X} from 'lucide-react';
import {venueAreas, venueStyles} from '@/lib/venue-map';

const title = 'Concert venue map';

function VenueDiagram() {
  return (
    <g className="wf-venue-ground" aria-hidden="true">
      <path className="wf-venue-road" d="M104 30L135 865M1245 30L1202 865"/>
      <path className="wf-venue-walk" d="M134 365H372M134 461H369M1038 410H1230M982 674H1223M109 722H425"/>
      <path className="wf-venue-outline" d="M365 337L634 170 878 134 996 151Q1043 164 1069 201L1090 328 1042 408 1035 524 1006 567 1027 643 1054 710 1013 815 919 819 867 848 619 845 543 817 583 770 540 715 386 648 379 563 333 494 376 416Z"/>
      <path className="wf-venue-walk" d="M364 353L419 375 533 376 558 447 551 532 610 573M979 397L1039 400M990 490L1028 518M449 568L548 562 596 572M887 609L929 623 981 674M518 713L625 749"/>
      <text x="95" y="556" transform="rotate(-90 95 556)">U.S. HIGHWAY 59</text>
      <text x="1209" y="287" transform="rotate(-87 1209 287)">COUNTY ROAD 22</text>
    </g>
  );
}

type VenuePreview = {name: string; side: 'left' | 'right'; vertical: 'top' | 'bottom'};

function VenueCanvas({onEnlarge}: {onEnlarge?: () => void}) {
  const id = useId();
  const scroll = useRef<HTMLDivElement>(null);
  const buttons = useRef(new Map<string, SVGGElement>());
  const [hovered, setHovered] = useState<VenuePreview | null>(null);
  const [pinned, setPinned] = useState<VenuePreview | null>(null);
  const selected = pinned?.name ?? '';
  const preview = hovered ?? pinned;
  const area = venueAreas.find(item => item.name === preview?.name);

  function getPreview(name: string, element: SVGGElement): VenuePreview {
    const bounds = scroll.current!.getBoundingClientRect();
    const target = element.getBoundingClientRect();
    return {
      name,
      side: (target.left + target.right) / 2 < bounds.left + bounds.width / 2 ? 'right' : 'left',
      vertical: (target.top + target.bottom) / 2 < bounds.top + bounds.height / 2 ? 'top' : 'bottom',
    };
  }

  function choose(name: string) {
    if (!name) {
      dismiss();
      return;
    }
    const element = buttons.current.get(name);
    const viewport = scroll.current;
    if (!element || !viewport) return;
    const bounds = viewport.getBoundingClientRect();
    const target = element.getBoundingClientRect();
    if (target.left < bounds.left || target.right > bounds.right) {
      const offset = (target.left + target.right - bounds.left - bounds.right) / 2;
      viewport.scrollTo({left: viewport.scrollLeft + offset, behavior: 'instant'});
    }
    setPinned(getPreview(name, element));
    setHovered(null);
  }

  function dismiss() {
    setHovered(null);
    setPinned(null);
  }

  function closeFromPopup() {
    if (pinned) buttons.current.get(pinned.name)?.focus({preventScroll: true});
    dismiss();
  }

  return (
    <>
      <div className="wf-seating-controls" onKeyDown={event => {
        if (event.key === 'Escape' && preview) {
          event.stopPropagation();
          event.preventDefault();
          dismiss();
        }
      }}>
        <label htmlFor={id}>Highlight an area
          <select id={id} value={selected} onChange={event => choose(event.target.value)}>
            <option value="">Show all venue areas</option>
            {Object.keys(venueStyles).map(group => (
              <optgroup key={group} label={group}>
                {venueAreas.filter(item => item.group === group).map(item => <option key={item.name}>{item.name}</option>)}
              </optgroup>
            ))}
          </select>
        </label>
        <button type="button" onClick={dismiss}><RotateCcw aria-hidden="true"/>Show all</button>
        {onEnlarge && <button type="button" onClick={onEnlarge}><Maximize2 aria-hidden="true"/>Enlarge map</button>}
      </div>
      <p className="wf-seating-hint wf-venue-pan-hint">Swipe sideways to see the full map.</p>
      <div className="wf-venue-viewport" onKeyDown={event => {
        if (event.key === 'Escape' && preview) {
          event.stopPropagation();
          event.preventDefault();
          if (document.activeElement instanceof HTMLButtonElement) closeFromPopup();
          else dismiss();
        }
      }}>
        <div className="wf-seating-canvas" ref={scroll}>
          <svg className="wf-seating-svg wf-venue-svg" viewBox="30 25 1400 845" role="group" aria-label="Soo Pass Ranch concert venue, with the Main Stage at the bottom">
            <VenueDiagram/>
            {venueAreas.map(item => {
              const {fill, ink} = venueStyles[item.group];
              const width = item.width ?? 120;
              return (
                <g key={item.name} ref={element => {
                  if (element) buttons.current.set(item.name, element);
                  else buttons.current.delete(item.name);
                }} className={`wf-seat-area ${selected && selected !== item.name ? 'is-dimmed' : 'is-active'}`}
                  role="button" tabIndex={0} aria-label={item.name}
                  aria-pressed={selected === item.name} aria-description={item.detail}
                  style={{fill, color: ink}}
                  onPointerEnter={event => {
                    if (event.pointerType === 'mouse') setHovered(getPreview(item.name, event.currentTarget));
                  }}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={event => setHovered(getPreview(item.name, event.currentTarget))}
                  onBlur={() => setHovered(null)}
                  onClick={() => choose(item.name)}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      choose(item.name);
                    }
                  }}>
                  {item.shape ? <path d={item.shape}/> : <rect x={item.x - width / 2} y={item.y - 27} width={width} height="54" rx="6"/>}
                  <text className="wf-venue-label" x={item.x} y={item.y + (item.label.length > 1 ? -4 : 7)} textAnchor="middle">
                    {item.label.map((line, index) => <tspan key={line} x={item.x} dy={index ? 20 : 0}>{line}</tspan>)}
                  </text>
                  {item.name === 'Reserved Seating' && <text className="wf-venue-label" x="875" y="655" textAnchor="middle">RSVD</text>}
                </g>
              );
            })}
          </svg>
        </div>
        {area && preview && (
          <div className={`wf-seat-popup wf-venue-popup ${preview.side} ${preview.vertical}`}>
            {selected === area.name && <button type="button" className="wf-seat-popup-close" aria-label="Close area details" onClick={closeFromPopup}><X aria-hidden="true"/></button>}
            <span className="wf-seat-popup-swatch" style={{background: venueStyles[area.group].fill}}/>
            <h4>{area.name}</h4>
            <p role="status">{area.detail}</p>
          </div>
        )}
      </div>
    </>
  );
}

export function VenueMap() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="concert-venue-map" className="wf-seating-map wf-venue-map" aria-label={title}>
      <div className="wf-seating-heading">
        <div>
          <p>Soo Pass Ranch · Detroit Lakes, MN</p>
          <h3>{title}</h3>
          <span>Hover over or tap a marked area for details.</span>
        </div>
      </div>
      <VenueCanvas onEnlarge={() => {
        setExpanded(true);
        dialog.current?.showModal();
      }}/>
      <ul className="wf-venue-key" aria-label="Map legend">
        {Object.entries(venueStyles).map(([group, colors]) => (
          <li key={group}><span className="wf-seat-swatch" style={{background: colors.fill}}/>{group}</li>
        ))}
      </ul>
      <div className="wf-seating-source">
        <p>Diagram based on the official venue map. Locations are approximate.</p>
        <a href="/assets/inner/map-venue.jpg">View original venue map</a>
      </div>
      <dialog ref={dialog} className="wf-seating-dialog" aria-label={title + ' enlarged'}
        onClose={() => setExpanded(false)}
        onClick={event => {if (event.target === event.currentTarget) dialog.current?.close()}}>
        <header><h3>{title}</h3><button type="button" aria-label="Close venue map" onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button></header>
        {expanded && <div className="wf-seating-dialog-content"><VenueCanvas/></div>}
      </dialog>
    </section>
  );
}
