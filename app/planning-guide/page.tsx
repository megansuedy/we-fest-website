import type {Metadata} from 'next';
import {ArrowUpRight} from 'lucide-react';
import {InfoCard, InnerHero, Section} from '@/components/inner-ui';
import {FoodVendors} from '@/components/music-experience-pages';
import {foodVendorId} from '@/lib/food-vendors';
import {campgrounds} from '@/lib/camping-page';
import {GuideOptionsSearch, type GuideOption} from '@/components/guide-options-search';
import {FestivalButton, InnerFestivalBanner, SiteFooter, SiteHeader} from '@/components/site-chrome';
import {PerfectFestFit} from '@/components/ticket-planner';
import {CampPurchaseNote, CampsiteCards, ParkingCards, TicketAddOnCards} from '@/components/tickets-travel-pages';
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';
import festivalInfo from '@/lib/info-data.json';
import ticketData from '@/lib/ticket-data.json';

export const metadata: Metadata = {
  title: 'The Buyers Guide — WE Fest 2027',
  description: 'Plan your WE Fest weekend with the ticket finder, campground and parking passes, festival activities, and food options.',
};

const essentials = [
  {title: 'Festival map and directions', href: '/map-parking', description: 'Find entrances, shuttle stops, drop-off points, and directions to Soo Pass Ranch.'},
  {title: 'Accessibility', href: '/accessibility-information', description: 'Plan for accessible seating, parking, camping, and on-site assistance.'},
  {title: 'Festival essentials', href: '/festival-info', description: 'Check the bag policy, safety information, and what to bring.'},
  {title: 'Wristband activation', href: '/wristband-activation', description: 'Find out how to register your wristband and set up cashless payments.'},
];

const experience = festivalInfo.pages.experience;
const guideOptions: GuideOption[] = [
  ...ticketData.tickets.map(ticket => ({
    title: ticket.name,
    category: 'Concert tickets',
    href: '/tickets-passes#' + ticket.id,
    description: ticket.price + ' · ' + ticket.features[0],
    keywords: ticket.id === 'ga-plus' ? 'GA+' : ticket.id === 'general-admission' ? 'GA' : ticket.features.join(' '),
  })),
  {title: 'Concert Seating Map', category: 'Concert tickets', href: '/tickets-passes#seating',
    description: 'Explore the concert bowl and compare seating areas.'},
  {title: 'Group tickets', category: 'Concert tickets', href: '/tickets-passes#groups',
    description: 'Get help buying 10 or more VIP or Reserved seats.'},
  ...ticketData.addOns.map(addOn => ({
    title: addOn.name,
    category: addOn.id.startsWith('pit') ? 'Concert add-ons' : 'Camping add-ons',
    href: (addOn.id.startsWith('pit') ? '/tickets-passes' : '') + '#addon-' + addOn.id,
    description: addOn.price + ' · ' + (addOn.facts?.[0] ?? 'Choose an early arrival option at checkout.'),
    keywords: addOn.facts?.join(' '),
  })),
  ...[ticketData.camping.standard, ticketData.camping.electric].map((site, index) => ({
    title: site.name,
    category: 'Camping & lodging',
    href: '#camp-pass-' + index,
    description: site.price + ' · ' + site.facts[0],
    keywords: site.campgrounds.join(' ') + ' ' + site.facts.join(' '),
  })),
  ...campgrounds.map(camp => ({
    title: camp.name + ' camping',
    category: 'Camping & lodging',
    href: '/camping#campground-' + camp.id,
    description: camp.summary,
    keywords: camp.detail,
  })),
  {title: 'Campground map', category: 'Camping & lodging', href: '/tickets-passes#camp-map',
    description: 'Find campground locations, individual site prices, and camping pass links.'},
  {title: 'Off-site lodging', category: 'Camping & lodging', href: '/off-site-lodging',
    description: 'Find hotels and other places to stay near Detroit Lakes.'},
  ...ticketData.parking.map((pass, index) => ({
    title: pass.name, category: 'Parking & travel', href: '#parking-pass-' + index,
    description: pass.price + ' · ' + pass.location, keywords: pass.facts.join(' '),
  })),
  {title: 'Music lineup', category: 'Music & activities', href: '/music',
    description: 'Explore the WE Fest artist lineup.'},
  ...experience.activities.map(activity => ({
    title: activity.title, category: 'Music & activities', href: '#' + activity.artwork,
    description: activity.description, badge: '2026 activity',
    keywords: [activity.category, ...activity.details].join(' '),
  })),
  ...experience.vendors.map(vendor => ({
    title: vendor.name, category: 'Food & drinks', href: '/experience#' + foodVendorId(vendor.name),
    description: vendor.food + ' · ' + vendor.location, badge: '2026 vendor',
    keywords: vendor.glutenFree ? 'gluten free GF' : undefined,
  })),
  ...essentials.map(item => ({...item, category: item.href === '/map-parking' ? 'Parking & travel' : 'Festival essentials'})),
];

