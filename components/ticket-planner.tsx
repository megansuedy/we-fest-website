'use client';
import {useEffect,useRef,useState,type MouseEvent,type ReactNode} from 'react';
import {Ticket,PlusCircle,Tent,CarFront,Map,Users,Route,Bus,Armchair,Footprints,Check,Heart,Sparkles,Utensils, type LucideIcon} from 'lucide-react';
import data from '@/lib/ticket-data.json';
import {Section} from '@/components/inner-ui';
import {saveTicketWishlist} from '@/components/ticket-wishlist';
type NavItem={label:string;href:string;Icon:LucideIcon;step?:number};
const planSteps = [
 { id: 'perfect-fit', label: 'Find your ticket', Icon: Ticket },
 { id: 'ticket-options', label: 'Compare ticket types', Icon: Ticket },
 { id: 'camping-passes', label: 'Choose your campsite', Icon: Tent },
 { id: 'camping-addons', label: 'Camping add-ons', Icon: PlusCircle },
 { id: 'parking', label: 'Pick your parking', Icon: CarFront },
 { id: 'activities', label: 'Explore activities', Icon: Sparkles },
 { id: 'vendors', label: 'Find food and drinks', Icon: Utensils },
];
const ticketLinks: NavItem[] = [
 { label: 'Seating map', href: '#seating', Icon: Map },
 { label: 'Compare all tickets', href: '#admission', Icon: Ticket },
 { label: 'Concert add-ons', href: '#addons', Icon: PlusCircle },
 { label: 'Campsite tickets', href: '#camping-passes', Icon: Tent },
 { label: 'Camping add-ons', href: '#camping-addons', Icon: PlusCircle },
 { label: 'Parking passes', href: '#parking', Icon: CarFront },
 { label: 'Group tickets', href: '#groups', Icon: Users },
];
const travelLinks: NavItem[] = [
 { label: 'Directions', href: '#directions', Icon: Route },
 { label: 'Maps', href: '#maps', Icon: Map },
 { label: 'Parking', href: '#parking', Icon: CarFront },
 { label: 'Shuttles & drop-offs', href: '#shuttles', Icon: Bus },
];

