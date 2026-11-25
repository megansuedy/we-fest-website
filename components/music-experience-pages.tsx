"use client";
import {Signup} from '@/components/email-signup';
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';
import {LineupBrowser} from '@/components/lineup-browser';
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight,ChevronLeft,ChevronRight,Music,Play,Search,X} from "lucide-react";
import musicData from "@/lib/music-data.json";
import info from "@/lib/info-data.json";
import {FestivalButton} from "@/components/site-chrome";
import {Callout,InfoCard,Note,PageNav,SearchField,Section,SourceNote} from "@/components/inner-ui";

export function MusicContent(){return <LineupBrowser/>}
const historyYears = [...musicData.history].reverse();
const lineupPosters: Partial<Record<number, {width: number; height: number}>> = {
  // Festival artwork published with the Lakes Area Radio 2021–2023 lineup announcements.
  2021: {width: 1200, height: 628},
  2022: {width: 960, height: 504},
  2023: {width: 598, height: 355},
  // Festival artwork published by Bob 95 FM with the 2024 lineup.
  2024: {width: 1500, height: 900},
};

function HistoryRecap() {
  const frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !motion.matches) {
        setPlaying(true);
        observer.disconnect();
      }
    }, {threshold: .25});
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="wf-history-video" ref={frame}>
      {playing ? (
        <iframe
          title="WE Fest 2023 40th-anniversary recap"
          src="https://www.youtube-nocookie.com/embed/Gmr3z9L_M6c?autoplay=1&mute=1&playsinline=1&rel=0"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <img src="/assets/inner/history-1.jpeg" alt="" loading="lazy"/>
          <span><Play aria-hidden="true"/> Play the WE Fest 2023 recap</span>
        </button>
      )}
    </div>
  );
}

