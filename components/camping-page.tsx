"use client";

import {useState} from 'react';
import {Accessibility, Check, ChevronDown, Crown, Droplets, Headphones, MapPin, Plug, Tent, Users, Waves} from 'lucide-react';
import {CampingVideo} from '@/components/camping-video';
import {CampgroundMap} from '@/components/campground-map';
import {FestivalImage} from '@/components/festival-image';
import {FAQList, FeatureList, Note, PageNav, Section} from '@/components/inner-ui';
import {FestivalButton} from '@/components/site-chrome';
import {campgroundFeatures, campgrounds, officialCampgroundMap, packingList, prohibitedItems, ranchDirections, siteSetup} from '@/lib/camping-page';
import {festivalPhoto} from '@/lib/festival-photos';
import data from '@/lib/ticket-data.json';

const {standard, electric} = data.camping;
const wristband = data.addOns.find(addOn => addOn.id === 'camp-access')!;
const vipArrival = data.addOns.find(addOn => addOn.id === 'vip-early-arrival');
const vipTimes = vipArrival?.checkIn ?? [];
const featureIcons = {vip: Crown, electric: Plug, social: Users, quiet: Headphones, accessible: Accessibility, lake: Waves, mixed: Users, relocated: MapPin};
const filters = ['All campgrounds', 'Electric options', 'Accessible'] as const;

const rules = [
  {question: 'Early access, wristbands and admission', answer: 'Early Access Passes are available for all campgrounds. To camp at WE Fest, you need a Campground Access Wristband and a 3-Day Admission Ticket (VIP, Reserved Seating, or General Admission).'},
  {question: 'Electric campsites', answer: 'Purchase an electric-specific site if you want an electrical hookup. Bring your own extension cords.'},
  {question: 'Quiet hours and generators', answer: 'Excessive noise is prohibited in all campgrounds, especially after 2:00 AM. Vent generators above your camper and shut them off at 2:00 AM unless the generator has an approved medical tag.'},
  {question: 'Onsite supplies', answer: 'Ice, firewood, and bottled water are available for purchase near campground tollbooths daily from 1:00 PM to 7:00 PM.'},
  {question: 'Campfires and grills', answer: 'Use a fire ring or above-ground pit, keep fires small and attended, and put them out completely before leaving. Follow Minnesota DNR burn restrictions. Buy firewood at the campground entrances. Keep propane grills at least 12 inches above the ground or any vegetation.'},
  {question: 'Campsite assignments, size and neighbors', answer: 'Staff assign sites at check-in. Keep all gear and your one vehicle inside the assigned space. An RV counts as the vehicle and sleeping unit. Buy two sites in advance for rigs over 40 feet. Northwoods has a 30-foot maximum. If you want to camp near another group, arrive together and let your campground manager know at check-in. They’ll do their best to place you nearby.'},
  {question: 'Age and accessible camping requirements', answer: 'Guests under 18 must be accompanied by a parent or legal guardian. Accessible camping requires a government-issued disability parking placard or plate.'},
  {question: 'Vehicle searches and campground conduct', answer: 'Vehicles are subject to search whenever they enter or re-enter the campgrounds, lots or venue grounds. Follow staff instructions and treat staff and campers respectfully. Breaking conduct or signage rules can result in removal without a refund. WE Fest decides which displays are offensive.'},
];

