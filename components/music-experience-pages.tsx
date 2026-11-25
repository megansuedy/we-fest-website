"use client";
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';
import {LineupBrowser} from '@/components/lineup-browser';
import {useState} from "react";
import {ArrowUpRight,Music,Search,X} from "lucide-react";
import musicData from "@/lib/music-data.json";
import info from "@/lib/info-data.json";
import {FestivalButton} from "@/components/site-chrome";
import {Note,PageNav,SearchField,Section,SourceNote} from "@/components/inner-ui";

export function MusicContent(){return <LineupBrowser/>}
export function HistoryContent(){const years=[...musicData.history].reverse();const [year,setYear]=useState(years[0].year),[query,setQuery]=useState('');const selected=years.find(x=>x.year===year)!;const names=selected.artists.filter(x=>x.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>a.localeCompare(b));return <><PageNav items={[["Past lineups","past-lineups"],["Our story","our-story"]]}/><Section id="past-lineups" kicker="The songs. The stories. The summers." title="A few decades of good company." description="Travel through the lineups published in WE Fest's official archive, from the first festival in 1983 through 2024."><div className="wf-history-controls"><label>Choose a year<select value={year} onChange={e=>setYear(Number(e.target.value))}>{years.map(x=><option key={x.year} value={x.year}>{x.year}</option>)}</select></label><SearchField label="Search this year's artists" value={query} onChange={setQuery} placeholder={`Search the ${year} lineup…`}/></div><div className="wf-history-stage"><div className="wf-history-year">{year}<span>WE FEST LINEUP</span></div><ul>{names.map((name,i)=><li key={name+i}>{name}</li>)}</ul>{!names.length?<p className="wf-empty">No matching artists in {year}.</p>:null}</div><p className="wf-small-note">The current official archive ends at 2024 and does not list a 2020 festival. Artist names follow the published archive.</p></Section><Section id="our-story" tone="teal"><div className="wf-split"><div><p className="wf-eyebrow">Since 1983</p><h2>Same ranch. A lifetime of memories.</h2><p>From Tammy Wynette, Alabama, and Merle Haggard in 1983 to generations of country favorites, Soo Pass Ranch has been the backdrop for summer after summer of music.</p><p>Bring your own chapter to Country Heaven in &apos;27.</p><FestivalButton href="/music">Meet the 2027 lineup</FestivalButton></div><img className="wf-rounded-photo" src="/assets/inner/history-1.jpeg" alt="Country music performances from the WE Fest history archive" loading="lazy"/></div><div className="wf-history-gallery">{musicData.banners.slice(1).map(x=><img key={x.local_image} src={x.local_image} alt="A moment from the WE Fest performance archive" loading="lazy"/>)}</div><SourceNote href="https://wefest.com/we-fest-history/" label="Official lineup archive"/></Section></>}
const activityPhotos = {
 'Baggo Tournament': festivalPhoto('experience-lawn-games'),
 'The East Village': festivalPhoto('experience-east-village-card'),
 'Line Dancing Lessons': festivalPhoto('experience-dancing-card'),
 'Daily Themes': festivalPhoto('experience-themes'),
 'Karaoke': festivalPhoto('experience-karaoke'),
 'Scavenger Hunt': festivalPhoto('experience-explore'),
} satisfies Record<string, ReturnType<typeof festivalPhoto>>;
const experience = info.pages.experience;
const activityCategories = ['All activities', ...new Set(experience.activities.map(activity => activity.category))];

export function ExperienceContent() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All activities');
  const [vendorQuery, setVendorQuery] = useState('');
  const activities = experience.activities.filter(activity =>
    (activity.title + ' ' + activity.description).toLowerCase().includes(query.toLowerCase()) &&
    (category === 'All activities' || activity.category === category),
  );
  const vendors = experience.vendors.filter(vendor =>
    (vendor.name + ' ' + vendor.food).toLowerCase().includes(vendorQuery.toLowerCase()),
  );

  return <>
    <Section id="activities" kicker="There's a whole ranch to explore" title="More than music."
      description="Between the sets, discover the places and activities that have made festival weekends so memorable.">
      <Note>Explore past festival favorites below. The official activity guide still features 2026 programming; 2027 activity times, registration, and themes will be announced separately.</Note>
      <div className="wf-filter-bar">
        <SearchField label="Search activities" value={query} onChange={setQuery} placeholder="Find your kind of fun…"/>
        <label>Activity type
          <select value={category} onChange={event => setCategory(event.target.value)}>
            {activityCategories.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <div className="wf-activity-grid">
        {activities.map(activity => {
          const photo = activityPhotos[activity.title as keyof typeof activityPhotos];
          return <article key={activity.title} className="wf-activity-card">
            {photo && <FestivalImage photo={photo} loading="lazy"/>}
            <div>
              <span className="wf-badge">{activity.category}</span>
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <small>{activity.title === 'The East Village' ? '2027 hours to be announced' : 'Past festival favorite · 2027 details to come'}</small>
            </div>
          </article>;
        })}
      </div>
      {activities.length === 0 && <p className="wf-empty">No activities match. Try another search or category.</p>}
    </Section>
    <Section id="east-village" tone="teal">
      <div className="wf-split">
        <FestivalImage className="wf-rounded-photo" photo={festivalPhoto('experience-east-village-feature')} loading="lazy"/>
        <div>
          <p className="wf-eyebrow">Meet me in the East Village</p>
          <h2>A little detour. A lot of good times.</h2>
          <p>Outside the concert bowl, near the eastside campground tunnel, the East Village brings together food, drinks, games, and a place to catch up with friends.</p>
          <p className="wf-small-note">Check back for the 2027 opening hours and activity schedule.</p>
          <FestivalButton href="/map-parking">Find it on the map</FestivalButton>
        </div>
      </div>
    </Section>
    <Section id="vendors" kicker="Something good around every corner" title="A taste of the ranch."
      description="A look at the vendors in the currently published 2026 guide. The 2027 vendor list, menus, locations, and dietary offerings are not confirmed.">
      <SearchField label="Search past vendors" value={vendorQuery} onChange={setVendorQuery} placeholder="Search past vendors or food…"/>
      <div className="wf-vendor-grid">
        {vendors.map(vendor => <article key={vendor.name}>
          <h3>{vendor.name}</h3>
          <p>{vendor.food}</p>
          <span>{vendor.location}</span>
        </article>)}
      </div>
    </Section>
  </>;
}
