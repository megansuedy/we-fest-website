"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import artists from "@/app/artist-previews.json";

export function ArtistPreviews(){
  const audio=useRef<HTMLAudioElement>(null),enabledRef=useRef(false),sequence=useRef(0),hovered=useRef<number|null>(null);
  const [enabled,setEnabled]=useState(false),[active,setActive]=useState<number|null>(null),[notice,setNotice]=useState('Hover an artist to hear a song preview.');
  function stop(){sequence.current++;audio.current?.pause();if(audio.current)audio.current.currentTime=0;setActive(null)}
  function play(index:number){
    hovered.current=index;
    if(!enabledRef.current){setNotice('Turn on music, then hover an artist.');return}
    const el=audio.current;if(!el)return;
    const ticket=++sequence.current;
    el.pause();if(el.src!==artists[index].preview)el.src=artists[index].preview;el.currentTime=0;el.volume=.45;
    el.play().then(()=>{if(ticket===sequence.current){setActive(index);setNotice(`Playing ${artists[index].song} — ${artists[index].name}`)}}).catch(()=>{if(ticket===sequence.current){setActive(null);setNotice('Use the Spotify link to listen to this artist.')}});
  }
  function toggle(){
    if(enabledRef.current){enabledRef.current=false;setEnabled(false);stop();setNotice('Artist previews are off.');return}
    enabledRef.current=true;setEnabled(true);setNotice('Music is on. Hover an artist to preview.');
    const el=audio.current;if(!el)return;
    if(hovered.current!==null){play(hovered.current);return}
    const ticket=++sequence.current;el.src=artists[0].preview;el.volume=0;
    el.play().then(()=>{if(ticket===sequence.current){el.pause();el.currentTime=0;el.volume=.45}}).catch(()=>{});
  }
  useEffect(()=>{const visibility=()=>{if(document.hidden){sequence.current++;audio.current?.pause();setActive(null)}};document.addEventListener('visibilitychange',visibility);const el=audio.current;return()=>{document.removeEventListener('visibilitychange',visibility);el?.pause()}},[]);
  return <><div className="artist-audio-bar"><p className="artist-audio-hint">Hover to hear the headliners</p><Button className="music-toggle" variant="ghost" onClick={toggle} aria-pressed={enabled}>{enabled?<Volume2 />:<VolumeX />}{enabled?'Music on':'Enable music'}</Button><span className="sr-only" role="status">{notice}</span></div><div className="artist-photos">{artists.map((artist,i)=><div key={artist.name} className="artist-item"><a href={artist.href} className={`artist-photo artist-${artist.style} ${active===i?'is-playing':''}`} aria-label={`${artist.name} — artist page`} onPointerEnter={e=>{if(e.pointerType==='mouse')play(i)}} onPointerLeave={()=>{hovered.current=null;stop()}} onFocus={()=>play(i)} onBlur={()=>{hovered.current=null;stop()}} onClick={stop}><img src={'/assets/'+artist.photo} alt={artist.name} /><span className="artist-open"><ArrowUpRight /></span><span className="artist-now-playing" aria-hidden="true"><i /><i /><i /><i /><i /></span></a><div className="artist-track"><button onClick={()=>{if(active===i){stop();return}if(!enabledRef.current){enabledRef.current=true;setEnabled(true)}play(i)}} aria-label={`${active===i?'Stop':'Play'} ${artist.song} preview`}>{active===i?<Pause />:<Play />}<span>{artist.song}</span></button><a href={artist.musicUrl} target="_blank" rel="noreferrer" aria-label={`Listen to ${artist.name} on Spotify`}>Spotify <ArrowUpRight /></a></div></div>)}</div><audio ref={audio} preload="none" onEnded={()=>setActive(null)} /></>;
}