export function CampingContent() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All campgrounds');
  const [checked, setChecked] = useState<string[]>([]);
  const visible = campgrounds.filter(camp => filter === 'All campgrounds' || (
    filter === 'Electric options' ? camp.features.includes('electric') : camp.features.includes('accessible')
  ));

  return <>
    <PageNav items={[
      ['Video', 'camping-video'], ['Site types', 'site-types'], ['Campsite map', 'camp-map'],
      ['Compare campsites', 'campgrounds'], ['Arrival', 'camp-arrival'], ['Policies', 'policies'], ['Pack list', 'checklist'],
    ]}/>

    <CampingVideo/>

    <Section id="site-types" title="Choose your campsite" description="Pick standard camping or reserve a site with a hookup.">
      <div className="wf-card-grid two">
        {[standard, electric].map(site => {
          const powered = site === electric;
          const Icon = powered ? Plug : Tent;
          return <article
            id={powered ? 'electric-campsite' : 'standard-campsite'}
            className={'wf-camp-option wf-camp-tier ' + (powered ? 'electric' : 'standard')}
            key={site.name}
          >
            <Icon aria-hidden="true"/>
            <h3>{site.name}</h3>
            <p className="wf-card-price">{site.price}</p>
            <p>{site.campgrounds.join(' · ')}</p>
            <FeatureList items={powered
              ? [...site.facts, 'Pricing varies by outlet type.']
              : [...site.facts, 'Arrange a medical tag in advance if you need generator power after quiet hours.', 'Bring as many tents as will fit within your assigned space.']}/>
            <details><summary>Space and setup details</summary><FeatureList items={siteSetup}/></details>
            <FestivalButton href={site.href}>Buy {powered ? 'an electric' : 'a standard'} campsite</FestivalButton>
          </article>;
        })}
      </div>

      <article className="wf-camp-wristband">
        <span className="wf-camp-wristband-icon">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5.5 15.5v5c0 3 4.7 5.5 10.5 5.5s10.5-2.5 10.5-5.5v-5M12 25.6 8 30m8-4 3 4"/>
            <ellipse cx="16" cy="15.5" rx="10.5" ry="5.5"/>
            <path d="M9 15.5c1.3-1.2 3.8-2 7-2s5.7.8 7 2m-9 7h4"/>
          </svg>
        </span>
        <div>
          <h3>{wristband.name}</h3>
          <p>Everyone entering the campgrounds needs a wristband, including visitors. Buy one per person. Campers also need a campsite and a separate 3-day festival admission ticket.</p>
        </div>
        <div className="wf-camp-wristband-buy">
          <FestivalButton href={wristband.href}>Buy campground wristband</FestivalButton>
        </div>
      </article>
    </Section>

    <Section id="camp-map" kicker="Campsite Map" title="Find Your Campsite on the Map">
      <CampgroundMap onCampgroundLink={id => {
        setFilter('All campgrounds');
        requestAnimationFrame(() => {
          const card = document.getElementById('campground-' + id);
          const details = card?.querySelector('details');
          if (details) details.open = true;
          card?.scrollIntoView();
        });
      }}/>
    </Section>

    <Section id="campgrounds" title="Explore the campgrounds" description="Allow about 5–30 minutes to walk to the concert bowl, depending on your assigned site.">
      <div id="compare-campgrounds" className="wf-camp-comparison-anchor"/>
      <div className="wf-chips" role="group" aria-label="Filter campgrounds">
        {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}
      </div>
      <div className="wf-card-grid three">
        {visible.map(camp => (
          <article id={'campground-' + camp.id} key={camp.id} className={'wf-camp-profile camp-' + camp.id}>
            <div className="wf-camp-profile-heading">
              {camp.logo
                ? <img src={'/assets/camping/' + camp.logo + '.png'} alt="" width={800} height={641} loading="lazy"/>
                : <Accessibility aria-hidden="true"/>}
              <h3>{camp.name}</h3>
            </div>
            <ul className="wf-camp-tags">
              {camp.features.map(feature => {
                const Icon = featureIcons[feature];
                return <li key={feature}><Icon aria-hidden="true"/>{campgroundFeatures[feature]}</li>;
              })}
            </ul>
            <p className="wf-camp-profile-summary">{camp.summary}</p>
            <details className="wf-camp-profile-details">
              <summary>View the Details <ChevronDown aria-hidden="true"/></summary>
              <p>{camp.description}</p>
              {camp.id === 'accessible' && <a className="wf-inline-link" href="/accessibility-information">Accessibility details</a>}
            </details>
          </article>
        ))}
      </div>
      <p className="wf-results" role="status">{visible.length} camping options shown</p>
      <p className="wf-camp-age-note">Guests under 18 must be accompanied by a parent or legal guardian in every campground.</p>
    </Section>

    <Section id="camp-arrival" title="Campground check-in">
      <div className="wf-camp-arrival">
        <div className="wf-table-scroll" tabIndex={0} role="region" aria-label="2027 check-in booth hours">
          <table className="wf-table">
            <caption>2027 check-in booth hours</caption>
            <thead><tr><th scope="col">Date</th><th scope="col">Access</th><th scope="col">Hours</th></tr></thead>
            <tbody>
              <tr><th scope="row">Sat, July 31</th><td>VIP drop-off only, no overnight camping</td><td>{vipTimes[0]?.hours}</td></tr>
              <tr><th scope="row">Sun, August 1</th><td>VIP drop-off only, no overnight camping</td><td>{vipTimes[1]?.hours}</td></tr>
              {data.camping.checkIn.slice(1, 3).map((day, index) => <tr key={day.date}><th scope="row">{index === 0 ? "Mon, August 2" : "Tue, August 3"}</th><td>{day.description}</td><td>{'hours' in day ? day.hours : 'Closed'}</td></tr>)}
              <tr><th scope="row">Tue, August 3</th><td>VIP early arrival with the VIP pass</td><td>{vipTimes[2]?.hours}</td></tr>
              <tr><th scope="row">Wed, August 4 – Sat, August 7</th><td>All campers welcome</td><td>{data.camping.checkIn[3].hours}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="wf-camp-arrival-gallery">
          <FestivalImage photo={festivalPhoto('stay-camping')} loading="lazy"/>
          <FestivalImage photo={festivalPhoto('stay-ranch')} loading="lazy"/>
          <FestivalImage photo={festivalPhoto('getting-there-ranch')} loading="lazy"/>
        </div>
      </div>
      <Note>Check in before the booth closes at 10 PM. Confirm early-arrival hours on your pass before traveling.</Note>
      <div className="wf-card-grid three wf-camp-useful">
        <article><MapPin aria-hidden="true"/><h3>Driving in</h3><p>Starting Thursday, County Highway 22 is southbound only. Blue Ox campers arriving Thursday or later should approach from the north.</p><a className="wf-inline-link" href={ranchDirections} target="_blank" rel="noreferrer">Get directions</a></article>
        <article><Droplets aria-hidden="true"/><h3>Showers and supplies</h3><p>Every campground has free showers, restrooms and water access. Buy ice, firewood and bottled water near the tollbooths daily from 1–7 PM.</p><a className="wf-inline-link" href={officialCampgroundMap} target="_blank" rel="noreferrer">View official campground map</a></article>
        <article><Tent aria-hidden="true"/><h3>Early access</h3><p>Early-arrival passes are available for each campground. Bring your campsite pass, campground wristband and 3-day admission.</p><a className="wf-inline-link" href={wristband.href}>Find early-arrival passes</a></article>
      </div>
    </Section>

    <Section id="policies" tone="white" kicker="Campground Policies" title="A Few Rules at the Camp">
      <h3 className="wf-camp-requirements">Camping Requirements &amp; Helpful Information</h3>
      <FAQList items={rules}/>
      <div className="wf-camp-policy-note">
        <Plug aria-hidden="true"/>
        <div>
          <h3>CPAP Machines &amp; Overnight Power</h3>
          <p>CPAP machines are allowed at WE Fest. Please note that <strong>all generators must be turned off at 2:00 AM in every campground</strong> unless the generator has an approved <strong>medical tag</strong>.</p>
          <p>To obtain a medical tag, <a href="mailto:info@wefest.com">email</a> documentation from your doctor confirming that your condition requires electrical access throughout the night. If your CPAP is medically necessary, then please plan ahead and secure approval in advance.</p>
        </div>
      </div>
    </Section>

    <Section id="checklist" title="Camping checklist" description="Check items off as you pack.">
      <div className="wf-camp-pack">
        <div className="wf-camp-pack-list">
          <h3>What to bring</h3>
          <div className="wf-packing-list">
            {packingList.map(item => <label key={item} className={checked.includes(item) ? 'checked' : ''}>
              <input type="checkbox" checked={checked.includes(item)} onChange={() => setChecked(items => items.includes(item) ? items.filter(value => value !== item) : [...items, item])}/>
              <span>{item}</span><Check aria-hidden="true"/>
            </label>)}
          </div>
          <p className="wf-results" role="status">{checked.length} of {packingList.length} packed</p>
          <p>Keep outside food and drinks at camp. The concert field has separate entry rules.</p>
        </div>
        <details id="prohibited-items" className="wf-camp-prohibited" open>
          <summary>Prohibited items</summary>
          <p>WE Fest confiscates prohibited items and does not return them.</p>
          <ul>{prohibitedItems.map(item => <li key={item}>{item}</li>)}</ul>
        </details>
      </div>
    </Section>
  </>;
}
