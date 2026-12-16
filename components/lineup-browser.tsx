"use client";
import {festivalPhoto} from '@/lib/festival-photos';
import {useEffect,useRef,useState,type MouseEvent} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,CalendarDays,Grid2X2,Headphones,Music,Pause,Play,X} from 'lucide-react';
import musicData from '@/lib/music-data.json';
import detailsData from '@/lib/artist-details.json';
import {dailyLineupPoster, festivalDays, lineupDJs, schedule, stages, stageBreakdown, stageLabel} from '@/lib/music-schedule';
import {FestivalButton} from '@/components/site-chrome';
import {Callout,SearchField,Section} from '@/components/inner-ui';

type Artist=(typeof musicData.artists)[number];
type Detail=(typeof detailsData)[number];
type Track=Detail['tracks'][number];
const details=new Map(detailsData.map(d=>[d.slug,d]));
const isHeadliner=(artist:Artist)=>musicData.artists.findIndex(a=>a.slug===artist.slug)<3;
const normalize=(text:string)=>text.toLocaleLowerCase().normalize('NFKD').replace(/\p{Diacritic}/gu,'')
 .replaceAll('+',' plus ').replace(/[^\p{L}\p{N}]+/gu,' ').trim();

type Performance = typeof schedule[number];
type LineupAct = {slug: string; name: string; artist?: Artist; headliner: boolean; searchText: string};
type OpenArtist = (event: MouseEvent<HTMLAnchorElement>, artist: Artist) => void;

const acts: LineupAct[] = [
 ...musicData.artists.map(artist => {
  const detail = details.get(artist.slug)!;
  return {
   slug: artist.slug, name: artist.name, artist, headliner: isHeadliner(artist),
   searchText: normalize([artist.name, detail.bio, detail.tagline, ...detail.songs, ...detail.tracks.map(track => track.title)].join(' ')),
  };
 }),
 ...lineupDJs.map(dj => ({...dj, headliner: false, searchText: normalize(dj.name)})),
];
const actBySlug = new Map(acts.map(act => [act.slug, act]));

function PerformanceDetails({sets}: {sets: Performance[]}) {
 return <ul className="wf-profile-performances">
  {sets.map(set => <li key={set.day.date + set.stage}>
   <time dateTime={set.day.date}>{set.day.label}</time>
   <span>{stageLabel(set.stage)}{set.afterHours ? ' · After-hours' : ''}</span>
  </li>)}
 </ul>;
}

