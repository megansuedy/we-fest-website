"use client";
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';
import {useEffect,useState} from "react";
import {ArrowUpRight,Check,MapPin,Tent,Plug,BedDouble,CalendarDays,Ticket,Hotel,Waves,House,Bus,MapPinned,Accessibility,Armchair,CarFront,Crown,PlusCircle,UsersRound,type LucideIcon} from "lucide-react";
import data from "@/lib/ticket-data.json";
import {seatingPrices, seatingTiers} from "@/lib/seating-map";
import {FestivalButton} from "@/components/site-chrome";
import {FeatureList,InfoCard,MapViewer,Note,SearchField,Section} from "@/components/inner-ui";

import {SeatingMap} from "@/components/seating-map";
import {CampgroundMap} from "@/components/campground-map";
import {FestivalMapTabs} from "@/components/festival-map-tabs";
import {TicketPlannerLayout} from "@/components/ticket-planner";
import {WishlistHeart} from "@/components/ticket-wishlist";

const mapPath=(name:string)=>'/assets/inner/map-'+name+'.jpg';
const ticketGroups: readonly {key:string; label:string; Icon:LucideIcon; ids:readonly string[]}[] = [
 {key:'vip',label:'VIP',Icon:Crown,ids:['vip']},
 {key:'premium',label:'Premium Seating',Icon:Armchair,ids:['reserved','grandstand-deck','lower-grandstand','reserved-lawn-chair']},
 {key:'ga',label:'GA',Icon:UsersRound,ids:['general-admission','ga-plus']},
 {key:'accessible',label:'Accessible',Icon:Accessibility,ids:['accessible-seats']},
];
const ticketTypeFilters = [
 {key:'all', label:'All tickets', Icon:Ticket},
 ...ticketGroups,
];
const ticketCardLabels: Record<string,string> = {
 vip:'The VIP Life',
 reserved:'Reserved Seating',
 'grandstand-deck':'Grandstand Seating',
 'lower-grandstand':'Grandstand Seating',
 'reserved-lawn-chair':'Reserved Lawn Chair',
 'general-admission':'General Admission',
 'ga-plus':'General Admission · New for 2027',
 'accessible-seats':'Accessible Seating',
};
type TicketPageResult={id:string;title:string;category:string;text:string;keywords?:string};
const ticketPriceNote = 'Prices include the ticket fees listed by Front Gate Tickets. Availability may change. Check Front Gate Tickets for current inventory and any applicable taxes or shipping.';
const ticketPageIndex:TicketPageResult[]=[
 {id:'main-content',title:'Find your tickets and passes',category:'Page overview',text:'Big-stage moments, a spot for your lawn chair, or the whole VIP experience. Find your ticket to Country Heaven in ’27. August 4–7, 2027, Soo Pass Ranch, Detroit Lakes, Minnesota.'},
 ...data.tickets.map(t=>({id:t.id,title:t.name,category:'Concert tickets',text:[t.price,...t.features,'accessibility' in t?t.accessibility:''].join(' '),keywords:t.id==='general-admission'?'GA':t.id==='ga-plus'?'GA+ GA plus':''})),
 ...data.addOns.map(a=>({id:'addon-'+a.id,title:a.name,category:'Add-ons',text:[a.price,...('facts' in a?a.facts??[]:['Early arrival for VIP campers. Select your arrival option at checkout.'])].join(' ')})),
 ...[data.camping.standard, data.camping.electric].map((site, index) => ({
  id:'camp-pass-'+index, title:site.name, category:'Campsite tickets',
  text:[site.price, ...site.campgrounds, ...site.facts].join(' · '),
 })),
 ...data.parking.map((pass, index) => ({
  id: 'parking-pass-'+index, title: pass.name, category: 'Parking passes',
  text: [pass.price, pass.location, ...pass.facts].join(' · '),
 })),
 {id:'camp-map',title:'Campground map',category:'Maps',text:'Find campsite prices and buy standard and electric campsites at Soo Pass Ranch.',keywords:'camping'},
 {id:'seating',title:'Concert Seating Map',category:'Maps',text:'Explore the concert bowl: VIP, Reserved, Grandstand, Lawn Chair, General Admission, and GA+ areas. View full map and seating locations.',keywords:'chart overview stage'},
 {id:'admission',title:'Wednesday kickoff & payment plans',category:'Ticket information',text:'3-day concert tickets include the Wednesday kickoff. Payment plans from $50 down. Four days. Your way.'},
 {id:'ticket-price-note',title:'Prices, fees & availability',category:'Ticket information',text:ticketPriceNote},
 {id:'groups',title:'Group ticket sales',category:'Groups',text:'Buying 10 or more VIP or Reserved seats? Group sales offers personalized seating help and payment-plan options. Ask about group tickets. Bring your people. A whole crew of country fans.'},
];
function TicketTierPrices({ticketId}: {ticketId: string}) {
 const tiers = seatingTiers
  .filter(tier => tier.ticket === ticketId)
  .flatMap(tier => {
   const price = seatingPrices[tier.id];
   return price ? [{...price, id: tier.id, name: price.name ?? tier.name}] : [];
  });

 if (!tiers.length) return null;
 return <details className="wf-ticket-tier-list">
  <summary>Prices by seating tier</summary>
  <ul>
   {tiers.map(tier => <li key={tier.id} className={tier.soldOut ? 'is-sold-out' : undefined}>
    <span>{tier.name}</span>
    <strong>{tier.price}</strong>
    {tier.soldOut && <span className="wf-sold-out-tag">Sold out</span>}
   </li>)}
  </ul>
 </details>;
}

