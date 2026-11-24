"use client";

import {useRef, useState} from 'react';
import {ArrowDown, X} from 'lucide-react';
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from '@/components/ui/tooltip';
import {campgrounds, officialCampgroundMap} from '@/lib/camping-page';

const areas: Record<string, {shape: string; x: number; y: number; fill: string}> = {
  vip: {shape: 'M191 238 264 237 325 253 377 278 326 334 232 337 176 303Z', x: 276, y: 283, fill: '#edb7a9'},
  sallie: {shape: 'M27 112 114 119 171 146 166 184 128 226 80 269 30 241 16 185Z', x: 99, y: 158, fill: '#a8d8d7'},
  northwoods: {shape: 'M343 29 404 24 472 29 517 54 497 89 438 104 381 92 345 69Z', x: 435, y: 65, fill: '#bfd3a8'},
  oatfield: {shape: 'M605 106 667 96 729 106 745 140 715 178 652 184 594 160 579 130Z', x: 660, y: 139, fill: '#f3cf8e'},
  blueox: {shape: 'M443 317 502 302 547 326 562 362 536 390 480 394 439 375 419 343Z', x: 483, y: 349, fill: '#add3ed'},
  viking: {shape: 'M718 179 756 167 803 170 826 191 818 222 784 235 741 223 709 200Z', x: 770, y: 199, fill: '#e2b8cf'},
};

// Coordinates use the cropped official ranch map as the reference. Venue restroom
// markers are taken from the official venue map; campground restrooms vary by site.
const mapX = (x: number) => (x - 22) * 1.5 + 18;
const mapY = (y: number) => (y - 22) * .92 + 18;

const symbolStyles = {
  shower: {label: 'Showers', fill: '#246f64'},
  restroom: {label: 'Restrooms', fill: '#263d52', text: 'WC'},
  tollbooth: {label: 'Campground tollbooth', fill: '#a12d26'},
  parking: {label: 'Parking', fill: '#305d74', text: 'P'},
  taxi: {label: 'Golf cart taxi stop', fill: '#f3cb4e', ink: '#20282b', text: 'TAXI'},
  shuttle: {label: 'Shuttle stop', fill: '#a5490c'},
  rideshare: {label: 'Ride share', fill: '#a5490c'},
  accessible: {label: 'Accessible camping or parking', fill: '#265c8a'},
  food: {label: 'Food', fill: '#734b35'},
  information: {label: 'Box office / will call', fill: '#185879', text: 'i'},
} as const;

type SymbolKind = keyof typeof symbolStyles;

const pictograms: Partial<Record<SymbolKind, string>> = {
  shower: 'M4 8V6a3 3 0 0 1 5-2l2 2M7 10l8-5 4 6-8 5z M14 18l-1 2m5-4-1 2m5-4-1 2',
  tollbooth: 'M4 20V5h8v15M3 20h10M6 8h4v5H6z M14 16h7m-2-3 3 3-3 3',
  shuttle: 'M5 17V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10H5z M5 13h14M7 17v2m10-2v2M8 15h1m6 0h1',
  rideshare: 'M4 17v-4l2-4h12l2 4v4H4z M4 13h16M6 17v2m12-2v2M7 15h1m8 0h1',
  accessible: 'M10 5h.01M10 8l1 5h5l3 5m-5-7h-3M8 12a5 5 0 1 0 7 6',
  food: 'M5 4v5a3 3 0 0 0 6 0V4m-3 0v16M18 20V4c-3 1-4 5-4 8h4',
};

function MapSymbol({kind}: {kind: SymbolKind}) {
  const style = symbolStyles[kind];
  return <g className="wf-camp-symbol" style={{color: 'ink' in style ? style.ink : '#fff'}}>
    <circle r="13" fill={style.fill}/>
    {'text' in style
      ? <text textAnchor="middle" dominantBaseline="central" className={'wf-camp-symbol-' + kind}>{style.text}</text>
      : <path d={pictograms[kind]} transform="translate(-9 -9) scale(.75)"/>}
  </g>;
}

const accessibleCampingPopup = {x: 346, fill: '#375365'};

const amenities: Partial<Record<SymbolKind, readonly (readonly [number, number])[]>> = {
  shower: [[103,157], [278,155], [293,296], [317,449], [518,188]],
  restroom: [[211,253], [345,212], [270,314]],
  tollbooth: [[179,167], [249,178], [286,331], [323,378], [542,301], [446,685]],
  parking: [[414,272], [483,685]],
  accessible: [[394,300]],
  taxi: [[153,190], [228,142], [327,235], [273,359], [300,406], [484,259], [77,379], [453,616]],
  shuttle: [[204,196], [410,685]],
  rideshare: [[518,685]],
  food: [[136,151], [339,263], [353,385]],
  information: [[143,644]],
};