function ArtistPanel({artist,onRelated}:{artist:Artist;onRelated:(artist:Artist)=>void}){
 const detail=details.get(artist.slug)!;
 const audio=useRef<HTMLAudioElement>(null),request=useRef(0);
 const [playing,setPlaying]=useState<string|null>(null),[selected,setSelected]=useState<Track|null>(null),[notice,setNotice]=useState(''),[spotifyLoaded,setSpotifyLoaded]=useState(false);
 useEffect(()=>{const el=audio.current;return()=>{request.current++;el?.pause();el?.removeAttribute('src');el?.load()}},[]);
 async function play(track:Track){
  const el=audio.current;if(!el)return;
  if(playing===track.id){el.pause();return}
  const token=++request.current;setSpotifyLoaded(false);setSelected(track);setNotice('Loading song preview…');
  if(el.dataset.track!==track.id){el.pause();el.dataset.track=track.id;el.src=track.preview;el.load()}
  try{await el.play();if(request.current===token){setPlaying(track.id);setNotice(`Playing a preview of ${track.title}.`)}}
  catch{if(request.current===token){setPlaying(null);setNotice('This preview is unavailable right now. Try the artist’s Spotify player below.')}}
 }
 const loadSpotify=()=>{request.current++;audio.current?.pause();setPlaying(null);setSpotifyLoaded(true);setNotice('Spotify player loaded. Choose a song in the player to listen.')};
 const related=musicData.artists.filter(a=>a.slug!==artist.slug).slice(isHeadliner(artist)?0:3,isHeadliner(artist)?3:6);
 return <>
  <div className="wf-profile-grid">
   <div className="wf-profile-visual"><img src={artist.local_image} alt={artist.name}/><span>2027 {isHeadliner(artist)?'Headliner':'Lineup'}</span></div>
   <div className="wf-profile-copy"><p className="wf-eyebrow">{detail.tagline}</p><h2 id="artist-detail-name">{artist.name}</h2><p className="wf-profile-bio">{detail.bio}</p>
    <section className="wf-profile-set"><h3>Catch the set.</h3><PerformanceDetails sets={schedule.filter(set => set.slug === artist.slug)}/><p>Set times to be announced.</p></section>
    <section className="wf-profile-listen" aria-label={'Listen to '+artist.name}><h3>{detail.tracks.length?'Start with these.':'Get to know the sound.'}</h3>
     {detail.tracks.length?<><p className="wf-listen-note">Tap a song for a music preview.</p><ul className="wf-sample-list">{detail.tracks.map(track=><li key={track.id}><button type="button" onClick={()=>play(track)} aria-pressed={playing===track.id} aria-label={`${playing===track.id?'Pause':'Play'} ${track.title} preview`}><span className="wf-sample-icon">{playing===track.id?<Pause/>:<Play/>}</span><span><b>{track.title}</b><small>{track.artist}</small></span><span className="wf-sample-label">{playing===track.id?'Playing':'Preview'}</span></button></li>)}</ul></>:detail.songs.length?<ul className="wf-signature-songs">{detail.songs.slice(0,4).map(song=><li key={song}><Music aria-hidden="true"/>{song}</li>)}</ul>:null}
     <p className="wf-player-status" role="status">{!playing&&notice.startsWith('Playing a preview')?'Preview paused.':notice}</p>
     <audio ref={audio} controls={!!selected} preload="none" aria-label={selected?`${selected.title} preview`:'Song preview'} onPlaying={()=>setPlaying(audio.current?.dataset.track??null)} onPause={()=>setPlaying(null)} onEnded={()=>{setPlaying(null);setNotice('Preview finished. Choose another song.')}} onError={()=>{if(selected){setPlaying(null);setNotice('Preview unavailable. Try the artist player below.')}}}/>
     {detail.spotify?<div className="wf-spotify-section">{spotifyLoaded?<iframe title={`${artist.name} Spotify player`} src={detail.spotify} width="100%" height="352" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="eager"/>:<button className="wf-player-load" type="button" onClick={loadSpotify}><Headphones/>Load {artist.name} on Spotify<ArrowRight/></button>}<p className="wf-listen-note">Listen here. Playback options depend on Spotify and your browser.</p></div>:detail.video?<div className="wf-spotify-section"><iframe title={`${artist.name} video`} src={detail.video} width="100%" height="280" allow="encrypted-media; fullscreen; picture-in-picture" loading="lazy"/></div>:<p className="wf-listen-note">An official in-page player is not available for this artist yet.</p>}
    </section>
    <div className="wf-profile-next"><FestivalButton href="/tickets-passes">Compare ticket options</FestivalButton><a className="wf-text-link" href="/camping">Make it a camping weekend<ArrowRight/></a></div>
    <div className="wf-profile-sources">{detail.website?<a href={detail.website} target="_blank" rel="noreferrer">Artist website<ArrowUpRight/></a>:null}<a href={artist.official_url} target="_blank" rel="noreferrer">Official artist information<ArrowUpRight/></a></div>
   </div>
  </div>
  <section className="wf-profile-related"><p className="wf-eyebrow">Keep discovering</p><h3>More of the 2027 lineup.</h3><div>{related.map(a=><button type="button" key={a.slug} onClick={()=>onRelated(a)} aria-label={`Meet ${a.name}`}><img src={a.local_image} alt="" loading="lazy"/><span><b>{a.name}</b><small>Meet the artist<ArrowRight/></small></span></button>)}</div></section>
 </>;
}

function LineupCard({act, sets, index, onArtistClick}: {
 act: LineupAct; sets: Performance[]; index: number; onArtistClick: OpenArtist;
}) {
 const {artist} = act;
 const detail = details.get(act.slug);
 const song = detail?.tracks[0]?.title ?? detail?.songs[0];
 const hasAudio = Boolean(detail && (detail.tracks.length || detail.spotify || detail.video));

 const body = <>
  <div className="wf-lineup-photo">
   {artist ? <img src={artist.local_image} alt={act.name} loading={index < 4 ? 'eager' : 'lazy'}/>
    : <Music className="wf-lineup-dj-icon" aria-hidden="true"/>}
   {act.headliner && <span className="wf-lineup-badge">Headliner</span>}
   {hasAudio && <span className="wf-lineup-play" aria-hidden="true"><Headphones/></span>}
  </div>
  <div className="wf-lineup-copy">
   {sets.map(set => <small key={set.day.date + set.stage}>
    <time dateTime={set.day.date}>{set.day.shortLabel}</time> · {stageLabel(set.stage)}{set.afterHours ? ' · After-hours' : ''}
   </small>)}
   <h3>{act.name}</h3>
   {artist && <><p>{song ? `Start with “${song}”` : detail?.tagline}</p>
    <span>{hasAudio ? 'Listen & meet the artist' : 'Meet the artist'}<ArrowRight aria-hidden="true"/></span></>}
  </div>
 </>;

 return artist
  ? <a className={`wf-lineup-card${act.headliner ? ' is-headliner' : ''}`} href={'/music?artist=' + artist.slug}
    onClick={event => onArtistClick(event, artist)} id={artist.slug}
    aria-label={`Meet ${artist.name}${hasAudio ? ' and listen' : ''}`}>{body}</a>
  : <article className="wf-lineup-card" id={act.slug}>{body}</article>;
}

