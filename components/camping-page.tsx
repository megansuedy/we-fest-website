"use client";

import {useState} from 'react';
import {Accessibility, ArrowDown, Check, Crown, Droplets, Flame, Headphones, MapPin, Plug, ShieldCheck, Tent, Users, Waves} from 'lucide-react';
import {CampgroundMap} from '@/components/campground-map';
import {FestivalImage} from '@/components/festival-image';
import {FAQList, FeatureList, Note, PageNav, Section} from '@/components/inner-ui';
import {FestivalButton} from '@/components/site-chrome';
import {campgroundFeatures, campgrounds, packingList, prohibitedItems, siteSetup} from '@/lib/camping-page';
import {festivalPhoto} from '@/lib/festival-photos';
import data from '@/lib/ticket-data.json';

const {standard, electric} = data.camping;
const wristband = data.addOns.find(addOn => addOn.id === 'camp-access')!;
const vipArrival = data.addOns.find(addOn => addOn.id === 'vip-early-arrival');
const vipTimes = vipArrival?.checkIn ?? [];
const featureIcons = {vip: Crown, electric: Plug, social: Users, quiet: Headphones, accessible: Accessibility, lake: Waves, mixed: Users, relocated: MapPin};
const filters = ['All campgrounds', 'Electric options', 'Accessible'] as const;

