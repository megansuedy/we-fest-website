"use client";
import {useEffect,useId,useLayoutEffect,useRef,useState,type KeyboardEvent,type ReactNode} from 'react';
import {ArrowRight,Maximize2,RotateCcw,X} from 'lucide-react';
import {seatingTiers,seatingGroups,seatingPrices,variantSelection,type SeatingVariant} from '@/lib/seating-map';
import tickets from '@/lib/ticket-data.json';

type DiagramProps={highlightAccessibility:boolean;selection:string;onSelect:(id:string)=>void;prefix:string;onPreview:(id:string,element:SVGGElement)=>void;onLeave:()=>void};
function SeatingDiagram({highlightAccessibility,selection,onSelect,prefix,onPreview,onLeave}:DiagramProps){
 const tier=(id:string)=>seatingTiers.find(t=>t.id===id)!;
 const selected=(id:string)=>selection==='all'||selection===id||tier(id).ticket===selection;
 const fill=(id:string)=>seatingPrices[id]?.soldOut?'#a6aaab':tier(id).pattern?`url(#${prefix}-${id})`:tier(id).fill;
 const activate=(event:KeyboardEvent<SVGGElement>,id:string)=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();onSelect(id)}};
 const area=(id:string,children:ReactNode)=> <g key={id} className={`wf-seat-area ${selected(id)?'is-active':'is-dimmed'}${highlightAccessibility && tier(id).ticket === 'accessible-seats' ? ' wf-access-map-area' : ''}`} role="button" tabIndex={0} aria-label={tier(id).name+'. '+tier(id).detail+(seatingPrices[id]?.soldOut?' · Sold out':'')} aria-pressed={selection===id} onMouseEnter={e=>onPreview(id,e.currentTarget)} onMouseLeave={onLeave} onFocus={e=>onPreview(id,e.currentTarget)} onBlur={onLeave} onClick={e=>{onSelect(id);onPreview(id,e.currentTarget)}} onKeyDown={event=>{activate(event,id);if(event.key==='Enter'||event.key===' ')onPreview(id,event.currentTarget)}} style={{fill:fill(id),color:seatingPrices[id]?.soldOut?'#20272b':tier(id).ink}}>{children}</g>;
 const box=(x:number,y:number,w:number,h:number)=> <rect x={x} y={y} width={w} height={h} rx="3"/>;
 const row=(x:number,y:number,text:string)=> <text className="wf-seat-row" x={x} y={y} textAnchor="middle">{text}</text>;
 const number=(x:number,y:number,text:string)=> <text className="wf-seat-number" x={x} y={y} textAnchor="middle">{text}</text>;
 return <svg className="wf-seating-svg" viewBox="90 175 1360 1080" role="group" aria-label="Interactive WE Fest seating map. Stage at the top; select a section for its details.">
  <defs>{seatingTiers.filter(t=>t.pattern).map(t=><pattern key={t.id} id={`${prefix}-${t.id}`} patternUnits="userSpaceOnUse" width={t.pattern==='dots'?12:9} height={t.pattern==='dots'?12:9} patternTransform={t.pattern==='diagonal'?'rotate(45)':undefined}><rect width="100%" height="100%" fill={t.fill}/>{t.pattern==='dots'?<circle cx="6" cy="6" r="1.4" fill={t.ink} opacity=".28"/>:<path d="M0 2H12" stroke={t.ink} strokeWidth="1.5" opacity=".38"/>}</pattern>)}</defs>
  <g className="wf-seat-stage"><path d="M356 207H1112L1124 248 1078 313H394L346 248Z"/><path className="wf-seat-stage-line" d="M346 248H1124"/><text x="735" y="288" textAnchor="middle">MAIN STAGE</text></g>
  {area('pit',<><path d="M563 317H720V334H651V367H818V334H751V317H905V382H563Z"/><text x="598" y="357" className="wf-seat-small" textAnchor="middle">PIT</text><text x="865" y="357" className="wf-seat-small" textAnchor="middle">PIT</text></>)}
  <path className="wf-seat-runway" d="M721 313H748V338H812V361H657V338H721Z"/>
  {area('blue',<><path d="M475 390 528 360H550V525H475Z"/>{box(475,533,75,82)}<path d="M920 360H941L994 390V525H920Z"/>{box(920,533,74,82)}{row(513,505,'1–26')}{row(957,505,'1–26')}{number(513,576,'8')}{number(957,576,'3')}{[563,655,743,831].map(x=><g key={x}>{box(x,601,74,41)}{row(x+37,627,'27–31')}</g>)}</>)}
  {area('premium-gold',<>{[563,831].map(x=><g key={x}>{box(x,386,74,138)}{row(x+37,470,'1–18')}</g>)}</>)}
  {area('premium-platinum',<>{[655,743].map(x=><g key={x}>{box(x,386,74,25)}{row(x+37,405,'1–5')}</g>)}</>)}
  {area('platinum',<>{[655,743].map(x=><g key={x}>{box(x,412,74,112)}{row(x+37,470,'6–18')}</g>)}</>)}
  {area('gold',<>{[563,655,743,831].map((x,i)=><g key={x}>{box(x,533,74,67)}{number(x+37,571,String(7-i))}{row(x+37,593,'19–26')}</g>)}</>)}
  {area('green',<>{box(475,616,75,68)}{box(920,616,74,68)}{row(513,658,'27–37')}{row(957,658,'27–37')}{[563,655,743,831].map(x=><g key={x}>{box(x,643,74,41)}{row(x+37,672,'32–36')}</g>)}</>)}
  {area('inner-reserved',<><path d="M446 420 460 432V534L394 616 337 566Z"/><path d="M412 426 422 432 326 560 274 509Z"/><path d="M451 559 460 569V676L404 624Z"/><path d="M1019 417 1006 433V528L1071 612 1134 561Z"/><path d="M1056 422 1043 429 1143 556 1187 512Z"/><path d="M1006 559 1019 557 1063 624 1006 678Z"/>{number(406,550,'9')}{number(1060,550,'2')}</>)}
  {area('outer-reserved',<><path d="M329 577 384 625 337 685 296 615Z"/><path d="M245 521 260 514 319 567 290 602Z"/><path d="M394 636 447 684H353Z"/><path d="M1084 624 1135 575 1227 683H1130Z"/><path d="M1199 515 1269 556 1217 608 1147 573Z"/><path d="M1074 636 1111 684H1022Z"/>{number(337,640,'10')}{number(1134,640,'1')}</>)}
  {area('ga-plus',<><path d="M127 626 251 568 316 694 189 757Z"/>{number(221,681,'GA+')}</>)}
  {area('grandstand-deck',<><path d="M1268 570 1372 628 1325 718 1221 663Z"/>{row(1315,667,'GD')}</>)}
  {area('lower-grandstand',<><path d="M1269 579 1314 607 1275 675 1230 652Z"/>{row(1275,638,'LG')}</>)}
  {area('lawn-silver',<><path d="M762 697H912V828H837V787L762 716Z"/>{box(837,835,75,112)}{box(923,697,139,131)}{box(923,835,139,112)}{box(1073,697,150,131)}{number(856,755,'104')}{number(992,755,'103')}{number(1148,755,'102')}</>)}
  {area('lawn-tier-one',<>{box(1073,835,150,112)}<text className="wf-seat-small" x="1148" y="895" textAnchor="middle">TIER 1</text></>)}
  {area('lawn-tier-two',<><path d="M1233 697H1272L1344 798V828H1233Z"/>{box(1233,835,111,112)}{number(1288,901,'101')}</>)}
  {area('accessible-vip',<><path d="M422 376 440 395 422 414 404 395Z"/><text className="wf-seat-access-label" x="390" y="369" textAnchor="end">ACCESSIBLE VIP</text><path className="wf-seat-pointer" d="M392 374 408 386"/></>)}
  {area('accessible-area',<><path d="M1396 863 1416 885 1364 929 1347 906Z"/>{box(1355,930,52,118)}<text className="wf-seat-access-label" x="1395" y="1090" textAnchor="end">ACCESSIBLE</text></>)}
  {area('ga-standing',<><path className="wf-seat-ga-boundary" d="M138 813 328 716H708V733L647 811V1032H138Z"/><text className="wf-seat-number" x="395" y="865" textAnchor="middle">GENERAL ADMISSION</text><text className="wf-seat-small" x="395" y="903" textAnchor="middle">STANDING ONLY</text></>)}
  {area('ga-chair',<><rect className="wf-seat-ga-boundary" x="835" y="1062" width="495" height="144" rx="8"/><text className="wf-seat-number" x="1082" y="1117" textAnchor="middle">GENERAL ADMISSION</text><text className="wf-seat-small" x="1082" y="1156" textAnchor="middle">BRING YOUR OWN LAWN CHAIR</text></>)}
  <text className="wf-seat-ground-note" x="390" y="1135" textAnchor="middle">GENERAL ADMISSION</text><text className="wf-seat-ground-note" x="390" y="1165" textAnchor="middle">REAR GROUNDS</text>
 </svg>;
}