function HistoryTimeline({year, onYearChange}: {year: number; onYearChange: (year: number) => void}) {
  const viewport = useRef<HTMLDivElement>(null);

  function scrollYears(direction: number) {
    const element = viewport.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth * .85,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  return (
    <div className="wf-history-timeline">
      <button type="button" className="wf-history-timeline-scroll" aria-label="Scroll toward newer years" onClick={() => scrollYears(-1)}>
        <ChevronLeft aria-hidden="true"/>
      </button>
      <div className="wf-history-timeline-viewport" ref={viewport} role="radiogroup" aria-label="Choose a lineup year">
        <div className="wf-history-timeline-track">
          {historyYears.map(lineup => (
            <label className="wf-history-timeline-year" key={lineup.year}>
              <input className="sr-only" type="radio" name="lineup-year" value={lineup.year}
                checked={year === lineup.year} onChange={() => onYearChange(lineup.year)}
                aria-controls="history-lineup"/>
              <span>{lineup.year}</span>
            </label>
          ))}
        </div>
      </div>
      <button type="button" className="wf-history-timeline-scroll" aria-label="Scroll toward older years" onClick={() => scrollYears(1)}>
        <ChevronRight aria-hidden="true"/>
      </button>
    </div>
  );
}

export function HistoryContent() {
  const [year, setYear] = useState(historyYears[0].year);
  const [query, setQuery] = useState('');
  const selected = historyYears.find(lineup => lineup.year === year)!;
  const normalizedQuery = query.toLowerCase();
  const matchingArtists = [...selected.artists.entries()]
    .filter(([, name]) => name.toLowerCase().includes(normalizedQuery));
  const poster = lineupPosters[year];
  const posterPath = `/assets/history/we-fest-${year}-lineup.jpg`;

  return <>
    <Section id="past-lineups" kicker="The songs. The stories. The summers."
      title="A few decades of good company."
      description="Travel through the lineups published in WE Fest's official archive, from the first festival in 1983 through 2024.">
      <HistoryTimeline year={year} onYearChange={setYear}/>
      <div className="wf-history-controls">
        <SearchField label="Search this year's artists" value={query} onChange={setQuery}
          placeholder={`Search the ${year} lineup…`}/>
      </div>
      <div className={poster ? 'wf-history-stage has-poster' : 'wf-history-stage'}>
        {poster && (
          <figure className="wf-history-poster">
            <a href={posterPath} target="_blank" rel="noreferrer">
              <img src={posterPath} {...poster} alt={`Open the ${year} WE Fest lineup poster at full size`} loading="lazy"/>
            </a>
          </figure>
        )}
        <div id="history-lineup" className="wf-history-lineup">
          <h3 className="wf-history-year">{year}<span>WE Fest Lineup</span></h3>
          {matchingArtists.length ? (
            <ul aria-label={`${year} artists`}>
              {matchingArtists.map(([index, name]) => <li key={index}>
                {selected.headliners[index] === name ? <strong>{name}</strong> : name}
              </li>)}
            </ul>
          ) : <p className="wf-empty">No matching artists in {year}.</p>}
        </div>
      </div>
    </Section>
    <Section id="our-story" tone="blue" className="wf-history-story">
      <div className="wf-history-story-intro">
        <HistoryRecap/>
        <div className="wf-history-story-copy">
          <p className="wf-eyebrow">Since 1983</p>
          <h2>Same ranch. A lifetime of memories.</h2>
          <p>From Tammy Wynette, Alabama, and Merle Haggard in 1983 to generations of country favorites, Soo Pass Ranch has been the backdrop for summer after summer of music.</p>
          <p>Bring your own chapter to Country Heaven in &apos;27.</p>
          <FestivalButton href="/tickets-passes">Get your tickets</FestivalButton>
        </div>
      </div>
      <div className="wf-history-gallery">
        {musicData.banners.slice(1).map(banner => <img key={banner.local_image}
          src={banner.local_image} alt={banner.alt} width={1024} height={384} loading="lazy"/>)}
      </div>
    </Section>
    <Signup animateOnScroll={false}/>
  </>;
}

const activityPhotos = {
 'Baggo Tournament': festivalPhoto('experience-lawn-games'),
 'The East Village': festivalPhoto('experience-east-village-card'),
 'Line Dancing Lessons': festivalPhoto('experience-dancing-card'),
 'Daily Themes': festivalPhoto('experience-themes'),
 'Karaoke': festivalPhoto('experience-karaoke'),
 'Scavenger Hunt': festivalPhoto('experience-explore'),
} satisfies Record<string, ReturnType<typeof festivalPhoto>>;
export function ExperienceContent(){const [query,setQuery]=useState(''),[category,setCategory]=useState('All activities'),[vendorQuery,setVendorQuery]=useState('');const activities=info.pages.experience.activities.filter(x=>(x.title+' '+x.description).toLowerCase().includes(query.toLowerCase())&&(category==='All activities'||x.category===category));const vendors=info.pages.experience.vendors.filter(x=>(x.name+' '+x.food).toLowerCase().includes(vendorQuery.toLowerCase()));return <><PageNav items={[["Activities","activities"],["East Village","east-village"],["Daily themes","themes"],["Dancing","dancing"],["Vendors","vendors"]]}/><Section id="activities" kicker="There's a whole ranch to explore" title="More than music." description="Between the sets, discover the places and activities that have made festival weekends so memorable."><Note>Explore past festival favorites below. The official activity guide still features 2026 programming; 2027 activity times, registration, and themes will be announced separately.</Note><div className="wf-filter-bar"><SearchField label="Search activities" value={query} onChange={setQuery} placeholder="Find your kind of fun…"/><label>Activity type<select value={category} onChange={e=>setCategory(e.target.value)}>{['All activities',...new Set(info.pages.experience.activities.map(x=>x.category))].map(x=><option key={x}>{x}</option>)}</select></label></div><div className="wf-activity-grid">{activities.map(a=>{const photo=activityPhotos[a.title as keyof typeof activityPhotos];return <article key={a.title} className="wf-activity-card">{photo&&<FestivalImage photo={photo} loading="lazy"/>}<div><span className="wf-badge">{a.category}</span><h3>{a.title}</h3><p>{a.description}</p><small>{a.title==='The East Village'?'2027 hours to be announced':'Past festival favorite · 2027 details to come'}</small></div></article>})}</div>{!activities.length?<p className="wf-empty">No activities match. Try another search or category.</p>:null}</Section><Section id="east-village" tone="teal"><div className="wf-split"><FestivalImage className="wf-rounded-photo" photo={festivalPhoto('experience-east-village')} loading="lazy"/><div><p className="wf-eyebrow">Meet me in the East Village</p><h2>A little detour. A lot of good times.</h2><p>Outside the concert bowl, near the eastside campground tunnel, the East Village brings together food, drinks, games, and a place to catch up with friends.</p><p className="wf-small-note">Check back for the 2027 opening hours and activity schedule.</p><FestivalButton href="/map-parking">Find it on the map</FestivalButton></div></div></Section><Section id="themes" tone="gold" kicker="Bring a little extra festival spirit" title="Dress for your kind of weekend."><div className="wf-card-grid two"><InfoCard title="Daily outfit themes"><p>Coordinated outfit days have been a WE Fest tradition. The 2027 themes have not been announced yet, so keep an eye on the festival updates before planning your look.</p></InfoCard><InfoCard title="Baggo Tournament"><p>The tournament near the WE Bar is a past fan favorite. 2026 registration is closed; new dates and a 2027 registration link are not available yet.</p></InfoCard></div></Section><Section id="dancing" tone="white"><div className="wf-split"><div><p className="wf-eyebrow">Find your feet</p><h2>Dance a little. Stay awhile.</h2><p>Country dance lessons have brought two-step, line dancing, dips, and tricks to the ranch. Look for the 2027 program when the activities schedule is released.</p><FestivalButton href="/#updates">Get festival updates</FestivalButton></div><FestivalImage className="wf-rounded-photo" photo={festivalPhoto('experience-dancing')} loading="lazy"/></div></Section><Section id="vendors" kicker="Something good around every corner" title="A taste of the ranch." description="A look at the vendors in the currently published 2026 guide. The 2027 vendor list, menus, locations, and dietary offerings are not confirmed."><SearchField label="Search past vendors" value={vendorQuery} onChange={setVendorQuery} placeholder="Search past vendors or food…"/><div className="wf-vendor-grid">{vendors.map(x=><article key={x.name}><h3>{x.name}</h3><p>{x.food}</p><span>2026 guide · {x.location}</span></article>)}</div><SourceNote href="https://wefest.com/good-times-guide/" label="Official Good Times Guide"/></Section></>}