function AdmissionCard({ticket, category, Heading = "h4"}: {ticket: (typeof data.tickets)[number]; category: string; Heading?: "h3" | "h4"}) {
 return <article className={`wf-ticket-card wf-ticket-category-${category}`} id={ticket.id}>
  <div className="wf-ticket-top">
   <span>{ticketCardLabels[ticket.id]}</span>
   <WishlistHeart id={ticket.id}/>
  </div>
  <Heading className="wf-ticket-card-title">{ticket.name.replace('3-Day ', '')}</Heading>
  <p className="wf-ticket-price">{ticket.price}<small>3-day ticket · USD</small></p>
  <TicketTierPrices ticketId={ticket.id}/>
  <FeatureList items={ticket.features}/>
  {'accessibility' in ticket && <p className="wf-small-note">{ticket.accessibility}</p>}
  <div className="wf-ticket-bottom">
   <FestivalButton href={ticket.href}>Buy now</FestivalButton>
   {ticket.id === 'vip' && <a href="/vip-experience" className="wf-inline-link">Explore VIP<ArrowUpRight/></a>}
  </div>
  {ticket.id === 'general-admission' && <div className="wf-ticket-suggested-addon">
   <span>Suggested add-on</span>
   <a className="wf-inline-link" href="#addons">Explore Pit Passes <ArrowUpRight aria-hidden="true"/></a>
  </div>}
  <details className="wf-ticket-map">
   <summary>View seating location</summary>
   <MapViewer src={mapPath(ticket.id)} title={ticket.name+' seating map'} compact/>
  </details>
 </article>;
}