const partySets=[
  [{file:'86-1174.webp',position:'50% 8%',alt:'WE Fest fans smiling in the concert seats'},{file:'87-1212.webp',position:'50% 20%',alt:'Friends making memories at WE Fest'},{file:'87-1215.webp',position:'50% 55%',alt:'Festival fans celebrating together'},{file:'87-1217.webp',position:'50% 0%',alt:'Friends enjoying the WE Fest VIP experience'}],
  [{file:'86-1175.webp',position:'50% 0%',alt:'Friends together at WE Fest'},{file:'87-1214.webp',position:'50% 8%',alt:'Summer fun at the campground'},{file:'87-1218.webp',position:'50% 25%',alt:'Country music fans together at the Ranch'},{file:'87-1219.webp',position:'50% 0%',alt:'A night of good times at WE Fest'}],
];
export function PartyPhotos(){
  const [index,setIndex]=useState(0),[visible,setVisible]=useState(false),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(false);const ref=useRef<HTMLDivElement>(null);
  useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(media.matches);change();media.addEventListener('change',change);const observer=new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting??false),{threshold:.1});if(ref.current)observer.observe(ref.current);return()=>{observer.disconnect();media.removeEventListener('change',change)}},[]);
  useEffect(()=>{if(!visible||paused||reduced)return;const id=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%4)},2000);return()=>clearInterval(id)},[visible,paused,reduced]);
  return <div ref={ref} className="party-photos" aria-label="WE Fest photo slideshow">{partySets.map((photos,row)=><div key={row} className="party-photo-cell">{photos.map((photo,i)=><img key={photo.file} src={'/assets/'+photo.file} style={{objectPosition:photo.position}} alt={index===i?photo.alt:''} aria-hidden={index!==i} className={index===i?'active':''} loading="lazy" />)}</div>)}<Button className="photo-pause" variant="ghost" onClick={()=>setPaused(p=>!p)} aria-label={paused?'Play photo slideshow':'Pause photo slideshow'} aria-pressed={paused}>{paused?<Play />:<Pause />}</Button></div>
}

export function WordHighlight({text,start=0,total}:{text:string;start?:number;total?:number}){
  const words=text.split(/\s+/);
  return <>{words.map((word,i)=><span key={`${i}-${word}`}><span className="read-word" style={{'--word-index':start+i,'--word-count':total??words.length} as CSSProperties}>{word}</span>{i<words.length-1?' ':null}</span>)}</>;
}

export function ReadingIntro(){
  const ref=useRef<HTMLParagraphElement>(null);
  useEffect(()=>{let frame=0;const measure=()=>{frame=0;if(!ref.current)return;const box=ref.current.getBoundingClientRect();const progress=Math.max(0,Math.min(1,(innerHeight*.86-box.top)/(innerHeight*.52+box.height*.25)));ref.current.style.setProperty('--reading-progress',String(progress))};const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};measure();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule)}},[]);
  return <section className="intro paper"><p ref={ref} className="reading-intro"><WordHighlight text="WE Fest brings country music’s biggest stars, legendary camping and unforgettable summer memories together at Soo Pass Ranch in Detroit Lakes, Minnesota." /></p></section>;
}

export function SocialFeed({socialLinks}:{socialLinks:React.ReactNode}){
  return <section className="social-feed paper" id="social-feed"><div className="feed-heading"><p className="eyebrow">The good times keep going</p><h2>See you in the feed.</h2><a href="https://www.instagram.com/wefestmn/" target="_blank" rel="noreferrer">@wefestmn <ArrowUpRight /></a></div><div className="feed-socials">{socialLinks}</div><div className="live-social-panel instagram-full"><iframe title="WE Fest’s live Instagram feed" src="https://www.instagram.com/wefestmn/embed/" loading="lazy" allow="encrypted-media" /></div><p className="feed-provider-note"><a href="https://www.instagram.com/wefestmn/" target="_blank" rel="noreferrer">See more on Instagram <ArrowUpRight /></a></p></section>;
}

export function StickyFestivalBar(){
  const slot=useRef<HTMLDivElement>(null),bar=useRef<HTMLDivElement>(null);const [floating,setFloating]=useState(false);
  useEffect(()=>{let frame=0;const measure=()=>{frame=0;if(!slot.current||!bar.current)return;const signup=document.querySelector('#updates');const afterSignup=(signup?.getBoundingClientRect().top??Infinity)<innerHeight*.65;setFloating(afterSignup&&slot.current.getBoundingClientRect().bottom>innerHeight)};const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};measure();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule)}},[]);
  return <div ref={slot} className="festival-bar-slot"><aside ref={bar} className={`sticky-festival-bar ${floating?'is-floating':''}`} aria-label="Get ready for WE Fest"><div className="festival-bar-art" aria-hidden="true"><img src="/assets/69-755.webp" alt="" /></div><div className="festival-bar-content"><div className="country-title"><img src="/assets/69-760.webp" alt="Country Heaven in ’27" /></div><div><Button asChild className="cta"><a href="/music">View lineup <ArrowUpRight /></a></Button><Button asChild className="cta"><a href="/tickets-passes">Buy tickets <ArrowUpRight /></a></Button></div></div></aside></div>;
}