function LineupAgenda({sets, onArtistClick}: {sets: Performance[]; onArtistClick: OpenArtist}) {
 return <div className="wf-lineup-agenda">
  {festivalDays.map(day => {
   const dailySets = sets.filter(set => set.day.date === day.date);
   if (!dailySets.length) return null;

   return <section className="wf-agenda-day" key={day.date} aria-labelledby={'agenda-' + day.date}>
    <h3 id={'agenda-' + day.date}><time dateTime={day.date}>{day.label}</time>{day.kickoff && ' · Kickoff'}</h3>
    <div className="wf-agenda-stage-grid">
     {day.lineups.map(({stage}) => {
      const stageSets = dailySets.filter(set => set.stage === stage);
      if (!stageSets.length) return null;

      return <div className="wf-agenda-stage" key={stageLabel(stage)}>
       <h4>{stageLabel(stage)}</h4>
       <ul>
        {stageSets.map(set => {
         const act = actBySlug.get(set.slug)!;
         const {artist} = act;
         return <li key={set.slug}>
          {artist ? <a className="wf-agenda-act" href={'/music?artist=' + artist.slug} onClick={event => onArtistClick(event, artist)}>
           <img className="wf-agenda-portrait" src={artist.local_image} alt="" width={44} height={44} loading="lazy" decoding="async"/>
           <span>{act.name}</span><ArrowRight aria-hidden="true"/>
          </a> : <div className="wf-agenda-act">
           <span className="wf-agenda-portrait wf-agenda-portrait-placeholder" aria-hidden="true"><Headphones/></span>
           <span>{act.name}{set.afterHours && <small>After-hours</small>}</span>
          </div>}
         </li>;
        })}
       </ul>
      </div>;
     })}
    </div>
   </section>;
  })}
 </div>;
}