const normalizeTicketSearch=(value:string)=>value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function TicketsContent(){
 const [query,setQuery]=useState(''),[kind,setKind]=useState('all'),[sort,setSort]=useState('featured');
 useEffect(() => {
  function openMovedSection() {
   const id = location.hash.slice(1);
   const moved = /^(ticket-finder|perfect-fit)$/;
   if (moved.test(id)) location.replace('/planning-guide' + location.hash);
  }
  function showAllTickets() {
   setKind('all');
   setQuery('');
   requestAnimationFrame(() => requestAnimationFrame(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({block:'start'});
   }));
  }
  openMovedSection();
  window.addEventListener('hashchange', openMovedSection);
  window.addEventListener('wf-show-all-tickets', showAllTickets);
  return () => {
   window.removeEventListener('hashchange', openMovedSection);
   window.removeEventListener('wf-show-all-tickets', showAllTickets);
  };
 }, []);

 const groups=ticketGroups.filter(group=>kind==='all'||kind===group.key).map(group=>({
  ...group,
  tickets:data.tickets.filter(ticket=>group.ids.includes(ticket.id)),
 })).filter(group=>group.tickets.length);
 const pricedTickets = sort === 'featured' ? [] : groups
  .flatMap(group => group.tickets.map(ticket => ({ticket, category:group.key})))
  .sort((a,b) => sort === 'price-asc'
   ? a.ticket.minPrice - b.ticket.minPrice
   : b.ticket.minPrice - a.ticket.minPrice);
 const ticketCount=groups.reduce((count,group)=>count+group.tickets.length,0);
 const terms=normalizeTicketSearch(query).split(' ').filter(Boolean);const matches=terms.length?ticketPageIndex.filter(entry=>{const text=normalizeTicketSearch([entry.title,entry.category,entry.text,entry.keywords??''].join(' '));return terms.every(term=>text.split(' ').some(word=>word.startsWith(term)))}):[];
 const visitSearchResult=(event:React.MouseEvent<HTMLAnchorElement>,id:string)=>{event.preventDefault();setKind('all');setQuery('');requestAnimationFrame(()=>requestAnimationFrame(()=>{const el=document.getElementById(id);if(el){history.pushState(null,'','#'+id);el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}}));};
 return <TicketPlannerLayout>
 <section id="seating" className="wf-ticket-seating-overview"><MapViewer src={mapPath('seating')} title="Concert Seating Map" description="VIP, Reserved, Grandstand, Lawn Chair, General Admission, and GA+ areas." minimal/></section>
 <Section id="admission" kicker="Four days. Your way." title="Compare ticket and pass options"><div className="wf-ticket-facts"><span><CalendarDays/>3-day concert tickets</span><span><Check/>Wednesday kickoff included</span><span><Ticket/>Payment plans from $50 down</span></div><div className="wf-filter-bar"><SearchField label="Search this page" value={query} onChange={setQuery} placeholder="Search tickets, campsites, add-ons, or parking…"/>
  <fieldset className="wf-ticket-type-filter">
   <legend>Ticket type</legend>
   <div className="wf-ticket-type-grid">
    {ticketTypeFilters.map(({key,label,Icon})=>(
     <label key={key} className={`wf-ticket-type-tile wf-ticket-category-${key}`}>
      <input className="sr-only" type="radio" name="ticket-type" value={key}
       checked={kind===key} onChange={()=>setKind(key)}/>
      <span>
       <Icon aria-hidden="true"/>
       {key==='ga'?'GA (General Admission)':label}
      </span>
     </label>
    ))}
    <a href="#addons" className="wf-ticket-type-tile wf-ticket-category-addons">
     <span><PlusCircle aria-hidden="true"/>Concert Add-ons</span>
    </a>
   </div>
  </fieldset>
  <div className="wf-ticket-type-grid wf-ticket-pass-grid">
   <a href="#camping-passes" className="wf-ticket-type-tile wf-ticket-category-camping">
    <span><Tent aria-hidden="true"/>Camping Passes</span>
   </a>
   <a href="#parking" className="wf-ticket-type-tile wf-ticket-category-parking">
    <span><CarFront aria-hidden="true"/>Parking Passes</span>
   </a>
  </div>
  <label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label></div>{query.trim()?<div className="wf-page-search-results" aria-label="Page search results"><div className="wf-search-results-heading"><p role="status">{matches.length} {matches.length===1?'result':'results'} on this page for “{query}”</p><button type="button" onClick={()=>setQuery('')}>Clear search</button></div>{matches.length?<ul>{matches.map(result=><li key={result.id}><a href={'#'+result.id} onClick={event=>visitSearchResult(event,result.id)}><span>{result.category}</span><h3>{result.title}</h3><p>{result.text}</p><ArrowUpRight aria-hidden="true"/></a></li>)}</ul>:<p>No matches on this page. Try “reserved,” “payment plan,” or “VIP.”</p>}</div>:null}<p className="wf-results" role="status">{ticketCount} ticket {ticketCount===1?'option':'options'}</p>
 {sort === 'featured' ? <div className="wf-ticket-groups">{groups.map(group=>(
  <section key={group.key} className={`wf-ticket-group wf-ticket-category-${group.key}`} aria-labelledby={`ticket-group-${group.key}`}>
   <h3 id={`ticket-group-${group.key}`}>{group.label}</h3>
   <div className="wf-ticket-grid">{group.tickets.map(ticket=>(
    <AdmissionCard key={ticket.id} ticket={ticket} category={group.key}/>
   ))}</div>
  </section>
 ))}</div> : <div className="wf-ticket-grid">
  {pricedTickets.map(({ticket, category})=>(
   <AdmissionCard key={ticket.id} ticket={ticket} category={category} Heading="h3"/>
  ))}
 </div>}
 {!ticketCount&&<div className="wf-empty"><p>No ticket types match that search.</p><button onClick={()=>{setQuery('');setKind('all')}}>Reset filters</button></div>}<div id="ticket-price-note"><Note>{ticketPriceNote}</Note></div></Section><Section id="addons" className="wf-ticket-addons" title="Concert add-ons"><TicketAddOnCards camping={false}/></Section><Section id="camping-passes" title="Campsite tickets" description="Choose a standard or electric campsite at Soo Pass Ranch.">
   <CampsiteCards />
   <div id="camp-map" className="wf-ticket-camp-map">
    <h3>Campground map</h3>
    <CampgroundMap campgroundPath="/camping" showLegend={false}
     footerLink={{href:"/camping",label:"More Info on Campsites"}}/>
   </div>
  </Section>
  <Section id="camping-addons" className="wf-ticket-addons" title="Camping add-ons">
   <CampPurchaseNote />
   <TicketAddOnCards camping />
  </Section>
  <Section id="parking" title="Parking passes">
   <ParkingCards purchaseButtons wishlistHearts />
  </Section>
  <Section id="groups" tone="blue"><div className="wf-split"><div><p className="wf-eyebrow">Bring your people</p><h2>A whole crew of country fans.</h2><p>Buying 10 or more VIP or Reserved seats? Group sales offers personalized seating help and payment-plan options.</p><FestivalButton href="/contact-us?topic=Tickets">Ask about group tickets</FestivalButton></div><FestivalImage className="wf-rounded-photo" photo={festivalPhoto('tickets-group')} loading="lazy"/></div></Section></TicketPlannerLayout>;
}
export function CampPurchaseNote() {
 return <div id="camp-purchase-note">
  <Note>A campsite, campground access wristband, and concert ticket are separate purchases. Each person entering a campground needs a wristband.</Note>
 </div>;
}

