"use client";

import {useLayoutEffect, useRef, useState} from 'react';
import {ArrowDown, ArrowUpRight, X} from 'lucide-react';
import {campgrounds, officialCampgroundMap} from '@/lib/camping-page';
import ticketData from '@/lib/ticket-data.json';

const {mapPrices, standard, electric} = ticketData.camping;
const accessPass = ticketData.addOns.find(addOn => addOn.id === 'camp-access')!;
const campsiteOptions = [
  {key: 'standard', name: 'Standard campsite', href: standard.href},
  {key: 'electric', name: 'Electric campsite', href: electric.href},
  {key: 'electric30', name: '30-amp electric campsite', href: electric.href},
  {key: 'electric50', name: '50-amp electric campsite', href: electric.href},
] as const;

type CampsiteOptionKey = typeof campsiteOptions[number]['key'];
type CampgroundPrices = Partial<Record<CampsiteOptionKey, number>> & {soldOut?: readonly string[]};
const campgroundPrices: Readonly<Partial<Record<string, CampgroundPrices>>> = mapPrices;

function CampsitePricing({id, pinned}: {id: string; pinned: boolean}) {
  const prices = campgroundPrices[id];
  if (!prices) return null;

  return <>
    <ul className="wf-camp-map-pricing" aria-label="Campsite prices">
      {campsiteOptions.map(({key, name, href}) => {
        const price = prices[key];
        if (!price) return null;
        const soldOut = prices.soldOut?.includes(key);
        return <li key={key} className={soldOut ? 'is-sold-out' : undefined}>
          <span>
            {pinned && !soldOut
              ? <a href={href} target="_blank" rel="noreferrer" aria-label={'Buy ' + name.toLowerCase()}>
                {name}<ArrowUpRight aria-hidden="true" />
              </a>
              : name}
          </span>
          <strong>${price}</strong>
          {soldOut && <span className="wf-sold-out-tag">Sold out</span>}
        </li>;
      })}
    </ul>
    <p className="wf-camp-map-checkout">Check current prices and availability at Front Gate Tickets.</p>
    {pinned && <a className="wf-camp-map-pass-link" href={accessPass.href} target="_blank" rel="noreferrer">
      Buy campground access pass · {accessPass.price} per person<ArrowUpRight aria-hidden="true" />
    </a>}
  </>;
}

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

const hilltopParking = [483, 685] as const;

const amenities: Partial<Record<SymbolKind, readonly (readonly [number, number])[]>> = {
  shower: [[103,157], [278,155], [293,296], [317,449], [518,188]],
  restroom: [[211,253], [345,212], [270,314]],
  tollbooth: [[179,167], [249,178], [286,331], [323,378], [542,301], [446,685]],
  parking: [[414,272], hilltopParking],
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

type MapItem =
  | {id: string; campground: true}
  | {id: string; campground: false; label: string; symbol: SymbolKind};

type MapSelection = {item: MapItem; element: SVGGElement};

type MapMarkerHandlers = {
  selected: MapItem | null;
  preview: (selection: MapSelection | null) => void;
  activate: (selection: MapSelection, keyboard?: boolean) => void;
};

function markerEvents(item: MapItem, {selected, preview, activate}: MapMarkerHandlers) {
  return {
    role: 'button',
    tabIndex: 0,
    'aria-pressed': selected?.id === item.id,
    onPointerEnter: (event: React.PointerEvent<SVGGElement>) => {
      if (event.pointerType === 'mouse') preview({item, element: event.currentTarget});
    },
    onPointerLeave: () => preview(null),
    onFocus: (event: React.FocusEvent<SVGGElement>) => preview({item, element: event.currentTarget}),
    onBlur: () => preview(null),
    onClick: (event: React.MouseEvent<SVGGElement>) => activate({item, element: event.currentTarget}),
    onKeyDown: (event: React.KeyboardEvent<SVGGElement>) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activate({item, element: event.currentTarget}, true);
      }
    },
  };
}