const rules = [
  {question: 'Noise, generators and overnight medical power', answer: 'Avoid excessive noise, especially after 2 AM. Vent generators above your camper and turn them off by 2 AM. If you need overnight power for a CPAP or other medical equipment, arrange an approved medical tag in advance.'},
  {question: 'Campfires and grills', answer: 'Use a fire ring or above-ground pit, keep fires small and attended, and put them out completely before leaving. Follow Minnesota DNR burn restrictions. Buy firewood at the campground entrances. Keep propane grills at least 12 inches above the ground or any vegetation.'},
  {question: 'Campsite assignments, size and neighbors', answer: 'Staff assign sites at check-in. Keep all gear and your one vehicle inside the assigned space. An RV counts as the vehicle and sleeping unit. Buy two sites in advance for rigs over 40 feet. Northwoods has a 30-foot maximum. Arrive together and ask the campground manager about neighboring sites.'},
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
      ['Site types', 'site-types'], ['Campsite map', 'camp-map'], ['Campgrounds', 'campgrounds'],
      ['Compare', 'compare-campgrounds'], ['Arrival', 'camp-arrival'], ['Policies', 'policies'], ['Pack list', 'checklist'], ['Video', 'camping-video'],
    ]}/>

    <Section id="site-types" title="Choose your campsite" description="Pick standard camping or reserve a site with a hookup.">
      <div className="wf-card-grid two">
        {[standard, electric].map(site => {
          const powered = site === electric;
          const Icon = powered ? Plug : Tent;
          return <article className={'wf-camp-option wf-camp-tier ' + (powered ? 'electric' : 'standard')} key={site.name}>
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
        <span className="wf-camp-wristband-icon"><ShieldCheck aria-hidden="true"/></span>
        <div>
          <h3>{wristband.name}</h3>
          <p>Everyone entering the campgrounds needs a wristband, including visitors. Buy one per person. Campers also need a campsite and a separate 3-day festival admission ticket.</p>
        </div>
        <div className="wf-camp-wristband-buy">
          <strong>{wristband.price} per person</strong>
          <FestivalButton href={wristband.href}>Buy campground wristband</FestivalButton>
        </div>
      </article>
    </Section>

    <Section id="camp-map" tone="teal" kicker="Campsite Map" title="Find Your Campsite on the Map">
      <CampgroundMap/>
    </Section>

    <Section id="campgrounds" title="Explore the campgrounds">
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
            <p>{camp.detail}</p>
            <ul className="wf-camp-tags">
              {camp.features.map(feature => {
                const Icon = featureIcons[feature];
                return <li key={feature}><Icon aria-hidden="true"/>{campgroundFeatures[feature]}</li>;
              })}
            </ul>
            <div className="wf-camp-profile-links">
              <a className="wf-inline-link" href="#compare-campgrounds">Compare site types <ArrowDown aria-hidden="true"/></a>
              {camp.id === 'accessible' && <a className="wf-inline-link" href="/accessibility-information">Accessibility details</a>}
            </div>
          </article>
        ))}
      </div>
      <p className="wf-results" role="status">{visible.length} camping options shown</p>
    </Section>

    <Section id="compare-campgrounds" tone="white" title="Compare campgrounds" description="Most walks to the concert bowl take about 5–30 minutes, depending on your assigned site.">
      <div className="wf-table-scroll" tabIndex={0} role="region" aria-label="Campground comparison table">
        <table className="wf-table wf-camp-comparison">
          <thead><tr><th scope="col">Campground</th><th scope="col">Concert access</th><th scope="col">Setting & amenities</th><th scope="col">Electric hookups</th><th scope="col">Age mix</th></tr></thead>
          <tbody>{campgrounds.map(camp => <tr id={'compare-campground-' + camp.id} key={camp.id}><th scope="row">{camp.name}</th><td>{camp.concerts}</td><td>{camp.activity}</td><td>{camp.power}</td><td>{camp.ages}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="wf-camp-table-note">Guests under 18 must be accompanied by a parent or legal guardian in every campground.</p>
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
              {data.camping.checkIn.slice(1, 3).map(day => <tr key={day.date}><th scope="row">{day.date}</th><td>{day.description}</td><td>{'hours' in day ? day.hours : 'Closed'}</td></tr>)}
              <tr><th scope="row">Tue, August 3</th><td>VIP early arrival with the VIP pass</td><td>{vipTimes[2]?.hours}</td></tr>
              <tr><th scope="row">August 4–7, 2027</th><td>All campers welcome</td><td>{data.camping.checkIn[3].hours}</td></tr>
            </tbody>
          </table>
        </div>
        <FestivalImage photo={festivalPhoto('stay-camping')} loading="lazy"/>
      </div>
      <Note>Check in before the booth closes at 10 PM. Confirm early-arrival hours on your pass before traveling.</Note>
      <div className="wf-card-grid three wf-camp-useful">
        <article><MapPin aria-hidden="true"/><h3>Driving in</h3><p>Starting Thursday, County Highway 22 is southbound only. Blue Ox campers arriving Thursday or later should approach from the north.</p></article>
        <article><Droplets aria-hidden="true"/><h3>Showers and supplies</h3><p>Every campground has free showers, restrooms and water access. Buy ice, firewood and bottled water near the tollbooths daily from 1–7 PM.</p></article>
        <article><Tent aria-hidden="true"/><h3>Early access</h3><p>Early-arrival passes are available for each campground. Bring your campsite pass, campground wristband and 3-day admission.</p><a className="wf-inline-link" href={wristband.href}>Find early-arrival passes</a></article>
      </div>
    </Section>

    <Section id="policies" tone="white" kicker="Campground Policies" title="A Few Rules at the Camp">
      <FAQList items={rules}/>
      <div className="wf-camp-policy-note">
        <Flame aria-hidden="true"/>
        <div><h3>Overnight medical power</h3><p>Email a doctor’s note to <a href="mailto:info@wefest.com">info@wefest.com</a> before the festival to request a medical tag for overnight generator use. Include documentation that you need power through the night.</p></div>
      </div>
    </Section>

    <Section id="checklist" title="Camping checklist" description="Check items off as you pack.">
      <div className="wf-camp-pack">
        <div>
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
        <div>
          <FestivalImage photo={festivalPhoto('stay-ranch')} loading="lazy"/>
          <details id="prohibited-items" className="wf-camp-prohibited" open>
            <summary>Prohibited items</summary>
            <p>WE Fest confiscates prohibited items and does not return them.</p>
            <ul>{prohibitedItems.map(item => <li key={item}>{item}</li>)}</ul>
          </details>
        </div>
      </div>
    </Section>
    <Section id="camping-video" tone="blue" title="Camping at WE Fest" description="This 2025 video shows what camping at the ranch is like. Use the check-in schedule above for 2027 dates and hours.">
      <div className="wf-camp-video">
        <iframe title="Your 2025 Guide to Camping at WE Fest on YouTube" src="https://www.youtube-nocookie.com/embed/nn-L0UDkSaI"
          loading="lazy" allow="encrypted-media; picture-in-picture; web-share" allowFullScreen/>
      </div>
      <a className="wf-inline-link wf-camp-video-link" href="https://www.youtube.com/watch?v=nn-L0UDkSaI">Watch on YouTube</a>
    </Section>
  </>;
}