function RanchDiagram() {
  return <g className="wf-camp-diagram" transform="translate(-15 -2.24) scale(1.5 .92)" aria-hidden="true">
    <path className="wf-camp-diagram-land" d="M22 22H622V730H22Z"/>
    <path className="wf-camp-diagram-water" d="M22 22H128L107 46 70 45 22 32Z M339 312Q392 298 450 314L505 326 548 356 510 379 462 382 405 378 368 363 334 372Z M308 562Q326 549 351 552L374 532 398 546 405 567 392 605 351 600 315 615Z M560 394Q567 372 593 375L606 389 589 402 566 401Z"/>
    <path className="wf-camp-diagram-road-edge" d="M272 18C254 82 217 152 171 241S107 385 79 485 61 593 54 656L50 739 M494 16C463 67 435 119 397 181S350 263 316 312 251 425 195 501 121 608 64 629 M558 91 570 163 573 316 617 350 624 406 578 453Q567 474 570 507L592 737 M188 709 628 714"/>
    <path className="wf-camp-diagram-road" d="M272 18C254 82 217 152 171 241S107 385 79 485 61 593 54 656L50 739 M494 16C463 67 435 119 397 181S350 263 316 312 251 425 195 501 121 608 64 629 M558 91 570 163 573 316 617 350 624 406 578 453Q567 474 570 507L592 737 M188 709 628 714"/>
    <path className="wf-camp-diagram-service-road" d="M387 22C377 69 382 119 396 175S456 258 484 285 534 331 546 395 551 529 588 685"/>
    <path className="wf-camp-diagram-shuttle" d="M204 196 178 200 158 246 119 344 88 432 72 506 64 570 64 619 95 650 188 705 410 705"/>
    <path className="wf-camp-diagram-venue" d="M207 201 234 186 268 180 303 181 329 189 345 214 346 236 337 254 317 266 301 287 289 294 263 283 235 272 216 251 203 226Z"/>
    <path className="wf-camp-diagram-walk" d="M188 218 211 217 239 203 284 205 317 217 349 240 373 247 M214 244 245 258 268 272 300 274 335 289 M254 145 265 165 290 180 M396 176 431 181 446 193"/>
    <path className="wf-camp-diagram-bowl" d="M245 212 286 205 316 214 326 233 317 252 284 261 249 250 235 233Z"/>
    <path className="wf-camp-diagram-stage" d="M257 263 272 268 270 276 255 271Z M237 196 252 190 255 196 240 202Z M306 169 321 174 319 181 304 176Z"/>
  </g>;
}

function RanchLabels() {
  return <g className="wf-camp-diagram-labels" aria-hidden="true">
    <text x="410" y="222" textAnchor="middle">CONCERT BOWL</text>
    <text x="456" y="149">Barn Stage</text>
    <text x="385" y="197">Trading Post Stage</text>
    <text x="373" y="267" textAnchor="middle">Main Stage</text>
    <text x="247" y="205" textAnchor="middle" className="wf-camp-map-gate">West Gate</text>
    <text x="245" y="222" textAnchor="middle">West Express</text>
    <text x="540" y="219" className="wf-camp-map-gate">East Gate</text>
    <text x="525" y="244">East Village</text>
    <text x="492" y="272" className="wf-camp-map-gate">VIP Gate</text>
    <text x="327" y="455" transform="rotate(-44 327 455)">COUNTY HWY 22</text>
    <text x="118" y="466" transform="rotate(-69 118 466)">US HWY 59</text>
    <text x="875" y="519" transform="rotate(83 875 519)">260TH AVE</text>
    <text x="629" y="673" textAnchor="middle">130TH ST</text>
    <text x="220" y="662">Shuttle route</text>
    <text x="135" y="296" textAnchor="middle">South Sallie</text>
    <text x="607" y="214">Premium parking</text>
    <text x="606" y="279">Accessible parking</text>
    <text x="219" y="580">OUTPOST BOX OFFICE</text>
    <text x="219" y="601">Will call</text>
    <text x="550" y="550">HILLTOP PARKING &amp; TRANSIT</text>
    <text x="550" y="595">Daily, 3-day &amp; overflow parking</text>
    <text x="783" y="616">Ride share</text>
    <text x="870" y="56" textAnchor="middle">N ↑</text>
  </g>;
}

type MarkerProps = {
  x: number;
  y: number;
  kind: SymbolKind;
  label?: string;
  pressed?: boolean;
  onActivate?: (marker: SVGGElement) => void;
};