function MapAmenities({highlightAccessibility, ...handlers}: MapMarkerHandlers & {highlightAccessibility: boolean}) {
  const accessible = {id: 'accessible', campground: true} as const;
  const markers = Object.entries(amenities).flatMap<{x: number; y: number; symbol: SymbolKind; label: string; item: MapItem | null}>(([symbol, points]) =>
    points.map(([x, y]) => ({
      x: mapX(x), y: mapY(y), symbol: symbol as SymbolKind, item: null,
      label: symbol === 'accessible' ? 'Accessible parking' : symbolStyles[symbol as SymbolKind].label,
    })),
  ).concat([
    {x: 365, y: 131, symbol: 'accessible', label: 'Accessible camping near Northwoods', item: accessible},
    {x: 195, y: 220, symbol: 'accessible', label: 'Accessible camping near Lake Sallie', item: accessible},
  ]);

  return <g className="wf-camp-map-amenities" aria-label="Map amenities" role="group">
    {markers.map(({x, y, symbol, label, item}) => {
      const id = `${symbol}-${x}-${y}`;
      const isHilltop = highlightAccessibility && symbol === 'parking' && x === mapX(hilltopParking[0]) && y === mapY(hilltopParking[1]);
      const markerLabel = isHilltop ? 'Hilltop Parking & Transit, includes accessible parking' : label;
      const marker = item ?? {id, campground: false, label: markerLabel, symbol};
      return <g key={id} className="wf-camp-map-marker" transform={`translate(${x} ${y})`}
        aria-label={markerLabel} {...markerEvents(marker, handlers)}>
        <circle className="wf-camp-map-marker-hit" r="14.5" fill="transparent"/>
        {highlightAccessibility && (symbol === 'accessible' || isHilltop) &&
          <circle className="wf-access-map-ring" r="16.5" aria-hidden="true" />}
        <MapSymbol kind={symbol}/>
      </g>;
    })}
  </g>;
}

function CampgroundMarkers(handlers: MapMarkerHandlers) {
  const {selected} = handlers;
  return <>
    {campgrounds.filter(item => item.id !== 'accessible').map(item => {
      const {shape, x, y, fill} = areas[item.id];
      const prices = campgroundPrices[item.id];
      const soldOut = !!prices && campsiteOptions.every(({key}) => !prices[key] || prices.soldOut?.includes(key));
      return <g key={item.id}
        className={`wf-seat-area ${selected?.campground && selected.id !== item.id ? 'is-dimmed' : 'is-active'}${soldOut ? ' is-sold-out' : ''}`}
        aria-label={item.name + ' camping' + (soldOut ? ' · Sold out' : '')} style={{fill: soldOut ? '#a6aaab' : fill, color: '#172934'}}
        {...markerEvents({id: item.id, campground: true}, handlers)}>
        <path d={shape} transform="translate(18 18) scale(1 1.095)"/>
        <image href={'/assets/camping/' + item.logo + '.png'} x={x + 18 - 60} y={y * 1.095 + 18 - 45} width="120" height="86"/>
      </g>;
    })}
  </>;
}