export function LineupBrowser(){
 const dialog=useRef<HTMLDialogElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const [active,setActive]=useState<Artist|null>(null);
 const [query,setQuery]=useState(''),[sort,setSort]=useState('lineup'),[filter,setFilter]=useState('all');
 const [day,setDay]=useState(''),[stage,setStage]=useState('');
 const [view,setView]=useState<'grid'|'agenda'>('grid');

 useEffect(()=>{
  const sync=()=>{
   const params=new URLSearchParams(location.search);
   setActive(musicData.artists.find(artist=>artist.slug===params.get('artist'))??null);
   setView(params.get('view') === 'agenda' ? 'agenda' : 'grid');
  };
  sync();
  addEventListener('popstate',sync);
  return()=>removeEventListener('popstate',sync);
 },[]);
 useEffect(()=>{if(!active){dialog.current?.close();return}if(!dialog.current?.open)dialog.current?.showModal();dialog.current?.scrollTo({top:0,behavior:'instant'});closeButton.current?.focus({preventScroll:true});const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[active]);

 function openArtist(artist:Artist,replace=false){setActive(artist);const url=new URL(location.href);url.searchParams.set('artist',artist.slug);if(replace)history.replaceState(history.state,'',url);else history.pushState({wfArtist:true},'',url)}
 function closeArtist(){setActive(null);if(history.state?.wfArtist)history.back();else{const url=new URL(location.href);url.searchParams.delete('artist');history.replaceState(history.state,'',url)}}
 const artistClick: OpenArtist = (event,artist)=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();openArtist(artist)};

 function changeView(next: 'grid' | 'agenda') {
  setView(next);
  const url = new URL(location.href);
  if (next === 'grid') url.searchParams.delete('view');
  else url.searchParams.set('view', next);
  history.replaceState(history.state, '', url);
 }

 function clearFilters() {
  setQuery('');
  setFilter('all');
  setDay('');
  setStage('');
 }

 const words = normalize(query).split(' ').filter(Boolean);
 const matchingSlugs = new Set(acts.filter(act =>
  (filter !== 'headliners' || act.headliner) &&
  words.every(word => act.searchText.split(' ').some(token => token.startsWith(word))),
 ).map(act => act.slug));
 const sets = schedule.filter(set => matchingSlugs.has(set.slug) &&
  (!day || set.day.date === day) && (!stage || (set.stage ?? 'pending') === stage));
 const visibleSlugs = new Set(sets.map(set => set.slug));
 const visibleActs = acts.filter(act => visibleSlugs.has(act.slug))
  .sort((a,b)=>sort==='az'?a.name.localeCompare(b.name):sort==='za'?b.name.localeCompare(a.name):0);
 const hasFilters = Boolean(query || day || stage || filter !== 'all');

 return <>
  <Section id="artists" className="wf-lineup-browser" kicker="Follow your ears" title="Meet the 2027 artists." description="Explore the lineup or browse the agenda by festival day and stage. Select an artist to hear their music.">
   <div className="wf-filter-bar">
    <SearchField label="Search artist or song" value={query} onChange={setQuery} placeholder="Try an artist, song, or sound…"/>
    {view==='grid' && <label>Sort artists<select value={sort} onChange={event=>setSort(event.target.value)}>
     <option value="lineup">Lineup order</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option>
    </select></label>}
    <label>Festival day<select value={day} onChange={event=>setDay(event.target.value)}>
     <option value="">All days</option>
     {festivalDays.map(festivalDay=><option key={festivalDay.date} value={festivalDay.date}>{festivalDay.label}</option>)}
    </select></label>
    <label>Stage<select value={stage} onChange={event=>setStage(event.target.value)}>
     <option value="">All stages</option>
     {stages.map(name=><option key={name} value={name}>{name}</option>)}
     {schedule.some(set=>!set.stage) && <option value="pending">Stage to be announced</option>}
    </select></label>
   </div>
   <div className="wf-lineup-filter-row">
    <div className="wf-chips" role="group" aria-label="Filter artists">
     <button type="button" onClick={()=>setFilter('all')} aria-pressed={filter==='all'}>All artists</button>
     <button type="button" onClick={()=>setFilter('headliners')} aria-pressed={filter==='headliners'}>Headliners</button>
    </div>
    <div className="wf-chips wf-lineup-view" role="group" aria-label="Lineup view">
     <button type="button" onClick={()=>changeView('grid')} aria-pressed={view==='grid'}><Grid2X2 aria-hidden="true"/>Artist grid</button>
     <button type="button" onClick={()=>changeView('agenda')} aria-pressed={view==='agenda'}><CalendarDays aria-hidden="true"/>Agenda view</button>
    </div>
    <p className="wf-results" role="status">{visibleActs.length} {visibleActs.length===1?'artist':'artists'}{view==='agenda' && ` · ${sets.length} ${sets.length===1?'appearance':'appearances'}`}</p>
    {hasFilters && <button className="wf-lineup-reset" type="button" onClick={clearFilters}>Clear filters<X aria-hidden="true"/></button>}
   </div>
   <p id="schedule-note" className="wf-small-note">Set times and some stages are still to be announced. <a href={dailyLineupPoster}>Official daily lineup</a> · <a href={stageBreakdown}>Stage breakdown</a></p>
   {sets.length ? view==='agenda' ? <LineupAgenda sets={sets} onArtistClick={artistClick}/>
    : <div className="wf-lineup-grid">{visibleActs.map((act,index)=><LineupCard key={act.slug} act={act}
      sets={sets.filter(set=>set.slug===act.slug)} index={index} onArtistClick={artistClick}/>)}</div>
    : <div className="wf-empty"><p>No artists match these filters.</p><button type="button" onClick={clearFilters}>Show the full lineup</button></div>}
  </Section>
  <dialog ref={dialog} className="wf-lineup-dialog" aria-labelledby="artist-detail-name" onCancel={event=>{event.preventDefault();closeArtist()}} onClick={event=>{if(event.target===event.currentTarget)closeArtist()}}><div className="wf-lineup-dialog-bar"><button ref={closeButton} type="button" onClick={closeArtist} aria-label="Close artist and return to lineup"><ArrowLeft/>Back to lineup</button><button type="button" onClick={closeArtist} aria-label="Close artist details"><X/></button></div>{active?<ArtistPanel key={active.slug} artist={active} onRelated={a=>openArtist(a,true)}/>:null}</dialog>
  <Section id="music-tickets"><Callout title="Don't make it a one-song trip." text="More artists to discover. More nights with your people. Make it a whole country-heaven weekend." href="/tickets-passes" label="Compare ticket options" photo={festivalPhoto("music-ticket-callout")}/></Section>
 </>;
}
