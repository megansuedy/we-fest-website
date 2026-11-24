"use client";
import {festivalPhoto} from '@/lib/festival-photos';
import {useEffect,useRef,useState,type MouseEvent} from 'react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Headphones,Music,Pause,Play,X} from 'lucide-react';
import musicData from '@/lib/music-data.json';
import detailsData from '@/lib/artist-details.json';
import {FestivalButton} from '@/components/site-chrome';
import {Callout,PageNav,SearchField,Section,SourceNote} from '@/components/inner-ui';

type Artist=(typeof musicData.artists)[number];
type Detail=(typeof detailsData)[number];
type Track=Detail['tracks'][number];
const details=new Map(detailsData.map(d=>[d.slug,d]));
const isHeadliner=(artist:Artist)=>musicData.artists.findIndex(a=>a.slug===artist.slug)<3;
const normalize=(text:string)=>text.toLocaleLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu,' ').trim();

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
   <div className="wf-profile-visual"><img src={artist.local_image} alt={artist.name}/><span className={isHeadliner(artist)?'is-headliner':''}>2027 {isHeadliner(artist)?'Headliner':'Lineup'}</span></div>
   <div className="wf-profile-copy"><p className="wf-eyebrow">{detail.tagline}</p><h2 id="artist-detail-name">{artist.name}</h2><p className="wf-profile-bio">{detail.bio}</p>
    <section className="wf-profile-set"><h3>Catch the set.</h3><p>Performance day, stage, and time are still to be announced.</p></section>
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

export function LineupBrowser(){
 const dialog=useRef<HTMLDialogElement>(null),closeButton=useRef<HTMLButtonElement>(null);
 const [active,setActive]=useState<Artist|null>(null),[query,setQuery]=useState(''),[sort,setSort]=useState('lineup'),[filter,setFilter]=useState('all');
 useEffect(()=>{const sync=()=>{const slug=new URLSearchParams(location.search).get('artist');setActive(musicData.artists.find(a=>a.slug===slug)??null)};sync();addEventListener('popstate',sync);return()=>removeEventListener('popstate',sync)},[]);
 useEffect(()=>{if(!active){dialog.current?.close();return}if(!dialog.current?.open)dialog.current?.showModal();dialog.current?.scrollTo({top:0,behavior:'instant'});closeButton.current?.focus({preventScroll:true});const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[active]);
 function openArtist(artist:Artist,replace=false){setActive(artist);const url=new URL(location.href);url.searchParams.set('artist',artist.slug);if(replace)history.replaceState(history.state,'',url);else history.pushState({wfArtist:true},'',url)}
 function closeArtist(){setActive(null);if(history.state?.wfArtist)history.back();else{const url=new URL(location.href);url.searchParams.delete('artist');history.replaceState(history.state,'',url)}}
 const words=normalize(query).split(' ').filter(Boolean);
 const artists=musicData.artists.filter(a=>{const d=details.get(a.slug)!;const text=normalize([a.name,d.bio,d.tagline,...d.songs,...d.tracks.map(t=>t.title)].join(' '));return words.every(word=>text.split(' ').some(token=>token.startsWith(word)))&&(filter!=='headliners'||isHeadliner(a))}).sort((a,b)=>sort==='az'?a.name.localeCompare(b.name):sort==='za'?b.name.localeCompare(a.name):0);
 const artistClick=(event:MouseEvent<HTMLAnchorElement>,artist:Artist)=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();openArtist(artist)};
 return <>
  <PageNav items={[["The lineup","artists"],["Your weekend","music-tickets"]]}/>
  <Section id="artists" className="wf-lineup-browser" kicker="Follow your ears" title="Meet the 2027 artists." description="Start with a song. Find your next favorite. Tap an artist to explore their story and listen right here.">
   <div className="wf-filter-bar"><SearchField label="Search artist or song" value={query} onChange={setQuery} placeholder="Try an artist, song, or sound…"/><label>Sort artists<select value={sort} onChange={e=>setSort(e.target.value)}><option value="lineup">Lineup order</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label><label>Festival day<select disabled aria-describedby="schedule-note"><option>To be announced</option></select></label><label>Stage<select disabled aria-describedby="schedule-note"><option>To be announced</option></select></label></div>
   <div className="wf-lineup-filter-row"><div className="wf-chips" aria-label="Filter artists">{[['all','All artists'],['headliners','Headliners']].map(([id,label])=><button type="button" key={id} onClick={()=>setFilter(id)} aria-pressed={filter===id}>{label}</button>)}</div><p className="wf-results" role="status">{artists.length} {artists.length===1?'artist':'artists'}{query?' found':' · more to be announced'}</p>{query||filter!=='all'?<button className="wf-lineup-reset" type="button" onClick={()=>{setQuery('');setFilter('all')}}>Clear filters<X/></button>:null}</div>
   <p id="schedule-note" className="wf-small-note">2027 performance days, stages, and set times have not been announced.</p>
   <div className="wf-lineup-grid">{artists.map((a,i)=>{const d=details.get(a.slug)!,song=d.tracks[0]?.title??d.songs[0];return <a className={`wf-lineup-card ${isHeadliner(a)?'is-headliner':''}`} href={'/music?artist='+a.slug} onClick={event=>artistClick(event,a)} id={a.slug} key={a.slug} aria-label={`Meet ${a.name}${d.tracks.length||d.spotify||d.video?' and listen':''}`}><div className="wf-lineup-photo"><img src={a.local_image} alt={a.name} loading={i<4?'eager':'lazy'}/>{isHeadliner(a)?<span className="wf-lineup-badge">Headliner</span>:null}<span className="wf-lineup-play" aria-hidden="true"><Headphones/></span></div><div className="wf-lineup-copy"><small>2027 · Set time to come</small><h3>{a.name}</h3><p>{song?`Start with “${song}”`:d.tagline}</p><span>{d.tracks.length||d.spotify||d.video?'Listen & meet the artist':'Meet the artist'}<ArrowRight/></span></div></a>})}</div>
   {!artists.length?<div className="wf-empty"><p>No artists or songs match “{query}”.</p><button type="button" onClick={()=>{setQuery('');setFilter('all')}}>Show the full lineup</button></div>:null}
   <SourceNote href="https://wefest.com/2027-artists/" label="Official 2027 lineup"/>
  </Section>
  <dialog ref={dialog} className="wf-lineup-dialog" aria-labelledby="artist-detail-name" onCancel={event=>{event.preventDefault();closeArtist()}} onClick={event=>{if(event.target===event.currentTarget)closeArtist()}}><div className="wf-lineup-dialog-bar"><button ref={closeButton} type="button" onClick={closeArtist} aria-label="Close artist and return to lineup"><ArrowLeft/>Back to lineup</button><button type="button" onClick={closeArtist} aria-label="Close artist details"><X/></button></div>{active?<ArtistPanel key={active.slug} artist={active} onRelated={a=>openArtist(a,true)}/>:null}</dialog>
  <Section id="music-tickets" tone="blue"><Callout title="Don't make it a one-song trip." text="More artists to discover. More nights with your people. Make it a whole country-heaven weekend." href="/tickets-passes" label="Compare ticket options" photo={festivalPhoto("music-ticket-callout")}/></Section>
 </>;
}
