"use client";

import {useRef, useState} from 'react';
import {ArrowDown, RotateCcw, X} from 'lucide-react';
import {campgrounds} from '@/lib/camping-page';

const areas: Record<string, {shape: string; x: number; y: number; fill: string}> = {
  vip: {shape: 'M160 286 217 268 304 289 323 353 268 373 168 351Z', x: 238, y: 321, fill: '#edb7a9'},
  sallie: {shape: 'M38 145 110 126 189 146 234 182 209 216 174 226 151 277 58 268 30 224Z', x: 125, y: 193, fill: '#a8d8d7'},
  northwoods: {shape: 'M278 58 352 41 433 53 476 83 442 126 375 137 302 119Z', x: 375, y: 90, fill: '#bfd3a8'},
  oatfield: {shape: 'M565 106 656 96 718 121 744 164 696 197 609 179 548 153Z', x: 646, y: 148, fill: '#f3cf8e'},
  blueox: {shape: 'M385 374 433 350 501 367 557 414 535 464 456 470 388 444 368 406Z', x: 464, y: 408, fill: '#add3ed'},
  viking: {shape: 'M652 212 707 201 785 223 811 262 774 300 710 289 654 261Z', x: 735, y: 248, fill: '#e2b8cf'},
  accessible: {shape: 'M306 140h39v38h-39z M184 232h38v38h-38z', x: 325, y: 158, fill: '#375365'},
};

function RanchDiagram() {
  return (
    <g className="wf-camp-diagram" aria-hidden="true">
      <path className="wf-camp-diagram-land" d="M26 252 52 71 214 60 283 35 450 27 587 75 748 75 843 150 856 293 807 446 835 548 598 587 311 548 116 557 32 451Z"/>
      <path className="wf-camp-diagram-water" d="M0 33 117 33 152 51 139 73 66 85 32 126 0 130Z M532 296Q566 277 626 306L687 315 745 358 684 391 615 376 578 349 530 343Z M369 487Q411 463 441 490L480 506 456 544 420 550 388 528Z"/>
      <path className="wf-camp-diagram-road" d="M298 13 267 111 232 188 156 337 73 532 34 602M556 20 525 102 489 184 448 241 396 298 316 396 221 517 193 601M73 532 270 561 554 558 855 565"/>
      <path className="wf-camp-diagram-walk" d="M251 190 317 195 372 219 448 241 534 238 651 249 M323 158 346 191 372 219 343 293 330 359 401 399 M490 183 584 146"/>
      <path className="wf-camp-diagram-venue" d="M237 191 309 177 392 195 452 230 430 281 353 315 309 283 251 270 222 224Z"/>
      <text x="330" y="222" textAnchor="middle">CONCERT GROUNDS</text>
      <text x="333" y="274" textAnchor="middle">MAIN STAGE</text>
      <text x="524" y="61" transform="rotate(-68 524 61)">CR 22</text>
      <text x="100" y="455" transform="rotate(-67 100 455)">US HWY 59</text>
      <text x="642" y="531" textAnchor="middle">HILLTOP PARKING &amp; SHUTTLE</text>
      <text x="331" y="505" textAnchor="middle">OUTPOST BOX OFFICE</text>
      <text x="728" y="54" textAnchor="middle">N ↑</text>
    </g>
  );
}

export function CampgroundMap({onCampgroundLink}: {onCampgroundLink: (id: string) => void}) {
  const viewport = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLSelectElement>(null);
  const markers = useRef(new Map<string, SVGGElement>());
  const [selected, setSelected] = useState('');
  const [hovered, setHovered] = useState('');
  const camp = campgrounds.find(item => item.id === (selected || hovered));

  function choose(id: string, scroll = false) {
    setSelected(id);
    setHovered('');
    const marker = markers.current.get(id);
    const scroller = viewport.current;
    if (scroll && marker && scroller) {
      const area = marker.getBoundingClientRect();
      const view = scroller.getBoundingClientRect();
      scroller.scrollLeft += (area.left + area.right - view.left - view.right) / 2;
    }
  }

  function dismiss() {
    if (document.activeElement?.closest('.wf-camp-popup')) {
      picker.current?.focus({preventScroll: true});
    }
    choose('');
  }

  return (
    <div className="wf-seating-map wf-camp-map" onKeyDown={event => {
      if (event.key === 'Escape' && camp) {
        event.stopPropagation();
        dismiss();
      }
    }}>
      <div className="wf-seating-controls wf-camp-map-controls">
        <label>
          Highlight a campground
          <select ref={picker} value={selected} onChange={event => choose(event.target.value, true)}>
            <option value="">Show all campgrounds</option>
            {campgrounds.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </label>
        <button type="button" onClick={dismiss}><RotateCcw aria-hidden="true"/>Show all</button>
      </div>
      <div className="wf-camp-map-body">
        <div className="wf-camp-map-scroll" ref={viewport} role="region" aria-label="Scrollable campground diagram" tabIndex={0}>
          <svg className="wf-camp-diagram-svg" viewBox="0 0 900 600" role="group" aria-label="Soo Pass Ranch camping areas">
            <RanchDiagram/>
            {campgrounds.map(item => {
              const {shape, x, y, fill} = areas[item.id];
              return <g key={item.id} ref={element => {
                if (element) markers.current.set(item.id, element);
                else markers.current.delete(item.id);
              }} className={'wf-seat-area ' + (selected && selected !== item.id ? 'is-dimmed' : 'is-active')}
                role="button" tabIndex={0} aria-label={item.name + ' camping'}
                aria-pressed={selected === item.id}
                style={{fill, color: '#172934'}}
                onPointerEnter={event => {if (event.pointerType === 'mouse') setHovered(item.id)}}
                onPointerLeave={() => setHovered('')}
                onFocus={() => setHovered(item.id)}
                onBlur={() => setHovered('')}
                onClick={() => choose(item.id)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    choose(item.id);
                  }
                }}>
                <path d={shape}/>
                {item.logo
                  ? <image href={'/assets/camping/' + item.logo + '.png'} x={x - 54} y={y - 42} width="108" height="76"/>
                  : <><text className="wf-camp-access-glyph" x={x} y={y + 10} textAnchor="middle">♿</text><text className="wf-camp-access-glyph" x={203} y={261} textAnchor="middle">♿</text></>}
              </g>;
            })}
          </svg>
        </div>
        {camp && <div className={'wf-seat-popup wf-camp-popup ' + (areas[camp.id].x > 450 ? 'left' : 'right') + (selected ? ' pinned' : '')} aria-live="polite">
          {selected && <button className="wf-seat-popup-close" type="button" aria-label="Close campground details" onClick={dismiss}><X aria-hidden="true"/></button>}
          <span className="wf-seat-popup-swatch" style={{background: areas[camp.id].fill}}/>
          <h4>{camp.name}</h4>
          <p>{camp.detail}</p>
          <p>{camp.concerts}. {camp.power}.</p>
          {selected && <a href={'#campground-' + camp.id} onClick={() => onCampgroundLink(camp.id)}>See campground details <ArrowDown aria-hidden="true"/></a>}
        </div>}
      </div>
      <div className="wf-camp-map-foot">
        <p>Campground locations are approximate. Select an area for details.</p>
        <a href="/assets/inner/map-ranch.jpg" target="_blank" rel="noreferrer">Open official ranch map</a>
      </div>
    </div>
  );
}