export default function PlanningGuidePage() {
  return (
    <div className="wf-inner-page">
      <SiteHeader />
      <main id="main">
        <InnerHero slug="planning-guide" title="The Buyers" accent="Guide"
          description="Find the right ticket, pick a place to stay, and explore what to do and eat at WE Fest."
          action="Buy tickets" actionHref="/tickets-passes" photoCaption="Your WE Fest weekend"
          artwork={<div className="wf-hero-photo"><FestivalImage photo={festivalPhoto('good-time-guide-hero')} /></div>} />
        <section id="ticket-finder" className="wf-ticket-finder-intro" aria-labelledby="ticket-finder-title">
          <h2 id="ticket-finder-title">The Road to WE Fest</h2>
          <p>Browse festival options or use the ticket finder to build your weekend checklist.</p>
          <GuideOptionsSearch options={guideOptions} />
        </section>
        <div className="wf-planner-content wf-guide-content">
          <PerfectFestFit />
          <Section id="ticket-options" title="Ticket options"
            description="Choose General Admission or GA+, reserve a seat or lawn chair, or explore VIP and accessible seating.">
            <ul className="wf-planning-ticket-list">
              {ticketData.tickets.map(ticket => (
                <li key={ticket.id}>
                  <a href={'/tickets-passes#'+ticket.id}>{ticket.name}<ArrowUpRight aria-hidden="true" /></a>
                  <strong>{ticket.price}</strong>
                </li>
              ))}
            </ul>
            <div className="wf-actions">
              <FestivalButton href="/tickets-passes#admission">Compare all tickets</FestivalButton>
              <a className="wf-inline-link" href="/tickets-passes#seating">Explore the seating map<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </Section>
          <Section id="camping-passes" title="Camping and lodging" description="Choose a standard or electric campsite at Soo Pass Ranch, or stay off-site near Detroit Lakes.">
            <CampPurchaseNote />
            <CampsiteCards />
            <div className="wf-actions">
              <a className="wf-inline-link" href="/camping">Compare campgrounds and see arrival details<ArrowUpRight aria-hidden="true" /></a>
              <a className="wf-inline-link" href="/off-site-lodging">Find off-site lodging<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </Section>
          <Section id="camping-addons" title="Camping add-ons">
            <TicketAddOnCards camping />
          </Section>
          <Section id="parking" title="Parking passes">
            <ParkingCards purchaseButtons wishlistHearts />
          </Section>
          <Section id="activities" title="Festival activities"
            description="Explore activities from the 2026 festival while you plan. Check the Experience page for the 2027 schedule when it’s announced.">
            <div className="wf-card-grid two">
              {experience.activities.map(activity => (
                <InfoCard key={activity.title} id={activity.artwork} title={activity.title}>
                  <p>{activity.description}</p>
                </InfoCard>
              ))}
            </div>
            <div className="wf-actions">
              <FestivalButton href="/experience#activities">Explore activity details</FestivalButton>
              <a className="wf-inline-link" href="/music">View the music lineup<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </Section>
          <FoodVendors />
          <Section id="essentials" title="Before you go">
            <div className="wf-card-grid two">
              {essentials.map(item => (
                <InfoCard key={item.href} title={item.title} href={item.href}><p>{item.description}</p></InfoCard>
              ))}
            </div>
          </Section>
        </div>
        <InnerFestivalBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