export function CampgroundMap({onCampgroundLink, campgroundPath = '', highlightAccessibility = false, showLegend = true, footerLink, campgroundLinkLabel = 'See campground details'}: {
  onCampgroundLink?: (id: string) => void;
  campgroundPath?: string;
  campgroundLinkLabel?: string;
  highlightAccessibility?: boolean;
  showLegend?: boolean;
  footerLink?: {href: string; label: string};
}) {
  const mapBody = useRef<HTMLDivElement>(null);
  const mapScroll = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const clearButton = useRef<HTMLButtonElement>(null);
  const focusPopup = useRef(false);
  const [selected, setSelected] = useState<MapSelection | null>(null);
  const [preview, setPreview] = useState<MapSelection | null>(null);
  const active = selected ?? preview;
  const item = active?.item;
  const camp = item?.campground ? campgrounds.find(profile => profile.id === item.id) : undefined;
  const amenity = item?.campground === false ? item : undefined;
  const label = camp?.id === 'accessible' ? 'Accessible camping' : camp?.name ?? amenity?.label;

  useLayoutEffect(() => {
    const body = mapBody.current;
    const scroll = mapScroll.current;
    const panel = popup.current;
    if (!active || !body || !scroll || !panel) return;

    const position = () => {
      const canvas = body.getBoundingClientRect();
      const marker = active.element.getBoundingClientRect();
      const gap = 10;
      const left = marker.right - canvas.left + gap;
      const rightEdge = canvas.width - panel.offsetWidth - gap;
      const besideMarker = left <= rightEdge ? left : marker.left - canvas.left - panel.offsetWidth - gap;
      panel.style.left = Math.max(gap, Math.min(besideMarker, rightEdge)) + 'px';
      panel.style.top = Math.max(gap, Math.min(marker.top - canvas.top, canvas.height - panel.offsetHeight - gap)) + 'px';
    };

    position();
    const observer = new ResizeObserver(position);
    observer.observe(body);
    observer.observe(panel);
    scroll.addEventListener('scroll', position, {passive: true});
    if (focusPopup.current) clearButton.current?.focus({preventScroll: true});
    focusPopup.current = false;

    return () => {
      observer.disconnect();
      scroll.removeEventListener('scroll', position);
    };
  }, [active]);

  function activate(next: MapSelection, keyboard = false) {
    const selection = selected?.element === next.element ? null : next;
    focusPopup.current = keyboard && !!selection;
    setSelected(selection);
    setPreview(null);
  }

  function dismiss() {
    if (popup.current?.contains(document.activeElement)) {
      selected?.element.focus({preventScroll: true});
    }
    setSelected(null);
    setPreview(null);
  }

  const handlers = {selected: selected?.item ?? null, preview: setPreview, activate};

  return (
    <div className="wf-seating-map wf-camp-map" onKeyDown={event => {
      if (event.key === 'Escape' && active) {
        event.stopPropagation();
        dismiss();
      }
    }}>
      <div ref={mapBody} className="wf-camp-map-body">
        <div ref={mapScroll} className="wf-camp-map-scroll" role="region" aria-label="Scrollable campground diagram" tabIndex={0}>
          <svg className="wf-camp-diagram-svg" viewBox="0 0 930 690" role="group" aria-label="Soo Pass Ranch camping areas">
            <RanchDiagram/>
            <CampgroundMarkers {...handlers}/>
            <RanchLabels/>
            <MapAmenities {...handlers} highlightAccessibility={highlightAccessibility}/>
          </svg>
        </div>
        {active && label && (
          <div ref={popup} className={`wf-seat-popup wf-camp-map-popup${selected ? ' is-pinned' : ''}`}
            role={selected ? 'dialog' : 'status'} aria-label={selected ? label : undefined}>
            {selected && <button ref={clearButton} className="wf-camp-map-dismiss" type="button"
              aria-label="Close map details" onClick={dismiss}><X aria-hidden="true"/></button>}
            <h4>
              {camp && <span className="wf-camp-map-swatch" aria-hidden="true"
                style={{background: areas[camp.id]?.fill ?? '#375365'}}/>}
              {amenity && <svg viewBox="-15 -15 30 30" aria-hidden="true"><MapSymbol kind={amenity.symbol}/></svg>}
              {label}
            </h4>
            {camp && <>
              <p>{camp.detail}</p>
              <p className="wf-camp-map-facts">{camp.concerts} <span aria-hidden="true">·</span> {camp.power}</p>
              <CampsitePricing id={camp.id} pinned={!!selected} />
              {selected && <a className="wf-camp-map-details-link" href={campgroundPath + '#campground-' + camp.id}
                onClick={() => { dismiss(); onCampgroundLink?.(camp.id); }}>{campgroundLinkLabel} <ArrowDown aria-hidden="true"/></a>}
            </>}
          </div>
        )}
      </div>
      <div className="wf-camp-map-foot">
        {showLegend && <ul className="wf-camp-map-key" aria-label="Map legend">
          {(Object.keys(symbolStyles) as SymbolKind[]).map(kind => <li key={kind}>
            <svg viewBox="-15 -15 30 30" aria-hidden="true"><MapSymbol kind={kind}/></svg>{symbolStyles[kind].label}
          </li>)}
        </ul>}
        <p>Hover over a marker for details. Select a campground to see purchase links. Locations are approximate. Restrooms are available in every campground.</p>
        {footerLink
          ? <a href={footerLink.href}>{footerLink.label}</a>
          : <a href={officialCampgroundMap} target="_blank" rel="noreferrer">Open official ranch map</a>}
      </div>
    </div>
  );
}
