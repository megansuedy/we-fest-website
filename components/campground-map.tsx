"use client";

import {useRef, useState} from 'react';
import {ArrowDown, BusFront, ParkingSquare, ShowerHead, X} from 'lucide-react';
import {campgrounds, officialCampgroundMap} from '@/lib/camping-page';

const areas: Record<string, {shape: string; x: number; y: number; fill: string}> = {
  vip: {shape: 'M191 238 264 237 325 253 377 278 326 334 232 337 176 303Z', x: 276, y: 283, fill: '#edb7a9'},
  sallie: {shape: 'M27 112 114 119 171 146 166 184 128 226 80 269 30 241 16 185Z', x: 99, y: 158, fill: '#a8d8d7'},
  northwoods: {shape: 'M343 29 404 24 472 29 517 54 497 89 438 104 381 92 345 69Z', x: 435, y: 65, fill: '#bfd3a8'},
  oatfield: {shape: 'M605 106 667 96 729 106 745 140 715 178 652 184 594 160 579 130Z', x: 660, y: 139, fill: '#f3cf8e'},
  blueox: {shape: 'M443 317 502 302 547 326 562 362 536 390 480 394 439 375 419 343Z', x: 483, y: 338, fill: '#add3ed'},
  viking: {shape: 'M718 179 756 167 803 170 826 191 818 222 784 235 741 223 709 200Z', x: 770, y: 199, fill: '#e2b8cf'},
  accessible: {shape: 'M334 91h25v25h-25z M165 171h25v25h-25z', x: 346, y: 103, fill: '#375365'},
};

// Landmark positions follow the official ranch map; the venue map adds the concert-bowl restrooms.
const mapX = (x: number) => (x - 22) * 1.5;
const mapY = (y: number) => (y - 22) * .84;
const showers = [[103,157], [278,155], [293,296], [317,449], [518,188]];
const restrooms = [[209,251], [345,212], [269,310]];
const tollbooths = [[179,167], [249,170], [286,330], [323,378], [542,301], [446,685]];

function RanchDiagram() {
  return (
    <g className="wf-camp-diagram" aria-hidden="true">
      <g transform="translate(-33 -18.48) scale(1.5 .84)">
        <path className="wf-camp-diagram-land" d="M24 75 89 69 158 77 236 38 302 25 401 37 524 73 596 121 621 337 616 528 620 730 190 730 61 707 25 612Z"/>
        <path className="wf-camp-diagram-water" d="M24 22H117L99 45 58 42 24 33Z M338 310Q393 296 452 311L508 322 562 359 492 382 410 384 373 371 334 376Z M308 565Q324 551 348 555L374 539 399 548 409 573 392 608 351 600 314 615Z M565 382 591 374 606 390 591 404 567 400Z"/>
        <path className="wf-camp-diagram-road" d="M272 19C255 76 216 156 170 243S102 391 78 489 61 600 54 667L50 739 M496 16C467 54 435 121 397 182S352 260 317 309 250 432 193 501 126 613 64 629 M560 102 570 161 574 317 617 349 621 403 575 457 568 480 572 596 592 729 M180 709 625 713"/>
        <path className="wf-camp-diagram-service-road" d="M387 23C375 66 386 129 397 178S461 265 484 288 536 334 548 395 556 535 588 684"/>
        <path className="wf-camp-diagram-shuttle" d="M203 189 176 199 164 248 123 344 89 429 72 501 64 565 64 618 94 649 188 707 405 707"/>
        <path className="wf-camp-diagram-venue" d="M208 203 235 185 268 180 302 182 329 191 345 214 346 236 337 254 317 266 301 287 289 294 263 283 235 272 216 251 204 225Z"/>
        <path className="wf-camp-diagram-walk" d="M187 217 211 217 239 203 284 205 317 217 349 240 373 247 M214 244 245 258 268 272 300 274 335 289 M254 145 265 165 290 180 M396 176 431 181 446 193"/>
        <path className="wf-camp-diagram-bowl" d="M245 209 288 203 319 215 328 235 319 251 285 264 249 252 233 232Z"/>
        <path className="wf-camp-diagram-stage" d="M257 263 272 268 270 276 255 271Z M237 196 252 190 255 196 240 202Z M306 169 321 174 319 181 304 176Z"/>
      </g>
      <text x={mapX(278)} y={mapY(234)} textAnchor="middle">CONCERT BOWL</text>
      <text x={mapX(297)} y={mapY(157)} className="wf-camp-diagram-small">BARN STAGE</text>
      <text x={mapX(244)} y={mapY(213)} className="wf-camp-diagram-small">TRADING POST STAGE</text>
      <text x={mapX(266)} y={mapY(294)} textAnchor="middle" className="wf-camp-diagram-small">MAIN STAGE</text>
      <text x={mapX(170)} y={mapY(214)} textAnchor="middle" className="wf-camp-diagram-gate">WEST GATE</text>
      <text x={mapX(181)} y={mapY(232)} textAnchor="middle" className="wf-camp-diagram-small">WEST EXPRESS</text>
      <text x={mapX(374)} y={mapY(238)} className="wf-camp-diagram-gate">EAST GATE</text>
      <text x={mapX(363)} y={mapY(264)} className="wf-camp-diagram-small">EAST VILLAGE</text>
      <text x={mapX(340)} y={mapY(289)} className="wf-camp-diagram-gate">VIP GATE</text>
      <text x={mapX(225)} y={mapY(453)} transform={`rotate(-47 ${mapX(225)} ${mapY(453)})`}>COUNTY HWY 22</text>
      <text x={mapX(99)} y={mapY(448)} transform={`rotate(-60 ${mapX(99)} ${mapY(448)})`}>US HWY 59</text>
      <text x={mapX(585)} y={mapY(550)} transform={`rotate(81 ${mapX(585)} ${mapY(550)})`}>260TH AVE</text>
      <text x={mapX(475)} y={mapY(733)} textAnchor="middle">130TH ST</text>
      <text x={mapX(86)} y={mapY(333)} className="wf-camp-diagram-small">SOUTH SALLIE</text>
      <text x={mapX(410)} y={mapY(259)} className="wf-camp-diagram-small">PREMIUM PARKING</text>
      <text x={mapX(429)} y={mapY(294)} className="wf-camp-diagram-small">ACCESSIBLE PARKING</text>
      <text x={mapX(146)} y={mapY(620)}>OUTPOST BOX OFFICE</text>
      <text x={mapX(374)} y={mapY(628)}>HILLTOP PARKING &amp; TRANSIT</text>
      <text x={mapX(533)} y={mapY(689)} className="wf-camp-diagram-small">RIDE SHARE</text>
      <text x={mapX(575)} y={mapY(58)} textAnchor="middle">N ↑</text>
    </g>
  );
}