export function CampsiteCards() {
 return <div className="wf-card-grid two">
   {[data.camping.standard, data.camping.electric].map((site, index) => {
    const id = 'camp-pass-' + index;
    return <InfoCard key={id} id={id} title={site.name} href={site.href}
      label="Buy now" linkStyle="button" headingAction={<WishlistHeart id={id} />}>
     <p className="wf-card-price">{site.price}</p>
     <FeatureList items={site.facts} />
    </InfoCard>;
   })}
 </div>;
}
export function TicketAddOnCards({camping}: {camping: boolean}) {
 return (
  <div className={camping ? "wf-card-grid two" : "wf-card-grid three"}>
   {data.addOns.filter(addOn => camping !== addOn.id.startsWith('pit')).map(addOn => (
    <InfoCard key={addOn.id} id={'addon-'+addOn.id} title={addOn.name} href={addOn.href}
      label="Buy now" linkStyle="button" headingAction={<WishlistHeart id={'addon-'+addOn.id}/>}>
     <p className="wf-card-price">{addOn.price}</p>
     {'facts' in addOn ? <FeatureList items={addOn.facts!}/> : <p>Early arrival for VIP campers. Select your arrival option at checkout.</p>}
     {(addOn.id === 'pit' || addOn.id === 'pit-daily') && (
      <details className="wf-ticket-map">
       <summary>View Pit Pass location</summary>
       <SeatingMap variant="pit" pitPassId={addOn.id}
        title="Main Stage Pit standing area" compact showHeading={false}/>
      </details>
     )}
    </InfoCard>
   ))}
  </div>
 );
}

export function ParkingCards({purchaseButtons=false,wishlistHearts=false}:{purchaseButtons?:boolean;wishlistHearts?:boolean}){return <div className="wf-card-grid three">{data.parking.map((p,i)=><InfoCard id={'parking-pass-'+i} key={p.name} title={p.name} href={p.href} label="Buy now" linkStyle={purchaseButtons?"button":"inline"} headingAction={wishlistHearts?<WishlistHeart id={'parking-pass-'+i}/>:undefined}><p className="wf-card-price">{p.price}<small>{p.duration ?? '3-day pass'}</small></p><p>{p.location}</p><FeatureList items={p.facts}/></InfoCard>)}</div>}
const stayOptions = [
  {
    id: "standard",
    title: data.camping.standard.name,
    description: "Set up camp at Soo Pass Ranch on a site without an electrical hookup.",
    href: "/camping#standard-campsite",
    photo: "stay-content-photo-02",
    icon: Tent,
  },
  {
    id: "electric",
    title: data.camping.electric.name,
    description: "Reserve a campsite with a 30-amp or 50-amp electrical hookup.",
    href: "/camping#electric-campsite",
    photo: "stay-content-photo-01",
    icon: Plug,
  },
  {
    id: "lodging",
    title: "Off-site lodging",
    description: "Explore hotels, resorts, and vacation rentals around Detroit Lakes.",
    href: "/off-site-lodging",
    photo: "stay-lodging",
    icon: BedDouble,
  },
] as const;