function AmenityMarker({x, y, kind, label = symbolStyles[kind].label, pressed, onActivate}: MarkerProps) {
  const [open, setOpen] = useState(false);

  function activate(marker: SVGGElement) {
    setOpen(true);
    onActivate?.(marker);
  }

  return <Tooltip open={open} onOpenChange={setOpen}>
    <TooltipTrigger asChild>
      <g className="wf-camp-map-marker" transform={`translate(${x} ${y})`} role="button"
        tabIndex={0} aria-label={label} aria-pressed={pressed}
        onClick={event => {
          event.preventDefault();
          activate(event.currentTarget);
        }}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate(event.currentTarget);
          }
        }}>
        <circle className="wf-camp-map-marker-hit" r="14.5" fill="transparent"/>
        <MapSymbol kind={kind}/>
      </g>
    </TooltipTrigger>
    <TooltipContent className="wf-camp-map-tooltip" sideOffset={6} collisionPadding={12}>{label}</TooltipContent>
  </Tooltip>;
}

function MapAmenities({accessibleSelected, onAccessibleCamping}: {
  accessibleSelected: boolean;
  onAccessibleCamping: (element: SVGGElement) => void;
}) {
  return <g className="wf-camp-map-amenities" aria-label="Map amenities" role="group">
    {Object.entries(amenities).flatMap(([kind, points]) => points.map(([x, y]) =>
      <AmenityMarker key={kind + x + '-' + y} x={mapX(x)} y={mapY(y)} kind={kind as SymbolKind}
        label={kind === 'accessible' ? 'Accessible parking' : undefined}/>,
    ))}
    <AmenityMarker x={365} y={131} kind="accessible" label="Accessible camping near Northwoods"
      pressed={accessibleSelected} onActivate={onAccessibleCamping}/>
    <AmenityMarker x={195} y={220} kind="accessible" label="Accessible camping near Lake Sallie"
      pressed={accessibleSelected} onActivate={onAccessibleCamping}/>
  </g>;
}

export function CampgroundMap({onCampgroundLink, campgroundPath = '', hilltopMap}: {
  onCampgroundLink?: (id: string) => void;
  campgroundPath?: string;
  hilltopMap?: string;
}) {
  const markers = useRef(new Map<string, SVGGElement>());
  const [selected, setSelected] = useState('');
  const [hovered, setHovered] = useState('');
  const camp = campgrounds.find(item => item.id === (selected || hovered));
  const popupArea = camp && (camp.id === 'accessible' ? accessibleCampingPopup : areas[camp.id]);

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
          <svg className="wf-camp-diagram-svg" viewBox="0 0 930 690" role="group" aria-label="Soo Pass Ranch camping areas">
            <RanchDiagram/>
            {campgrounds.filter(item => item.id !== 'accessible').map(item => {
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
                <path d={shape} transform="translate(18 18) scale(1 1.095)"/>
                <image href={'/assets/camping/' + item.logo + '.png'} x={x + 18 - 60} y={y * 1.095 + 18 - 45} width="120" height="86"/>
              </g>;
            })}
            {hilltopMap && <rect x="536" y="524" width="316" height="130" rx="12"
              className="wf-camp-hilltop-highlight" aria-hidden="true"/>}
            <RanchLabels/>
            <TooltipProvider delayDuration={100}>
              <MapAmenities accessibleSelected={selected === 'accessible'} onAccessibleCamping={element => {
                markers.current.set('accessible', element);
                choose(selected === 'accessible' ? '' : 'accessible');
              }}/>
            </TooltipProvider>
          </svg>
        </div>
        {camp && popupArea && <div className={'wf-seat-popup wf-camp-popup ' + (popupArea.x > 450 ? 'left' : 'right') + (selected ? ' pinned' : '')} aria-live="polite">
          {selected && <button className="wf-seat-popup-close" type="button" aria-label="Close campground details" onClick={dismiss}><X aria-hidden="true"/></button>}
          <span className="wf-seat-popup-swatch" style={{background: popupArea.fill}}/>
          <h4>{camp.name}</h4>
          <p>{camp.detail}</p>
          <p>{camp.concerts}. {camp.power}.</p>
          {selected && <a href={campgroundPath + '#campground-' + camp.id} onClick={() => onCampgroundLink?.(camp.id)}>See campground details <ArrowDown aria-hidden="true"/></a>}
        </div>}
      </div>
      <div className="wf-camp-map-foot">
        <ul className="wf-camp-map-key" aria-label="Map legend">
          {(Object.keys(symbolStyles) as SymbolKind[]).map(kind => <li key={kind}>
            <svg viewBox="-15 -15 30 30" aria-hidden="true"><MapSymbol kind={kind}/></svg>{symbolStyles[kind].label}
          </li>)}
        </ul>
        {hilltopMap ? <p>The outlined area shows Hilltop Parking &amp; Transit, including the West Gate shuttle stop and ride-share area.</p>
          : <p>Hover over or tap a map icon for its name. Select a campground for details. Locations are approximate. Restrooms are available in every campground.</p>}
        <a href={hilltopMap ?? officialCampgroundMap} target="_blank" rel="noreferrer">
          {hilltopMap ? 'Open official Hilltop shuttle map' : 'Open official ranch map'}
        </a>
      </div>
    </div>
  );
}