export function TicketPlannerLayout({children,travel=false,planning=false,introExtra}:{children:ReactNode;travel?:boolean;planning?:boolean;introExtra?:ReactNode}){
 const links = travel ? travelLinks : planning
  ? ticketLinks.filter(link => !planSteps.some(step => '#'+step.id === link.href))
    .map(link => ({...link,href:'/tickets-passes'+link.href}))
  : [...ticketLinks, {label:'Good Times Guide',href:'/planning-guide',Icon:Route}];
 const layout = useRef<HTMLDivElement>(null);
 const sidebar = useRef<HTMLElement>(null);
 const [active,setActive] = useState(travel ? 'directions' : planning ? 'perfect-fit' : 'seating');
 const items = planSteps.map(({id,label,Icon},index) => ({
  label, href: '#' + id, Icon, step: index + 1,
 }));

 useEffect(() => {
  const container = layout.current;
  const nav = sidebar.current;
  if (!container || !nav) return;

  const ids = new Set([
   ...(planning ? planSteps.map(({id}) => id) : []),
   ...(travel ? travelLinks : planning ? [] : ticketLinks).map(({href}) => href.slice(1)),
  ]);
  const sections = Array.from(container.querySelectorAll<HTMLElement>('.wf-planner-content [id]'))
   .filter(section => ids.has(section.id));
  const phone = matchMedia('(max-width: 760px)');
  let frame = 0;
  function update() {
   frame = 0;
   const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
   const threshold = padding + (phone.matches ? (nav?.offsetHeight ?? 0) : 0) + 4;
   let current = sections[0];
   for (const section of sections) {
    if (section.getBoundingClientRect().top <= threshold) current = section;
   }
   if (current) setActive(current.id);
  }
  function schedule() {
   if (!frame) frame = requestAnimationFrame(update);
  }
  function measure() {
   container?.style.setProperty('--planner-anchor-offset', phone.matches ? `${nav?.offsetHeight ?? 0}px` : '0px');
   schedule();
  }
  const observer = new ResizeObserver(measure);
  observer.observe(nav);
  measure();
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('hashchange',schedule);
  phone.addEventListener('change',measure);
  return () => {
   cancelAnimationFrame(frame);
   observer.disconnect();
   window.removeEventListener('scroll',schedule);
   window.removeEventListener('hashchange',schedule);
   phone.removeEventListener('change',measure);
  };
 },[travel,planning]);

 function openSection(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith('#') || event.defaultPrevented || event.button !== 0 ||
   event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(href.slice(1));
  if (!section) return;
  event.preventDefault();
  if (location.hash !== href) history.pushState(null, '', href);
  section.scrollIntoView({block:'start',behavior:'instant'});
  if (!section.hasAttribute('tabindex')) section.tabIndex = -1;
  section.focus({preventScroll:true});
  setActive(section.id);
 }
 return <>{planning&&<section id="ticket-finder" className="wf-ticket-finder-intro" aria-labelledby="ticket-finder-title"><h2 id="ticket-finder-title">The Road to WE Fest</h2><p>Browse festival options or use the ticket finder to build your weekend checklist.</p>{introExtra}</section>}<div ref={layout} className="wf-planner-layout"><aside ref={sidebar} className={travel ? "wf-planner-sidebar wf-travel-sidebar" : "wf-planner-sidebar"}><nav aria-label={travel ? "Map and parking sections" : planning ? "What do you need?" : "Ticket options"}>{travel ? <h2>Plan your arrival</h2> : planning ? <><p className="wf-eyebrow">What do you need?</p><h2>Your WE Fest Guide</h2><ol>{items.map(({label,href,Icon,step})=><li key={href}><a href={href} onClick={event=>openSection(event,href)} aria-current={href==='#'+active?'step':undefined}><span className="wf-plan-number">0{step}</span><Icon aria-hidden="true"/><span>{label}</span></a></li>)}</ol></> : <h2>Tickets &amp; seating</h2>}<div className="wf-plan-quick-links">{links.map(({label,href,Icon})=><a key={href} href={href} onClick={event=>openSection(event,href)} aria-current={href==='#'+active?'location':undefined}><Icon aria-hidden="true"/>{label}</a>)}</div></nav></aside><div className="wf-planner-content">{children}</div></div></>;
}
type Choice={value:string;title:string;text:string;Icon?:LucideIcon};
function Choices({legend,name,value,onChange,options}:{legend:string;name:string;value:string;onChange:(value:string)=>void;options:Choice[]}){return <fieldset className="wf-fit-fieldset"><legend>{legend}</legend><div className="wf-fit-options">{options.map(({value:v,title,text,Icon})=><label key={v} className={value===v?'is-chosen':''}><input type="radio" name={name} value={v} checked={value===v} onChange={()=>onChange(v)}/>{Icon&&<Icon aria-hidden="true"/>}<span><strong>{title}</strong><small>{text}</small></span>{value===v&&<Check className="wf-fit-check" aria-hidden="true"/>}</label>)}</div></fieldset>}
export function PerfectFestFit(){
 const [experience,setExperience]=useState(''),[seat,setSeat]=useState('reserved'),[chair,setChair]=useState('provided'),[pit,setPit]=useState(false),[camp,setCamp]=useState('none'),[parking,setParking]=useState('none');
 const [saveStatus,setSaveStatus]=useState<{selection:string;message:string}|null>(null);
 const admissionId=experience==='seat'?seat:experience==='standing'?'general-admission':experience==='chair'?(chair==='provided'?'reserved-lawn-chair':'general-admission'):'';
 const ticket=data.tickets.find(t=>t.id===admissionId);
 const campsite=camp==='standard'?data.camping.standard:camp==='electric'?data.camping.electric:null;
 const parkingPass=parking==='extra'?data.addOns.find(a=>a.id==='extra-vehicle'):parking==='none'?null:data.parking[Number(parking)];
 const needs:{name:string;price:string;detail:string;id:string;page?:string}[]=[];
 if(ticket)needs.push({name:ticket.name,price:ticket.price,detail:'Your concert admission',id:ticket.id,page:'/tickets-passes'});
 if(experience==='standing'&&pit){const a=data.addOns.find(a=>a.id==='pit')!;needs.push({name:a.name,price:a.price,detail:'Add-on, concert admission also required',id:'addon-pit',page:'/tickets-passes'})}
 if(campsite){needs.push({name:campsite.name,price:campsite.price,detail:'Campsite purchase, separate from admission',id:'camp-pass-'+(camp==='standard'?0:1)});const a=data.addOns.find(a=>a.id==='camp-access')!;needs.push({name:a.name,price:a.price,detail:'One wristband per person entering camp',id:'addon-camp-access'})}
 if(parkingPass)needs.push({name:parkingPass.name,price:parkingPass.price,detail:parking==='extra'?'One pass per extra camper vehicle':'Parking pass, separate from admission',id:parking==='extra'?'addon-extra-vehicle':'parking-pass-'+parking});
 const wishlistIds=needs.map(item=>item.id);
 const selection=wishlistIds.join(',');
 return <Section id="perfect-fit" className="wf-fit-tool"><div className="wf-fit-layout"><div className="wf-fit-questions"><Choices legend="01 / Find your place in the crowd" name="fest-experience" value={experience} onChange={setExperience} options={[{value:'seat',title:'I want a seat',text:'Choose a reserved seat or the VIP experience.',Icon:Armchair},{value:'standing',title:'I’m here to stand & dance',text:'General Admission, with an optional Pit Pass.',Icon:Footprints},{value:'chair',title:'Lawn chair life',text:'Reserve a chair or bring your own.',Icon:Armchair}]}/>{experience==='seat'&&<Choices legend="Your seating preference" name="fest-seat" value={seat} onChange={setSeat} options={[{value:'reserved',title:'Reserved seating',text:'An assigned stadium-style seat.'},{value:'vip',title:'VIP reserved seating',text:'Assigned seating with VIP hospitality.'},{value:'lower-grandstand',title:'Lower grandstand',text:'An assigned seat with full shade.'},{value:'grandstand-deck',title:'Grandstand deck',text:'Shared seating and standing space. Stairs only.'},{value:'accessible-seats',title:'Accessible seating',text:'Explore accessible ticket options.'}]}/>} {experience==='chair'&&<Choices legend="Who’s bringing the chair?" name="fest-chair" value={chair} onChange={setChair} options={[{value:'provided',title:'Have a chair waiting for me',text:'Reserved Lawn Chair, with an assigned spot.'},{value:'own',title:'I’ll bring my own',text:'General Admission lawn-chair area.'}]}/>} {experience==='standing'&&<label className="wf-fit-checkbox"><input type="checkbox" checked={pit} onChange={e=>setPit(e.target.checked)}/><span><strong>Add a Main Stage Pit Pass</strong><small>Standing directly in front of the stage. Requires separate concert admission; contact ticketing for accessible alternatives.</small></span></label>}<Choices legend="02 / Make it a camping weekend?" name="fest-camp" value={camp} onChange={value=>{setCamp(value);if(value==='none'&&parking==='extra')setParking('none')}} options={[{value:'none',title:'No campsite needed',text:'I’m staying elsewhere.'},{value:'standard',title:'Standard campsite',text:'No electrical hookup.',Icon:Tent},{value:'electric',title:'Electric campsite',text:'Electrical access at your purchased site.',Icon:Tent}]}/><Choices legend="03 / Pick your parking" name="fest-parking" value={parking} onChange={setParking} options={[{value:'none',title:'No separate parking pass',text:camp==='none'?'I’m using a ride or shuttle.':'I’m parking within my campsite’s vehicle allowance.'},{value:'0',title:'Premium parking',text:'Walk to the East Gates.',Icon:CarFront},{value:'1',title:'Hilltop parking',text:'Free shuttle to the West Gate.',Icon:Bus},{value:'2',title:'Accessible parking',text:'Disability plate or placard required.',Icon:CarFront},...(camp!=='none'?[{value:'extra',title:'Extra camper vehicle',text:'A separate lot for an extra vehicle. No in-and-out.',Icon:CarFront}]:[])]}/></div><aside className="wf-fit-result" aria-label="Find what you need for WE Fest"><p className="wf-eyebrow">Find what you need for WE Fest</p><h3>Your Ticket Guide</h3>{!needs.length?<p className="wf-fit-start">Choose a ticket, campsite, or parking option to start your checklist.</p>:<><p className="wf-fit-count" role="status">{needs.length} {needs.length===1?'item':'items'} in your weekend plan</p><ul>{needs.map(n=><li key={n.name}><Check aria-hidden="true"/><div><strong>{n.name}</strong><span>{n.price}</span><small>{n.detail}</small><a href={(n.page ?? '')+'#'+n.id}>View details</a></div></li>)}</ul><p className="wf-fit-footnote">This is a planning checklist. Admission, campsite, camp access, and parking are separate purchases. Prices, fees, and availability are confirmed at checkout.</p><div className="wf-fit-wishlist-actions">
   <button type="button" className="wf-fit-wishlist-save" onClick={()=>{
    const saved=saveTicketWishlist(wishlistIds);
    setSaveStatus({selection,message:saved?'Saved to your wishlist.':'Could not save. Check whether cookies are enabled.'});
   }}><Heart aria-hidden="true"/> Save to my wishlist</button>
   <a href="/wishlist">View wishlist</a>
  </div>
  <p className="wf-fit-wishlist-status" role="status">{saveStatus?.selection===selection?saveStatus.message:null}</p>
  <button type="button" onClick={()=>{setExperience('');setSeat('reserved');setChair('provided');setPit(false);setCamp('none');setParking('none');setSaveStatus(null)}}>Start over</button></>}</aside></div></Section>;
}