export function StayContent() {
  return (
    <>
      <Section>
        <div className="wf-stay-options" role="group" aria-label="Accommodations">
          {stayOptions.map(({ id, title, description, href, photo, icon: Icon }) => (
            <a key={id} className={`wf-stay-card wf-stay-card-${id}`} href={href}>
              <FestivalImage photo={festivalPhoto(photo)} loading="lazy" />
              <h2>{title}</h2>
              <p>{description}</p>
              <span className="wf-stay-card-action">
                <Icon aria-hidden="true" />
                Learn more
              </span>
            </a>
          ))}
        </div>
      </Section>
      <Section tone="blue">
        <div className="wf-split">
          <div>
            <p className="wf-eyebrow">Maps and Parking</p>
            <h2>Got your tickets. Now what?</h2>
            <p className="wf-stay-arrival-intro">
              Get directions to Soo Pass Ranch, use the parking map to find your lot, and see which gate to head to. Check shuttle and drop-off details before festival day.
            </p>
            <FestivalButton href="/map-parking">Plan your arrival</FestivalButton>
          </div>
          <FestivalImage className="wf-rounded-photo" photo={festivalPhoto("stay-ranch-arrival")} loading="lazy" />
        </div>
      </Section>
    </>
  );
}

const lodgingCardDetails = [
  {Icon: Hotel, description: 'A room around town, with a comfortable place to unwind after the shows.'},
  {Icon: Waves, description: 'Make a lakes-country getaway part of your festival weekend.'},
  {Icon: Tent, description: 'Explore off-site RV parks and campgrounds in the surrounding area.'},
  {Icon: House, description: 'Find a place with room for your festival crew.'},
];

export function LodgingContent() {
  return <>
    <Section kicker="Your Detroit Lakes home base" title="Stay close to the music.">
      <div className="wf-card-grid two wf-lodging-cards">
        {data.lodging.categories.map(({name, href}, index) => {
          const {Icon, description} = lodgingCardDetails[index];
          return <InfoCard key={name} title={name} href={href.replace('http:', 'https:')}
            label="Browse the local directory"
            icon={<span className="wf-lodging-icon" aria-hidden="true"><Icon/></span>}>
            <p>{description}</p>
          </InfoCard>;
        })}
      </div>
      <Note>WE Fest does not publish lodging rates or room inventory. Confirm availability, travel distance, cancellation terms, and any shuttle service with your chosen property.</Note>
      <div className="wf-section-link"><FestivalButton href="/map-parking">Plan your arrival</FestivalButton></div>
    </Section>
    <Section tone="blue">
      <div className="wf-split">
        <FestivalImage className="wf-rounded-photo" photo={festivalPhoto('lodging-return')} loading="lazy"/>
        <div>
          <p className="wf-eyebrow">Plan the way back</p>
          <h2>Stay out late. Get home sorted.</h2>
          <p>Ask your hotel about transportation before booking. The Chamber&apos;s published shuttle information still refers to 2026; 2027 routes, hours, and rates are awaiting confirmation.</p>
          <div className="wf-actions">
            <FestivalButton href="/map-parking">Explore arrival options</FestivalButton>
          </div>
        </div>
      </div>
    </Section>
  </>;
}
const arrivalTopics = [
  {title: 'Directions', text: data.travel.address + ' · ' + data.travel.roadAlert, href: data.travel.directionsUrl},
  {title: 'Drop-off', text: data.travel.dropOff, href: '#shuttles'},
  {title: 'Road conditions', text: 'Check Minnesota 511 for current road and traffic conditions before leaving.', href: data.travel.trafficUrl},
];