function MapAmenities() {
  return <g className="wf-camp-map-amenities" aria-hidden="true">
    {showers.map(([x, y]) => <g key={x} transform={`translate(${mapX(x)} ${mapY(y)})`}>
      <circle r="11" fill="#26706a"/>
      <ShowerHead x="-8" y="-8" style={{width:16, height:16}}/>
    </g>)}
    {restrooms.map(([x, y]) => <g key={x} transform={`translate(${mapX(x)} ${mapY(y)})`}>
      <rect width="23" height="19" x="-11.5" y="-9.5" rx="4" fill="#375365"/>
      <text y="4" textAnchor="middle">WC</text>
    </g>)}
    {tollbooths.map(([x, y]) => <g key={x} transform={`translate(${mapX(x)} ${mapY(y)})`}>
      <circle r="8" fill="#a73e28"/><text y="3.5" textAnchor="middle">T</text>
    </g>)}
    {[[204,188], [408,686]].map(([x, y]) => <g key={x} transform={`translate(${mapX(x)} ${mapY(y)})`}>
      <circle r="10" fill="#9c5b29"/>
      <BusFront x="-7" y="-7" style={{width:14, height:14}}/>
    </g>)}
    {[[413,274], [482,685]].map(([x, y]) => <g key={x} transform={`translate(${mapX(x)} ${mapY(y)})`}>
      <circle r="10" fill="#2d5867"/>
      <ParkingSquare x="-7" y="-7" style={{width:14, height:14}}/>
    </g>)}
  </g>;
}

export function CampgroundMap({onCampgroundLink}: {onCampgroundLink: (id: string) => void}) {
  const markers = useRef(new Map<string, SVGGElement>());
  const [selected, setSelected] = useState('');
  const [hovered, setHovered] = useState('');
  const camp = campgrounds.find(item => item.id === (selected || hovered));

  function choose(id: string) {
    setSelected(id);
    setHovered('');
  }

  function dismiss() {
    if (document.activeElement?.closest('.wf-camp-popup')) {
      markers.current.get(selected)?.focus({preventScroll: true});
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
      <div className="wf-camp-map-body">
        <div className="wf-camp-map-scroll" role="region" aria-label="Scrollable campground diagram" tabIndex={0}>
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
                onClick={() => choose(selected === item.id ? '' : item.id)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    choose(selected === item.id ? '' : item.id);
                  }
                }}>
                <path d={shape}/>
                {item.logo
                  ? <image href={'/assets/camping/' + item.logo + '.png'} x={x - 54} y={y - 42} width="108" height="76"/>
                  : <><text className="wf-camp-access-glyph" x={x} y={y + 10} textAnchor="middle">♿</text><text className="wf-camp-access-glyph" x={177.5} y={191} textAnchor="middle">♿</text></>}
              </g>;
            })}
            <MapAmenities/>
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
        <ul className="wf-camp-map-key" aria-label="Map legend">
          <li><ShowerHead aria-hidden="true"/>Showers</li>
          <li><b aria-hidden="true">WC</b>Restrooms</li>
          <li><b className="tollbooth" aria-hidden="true">T</b>Campground tollbooth</li>
          <li><BusFront aria-hidden="true"/>Shuttle stop</li>
          <li><ParkingSquare aria-hidden="true"/>Parking</li>
        </ul>
        <p>Tap or select a campground for details. Locations are approximate. Restrooms are available in every campground.</p>
        <a href={officialCampgroundMap} target="_blank" rel="noreferrer">Open official ranch map</a>
      </div>
    </div>
  );
}
