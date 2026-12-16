import type {Metadata} from 'next';
import {ArrowUpRight} from 'lucide-react';
import {FeatureList, InfoCard, Note, Section} from '@/components/inner-ui';
import {FoodVendors} from '@/components/music-experience-pages';
import {FestivalButton, InnerFestivalBanner, SiteFooter, SiteHeader} from '@/components/site-chrome';
import {PerfectFestFit, TicketPlannerLayout} from '@/components/ticket-planner';
import {ParkingCards, TicketAddOnCards} from '@/components/tickets-travel-pages';
import {WishlistHeart} from '@/components/ticket-wishlist';
import festivalInfo from '@/lib/info-data.json';
import ticketData from '@/lib/ticket-data.json';

export const metadata: Metadata = {
  title: 'Planning Guide — WE Fest 2027',
  description: 'Plan your WE Fest weekend with the ticket finder, campground and parking passes, festival activities, and food options.',
};

const essentials = [
  {title: 'Festival map and directions', href: '/map-parking', description: 'Find entrances, shuttle stops, drop-off points, and directions to Soo Pass Ranch.'},
  {title: 'Accessibility', href: '/accessibility-information', description: 'Plan for accessible seating, parking, camping, and on-site assistance.'},
  {title: 'Festival essentials', href: '/festival-info', description: 'Check the bag policy, safety information, and what to bring.'},
  {title: 'Wristband activation', href: '/wristband-activation', description: 'Find out how to register your wristband and set up cashless payments.'},
];

export default function PlanningGuidePage() {
  return (
    <div className="wf-inner-page">
      <SiteHeader />
      <main id="main">
        <Section className="wf-planning-intro">
          <p className="wf-eyebrow">August 4–7, 2027 · Soo Pass Ranch</p>
          <h1>Planning Guide</h1>
          <p>Find the right ticket, pick a place to stay, and explore what to do and eat at WE Fest.</p>
          <FestivalButton href="#ticket-finder">Start with the ticket finder</FestivalButton>
        </Section>
        <TicketPlannerLayout planning>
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
            <div id="camp-purchase-note">
              <Note>A campsite, campground access wristband, and concert ticket are separate purchases. Each person entering a campground needs a wristband.</Note>
            </div>
            <div className="wf-card-grid two">
              {[ticketData.camping.standard, ticketData.camping.electric].map((site, index) => (
                <InfoCard key={site.name} id={'camp-pass-'+index} title={site.name} href={site.href}
                  label="Buy now" linkStyle="button" headingAction={<WishlistHeart id={'camp-pass-'+index}/>}>
                  <p className="wf-card-price">{site.price}</p>
                  <FeatureList items={site.facts} />
                </InfoCard>
              ))}
            </div>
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
              {festivalInfo.pages.experience.activities.map(activity => (
                <InfoCard key={activity.title} title={activity.title}>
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
        </TicketPlannerLayout>
        <InnerFestivalBanner />
      </main>
      <SiteFooter />
    </div>
  );
}