export function MapParkingContent() {
  return <TicketPlannerLayout travel>
    <Section id="directions" className="wf-travel-directions wf-travel-tilt" kicker="Your destination" title="Soo Pass Ranch, Detroit Lakes.">
      <div className="wf-address">
        <MapPin aria-hidden="true"/>
        <p>{data.travel.address}</p>
        <a className="wf-text-link" href={data.travel.directionsUrl} target="_blank" rel="noreferrer">
          Open Google Maps<ArrowUpRight aria-hidden="true"/>
        </a>
      </div>
      <div className="wf-card-grid three">
        {arrivalTopics.map(({title, text, href}) => <InfoCard key={title} title={title} href={href} label="View details">
          <p>{text}</p>
        </InfoCard>)}
      </div>
      <div className="wf-section-link"><a className="wf-inline-link" href="/camping#camp-arrival">
        Camping arrival details<ArrowUpRight aria-hidden="true"/>
      </a></div>
    </Section>

    <Section id="maps" className="wf-travel-maps" title="Festival maps">
      <FestivalMapTabs ranchMapOptions={{
        showLegend: false,
        campgroundLinkLabel: "More info on camping",
        footerLink: {href: "/camping", label: "More Camping Information"},
      }} />
    </Section>

    <Section id="parking" className="wf-travel-tilt" title="Park your ride. Find your people.">
      <ParkingCards purchaseButtons/>
      <aside className="wf-parking-rules" aria-labelledby="parking-rules-title">
        <h3 id="parking-rules-title">Parking Rules</h3>
        <FeatureList items={[
          'Parking passes allow one entry per day.',
          'No overnight parking. Vehicles must leave by 2:30 AM.',
          'Accessible parking requires a disability plate, placard, or hangtag.',
        ]}/>
      </aside>
    </Section>

    <Section id="shuttles" className="wf-travel-tilt" title="Shuttles & drop-offs.">
      <div className="wf-card-grid two wf-shuttle-cards">
        <InfoCard title="Hilltop Parking & Transit" href={data.parking[1].href} label="Buy parking" linkStyle="button"
          icon={<Bus className="wf-shuttle-icon" aria-hidden="true"/>}>
          <p>Hilltop Parking &amp; Transit is on 130th Street between County Highway 22 and 260th Avenue, about a mile from the concert venue. The area has parking for hundreds of vehicles, including charter buses, and helps ease traffic near the East and West Gates.</p>
          <p><strong>Rideshare, drop-off, and pick-up:</strong> Meet your ride at Hilltop. A free shuttle takes passengers between Hilltop and the West Gate.</p>
          <FeatureList items={['Attendants: 1–10 PM', 'Shuttles: 1 PM–2 AM', 'All vehicles out by 2:30 AM']}/>
          <a className="wf-inline-link" href={data.assets.hilltopShuttleMap} target="_blank" rel="noreferrer">
            View the Hilltop shuttle map<ArrowUpRight aria-hidden="true"/>
          </a>
        </InfoCard>
        <InfoCard title="Shuttles" href={data.sourceUrls.chamberShuttle} label="More Details"
          icon={<MapPinned className="wf-shuttle-icon" aria-hidden="true"/>}>
          <p className="wf-small-note"><strong>2026 schedule and fares for reference.</strong> Check with the Chamber or your hotel for 2027 updates.</p>
          <p><strong>Fairgrounds shuttle:</strong> The Detroit Lakes Regional Chamber of Commerce sponsors service between Becker County Fairgrounds (1310 Rossman Ave, Detroit Lakes, MN 56501) and the WE Fest West Gate. The Fairgrounds are a short walk from the beach and offer free daytime parking.</p>
          <p>Shuttles ran every 20 minutes from noon to 2 AM, Thursday through Saturday, with unlimited rides on a valid pass. The Fairgrounds booth was open from noon to 10:30 PM.</p>
          <FeatureList items={[
            'Campers rode free by showing their WE Fest camping wristband.',
            'Other riders bought a cash-only wristband at the Fairgrounds: $20 for 1 day, $25 for 2 days, or $30 for 3 days.',
          ]}/>
          <p><strong>Hotel shuttle:</strong> Anderson Bus served most Detroit Lakes hotels from 1 PM to 1:30 AM each day. Check with your hotel for service and pickup times.</p>
        </InfoCard>
      </div>
    </Section>
  </TicketPlannerLayout>;
}