export function SeatingMap({variant='seating',title,description,minimal=false,compact=false,showHeading=true,highlightAccessibility=false,pitPassId='pit'}:{variant?:SeatingVariant;title:string;description?:string;minimal?:boolean;compact?:boolean;showHeading?:boolean;highlightAccessibility?:boolean;pitPassId?:'pit'|'pit-daily'}){
 const uid=useId().replace(/:/g,''),dialog=useRef<HTMLDialogElement>(null);
 const [selection,setSelection]=useState(variantSelection(variant)),[expanded,setExpanded]=useState(false);
 const [preview,setPreview]=useState<{id:string;suffix:string;anchor:SVGGElement}|null>(null);
 const popup=useRef<HTMLDivElement>(null);
 const leaveTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const keepPreview=()=>{if(leaveTimer.current)clearTimeout(leaveTimer.current)};
 const closePreview=()=>{keepPreview();leaveTimer.current=setTimeout(()=>setPreview(null),220)};
 const showPreview=(id:string,anchor:SVGGElement,suffix:string)=>{
  keepPreview();
  setPreview({id,suffix,anchor});
 };

 useLayoutEffect(() => {
  const panel = popup.current;
  const canvas = panel?.parentElement;
  if (!preview || !panel || !canvas) return;

  function position() {
   if (!panel || !canvas || !preview) return;
   const bounds = canvas.getBoundingClientRect();
   const area = preview.anchor.getBoundingClientRect();
   const edge = 12;
   const maxLeft = bounds.width - panel.offsetWidth - edge;
   const right = area.right - bounds.left + 10;
   const left = area.left - bounds.left - panel.offsetWidth - 10;
   const beside = right <= maxLeft ? right : left >= edge ? left : right;
   panel.style.left = Math.max(edge, Math.min(beside, maxLeft)) + 'px';
   panel.style.top = Math.max(edge, Math.min(area.top - bounds.top, bounds.height - panel.offsetHeight - edge)) + 'px';
  }

  position();
  const observer = new ResizeObserver(position);
  observer.observe(canvas);
  observer.observe(panel);
  return () => observer.disconnect();
 }, [preview]);
 useEffect(()=>()=>{if(leaveTimer.current)clearTimeout(leaveTimer.current)},[]);
 const hoverTier=seatingTiers.find(t=>t.id===preview?.id);const hoverTicket=hoverTier?.ticket==='pit'?tickets.addOns.find(t=>t.id===pitPassId):tickets.tickets.find(t=>t.id===hoverTier?.ticket);
 const hoverPrice = hoverTier ? seatingPrices[hoverTier.id] : undefined;
 function openTicketDetails() {
  window.dispatchEvent(new Event('wf-show-all-tickets'));
  setExpanded(false);
  setPreview(null);
 }
 useEffect(()=>{if(!expanded){dialog.current?.close();return}dialog.current?.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[expanded]);
 const controls=(suffix:string)=><div className="wf-seating-controls"><label htmlFor={uid+suffix+'-area'}>Highlight an area<select id={uid+suffix+'-area'} value={selection} onChange={event=>setSelection(event.target.value)}><option value="all">Show all seating areas</option><optgroup label="Ticket areas">{seatingGroups.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</optgroup><optgroup label="Seating tiers">{seatingTiers.map(t=><option key={t.id} value={t.id}>{t.name}{seatingPrices[t.id]?.soldOut?' · Sold out':''}</option>)}</optgroup></select></label><button type="button" onClick={()=>setSelection('all')}><RotateCcw/>Show all</button>{suffix==='preview'?<button type="button" onClick={()=>setExpanded(true)}><Maximize2/>Enlarge map</button>:null}</div>;
 const map=(suffix:string)=><><div className="wf-seating-canvas" onMouseLeave={closePreview} onKeyDown={e=>{if(e.key==='Escape'){e.stopPropagation();setPreview(null)}}}><SeatingDiagram highlightAccessibility={highlightAccessibility} selection={selection} onSelect={setSelection} prefix={uid+suffix} onPreview={(id,el)=>showPreview(id,el,suffix)} onLeave={closePreview}/>{preview?.suffix===suffix&&hoverTier?<div ref={popup} className={`wf-seat-popup ${compact?'wf-seat-popup-compact':''}`} role="dialog" aria-label={hoverTier.name+' ticket preview'} onMouseEnter={keepPreview} onMouseLeave={closePreview} onFocus={keepPreview} onBlur={closePreview}><button className="wf-seat-popup-close" type="button" onClick={()=>setPreview(null)} aria-label="Close ticket preview"><X/></button><span className="wf-seat-popup-swatch" style={{background:hoverPrice?.soldOut?'#a6aaab':hoverTier.fill}}/><h4>{hoverTier.name}</h4>{!(compact)&&<p>{hoverTier.detail}</p>}{hoverTicket?<>{hoverPrice?.name ? <strong>{hoverPrice.name}</strong> : !compact && <strong>{hoverTicket.name}</strong>}<p className={`wf-seat-popup-price${hoverPrice?.soldOut?' is-sold-out':''}`}>{hoverPrice?.price ?? hoverTicket.price}{hoverPrice?.soldOut && <span className="wf-sold-out-tag">Sold out</span>}</p>{!(compact)&&'features' in hoverTicket?<p>{hoverTicket.features.slice(0,2).join(' · ')}</p>:null}<a href={'/tickets-passes#'+(hoverTier.ticket==='pit'?'addon-'+pitPassId:hoverTier.ticket)} onClick={openTicketDetails}>View more details<ArrowRight aria-hidden="true"/></a>{hoverTier.ticket==='general-admission' && (
  <a className="wf-seat-pit-link" href="/tickets-passes#addons" onClick={openTicketDetails}>
   Suggested add-on · Pit Pass <ArrowRight aria-hidden="true"/>
  </a>
 )}</>:null}</div>:null}</div></>;

 return <section className="wf-seating-map" aria-label={title}>{showHeading&&<div className="wf-seating-heading"><div><p>Soo Pass Ranch · Detroit Lakes, MN</p><h3>{title}</h3>{description?<span>{description}</span>:null}</div>{!minimal&&<img src="/assets/we-fest-cmf-logo.png" alt="WE Fest Country Music Festival" width="2000" height="451"/>}</div>}{controls('preview')}{map('preview')}<dialog ref={dialog} className="wf-seating-dialog" aria-label={title+' enlarged'} onCancel={()=>setExpanded(false)} onClick={event=>{if(event.target===event.currentTarget)setExpanded(false)}}><header><h3>{title}</h3><button type="button" aria-label="Close seating map" onClick={()=>setExpanded(false)}><X/></button></header><div className="wf-seating-dialog-content">{controls('large')}{map('large')}</div></dialog></section>;
}
