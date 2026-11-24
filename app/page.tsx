"use client";
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, CarFront, ChevronDown, ListChecks, Menu, Play, RotateCcw, Tent, Ticket, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FestivalVideo } from "@/components/festival-video";
import {SiteHeader,SiteFooter,InnerFestivalBanner,FestivalSocials as Socials} from "@/components/site-chrome";
import {FestivalGallery} from '@/components/festival-gallery';
import {Signup} from "@/components/email-signup";
import { ArtistPreviews, PartyPhotos, ReadingIntro, SocialFeed, StickyFestivalBar, WordHighlight } from "@/components/festival-interactions";

const A = "/assets/";
const links = { tickets:"/tickets-passes", camping:"/camping", parking:"/map-parking", guide:"/festival-info", lineup:"/music" };
const stories = [
  { label:"Country heaven", title:"Country Heaven in Minnesota", background:festivalPhoto("home-story-ranch-wide").src, portrait:festivalPhoto("home-story-ranch-people") },
  { label:"Make camp", title:"Camping, Where the real fun is.", background:festivalPhoto("home-story-camp-wide").src, portrait:festivalPhoto("home-story-camp-people") },
  { label:"Live music", title:"Big names. Rising stars.", background:festivalPhoto("home-story-stage-wide").src, portrait:festivalPhoto("home-story-stage-artist") },
  { label:"The VIP life", title:"Live it up in VIP.", background:festivalPhoto("home-story-vip-wide").src, portrait:festivalPhoto("home-story-vip-people") },
];
const cards = [
  {title:"Tickets",detail:"Your summer starts here",photo:festivalPhoto("home-card-tickets").src,href:links.tickets,Icon:Ticket,kind:"ticket"},
  {title:"Camping",detail:"Make yourself at home",photo:festivalPhoto("home-card-camping").src,href:links.camping,Icon:Tent,kind:"camp"},
  {title:"Parking passes",detail:"Roll in. Rock out.",photo:festivalPhoto("home-card-parking").src,href:links.parking,Icon:CarFront,kind:"parking"},
  {title:"Festival checklist",detail:"Get ready for the good times",photo:festivalPhoto("home-card-checklist").src,href:links.guide,Icon:ListChecks,kind:"checklist"},
];
function CTA({href,children}:{href:string;children:React.ReactNode}) {
  return <Button asChild className="cta"><a href={href}>{children}<ArrowRight aria-hidden="true" /></a></Button>;
}
function CountryTitle(){return <div className="country-title"><img src={A+"69-760.webp"} alt="Country Heaven in ’27" /></div>}
const socials=[
  {name:"Facebook",icon:"facebook",href:"https://www.facebook.com/wefestmn/"},
  {name:"Instagram",icon:"instagram",href:"https://www.instagram.com/wefestmn/"},
  {name:"X",icon:"x",href:"https://x.com/wefestmn"},
  {name:"YouTube",icon:"youtube",href:"https://www.youtube.com/channel/UC4l4mIQVZ75zJxrkhTXWv2g"},
  {name:"Spotify",icon:"spotify",href:"https://open.spotify.com/user/31ewhqpexz2guqzbzgqy7gt4jyrq"},
];
const chapters=["Festival film",...stories.map(s=>s.label)];
function Experience(){
  const [active,setActive]=useState(0),[progress,setProgress]=useState(0),[inStory,setInStory]=useState(false),[reduced,setReduced]=useState(false);
  const ref=useRef<HTMLElement>(null);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setReduced(media.matches);change();media.addEventListener('change',change);return()=>media.removeEventListener('change',change);
  },[]);
  useEffect(()=>{
    let frame=0,currentIndex=-1,readingBaseline=0,readingGateUntil=0;
    const measure=()=>{
      frame=0;const el=ref.current;if(!el||reduced){setInStory(false);return}
      const r=el.getBoundingClientRect(),header=innerWidth<=640?76:88,travel=el.offsetHeight-(innerHeight-header),p=Math.max(0,Math.min(1,(header-r.top)/travel));
      const index=Math.min(chapters.length-1,Math.floor(p*chapters.length)),local=Math.max(0,Math.min(1,p*chapters.length-index)),now=performance.now();
      if(index!==currentIndex){currentIndex=index;readingBaseline=local;readingGateUntil=now+1400}
      const coordinate=local;
      let reading=0;
      if(now<readingGateUntil){readingBaseline=coordinate}else{reading=Math.max(0,Math.min(1,(coordinate-readingBaseline)/Math.max(.08,1-readingBaseline)))}
      el.style.setProperty('--chapter-word-progress',String(reading));el.style.setProperty('--experience-progress',String(p));
      setActive(index);setProgress(Math.round(p*100));setInStory(r.top<=header+1&&r.bottom>innerHeight-2);if(r.top<innerHeight*.9)el.classList.add('is-entered');
    };
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(measure)};measure();addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
    return()=>{cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule)};
  },[reduced]);
  function jump(i:number){if(!ref.current)return;const header=innerWidth<=640?76:88,top=ref.current.getBoundingClientRect().top+scrollY,travel=ref.current.offsetHeight-(innerHeight-header);scrollTo({top:top-header+travel*((i+.12)/chapters.length),behavior:reduced?'instant':'smooth'})}
  return <section ref={ref} id="experience" className={`experience ${reduced?'reduced-story':''}`} aria-label="Discover the WE Fest experience"><div className={`story-progress ${inStory?'show':''}`} role="progressbar" aria-label="Experience scroll progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><span style={{transform:`scaleX(${progress/100})`}} /></div><div className="story-stage"><article className={`story-slide story-video ${active===0?'active':'past'}`} aria-hidden={!reduced&&active!==0} inert={!reduced&&active!==0}><div className="story-bg-card"><FestivalVideo active={reduced||active===0} /></div></article>{stories.map((s,i)=><article className={`story-slide photo-story photo-story-${i+1} ${active===i+1?'active':i+1<active?'past':'upcoming'}`} key={s.label} style={{"--chapter-index":i} as CSSProperties} aria-hidden={!reduced&&active!==i+1}><div className="story-bg-card"><img className="story-background" src={s.background} alt="" loading="lazy" /><div className="story-wash" /></div><FestivalImage className="story-portrait" photo={s.portrait} loading="lazy" /><div className="story-copy"><h2>{[s.title].map((line,lineIndex,lines)=><span className="story-reading-line" key={line}><WordHighlight text={line} start={lines.slice(0,lineIndex).join(" ").split(/\s+/).filter(Boolean).length} total={lines.join(" ").split(/\s+/).length} /></span>)}</h2></div></article>)}<div className="story-topline"><CountryTitle /><span>THIS IS WE FEST</span></div><div className="story-bottomline"><span>SCROLL TO EXPLORE <ChevronDown /></span><div className="story-dots" aria-label="Experience chapters">{chapters.map((label,i)=><button key={label} onClick={()=>jump(i)} aria-label={`Chapter ${i+1}: ${label}`} aria-current={active===i?'step':undefined}><span /></button>)}</div><span className="chapter-count">0{active+1} <i>/ 0{chapters.length}</i></span></div></div></section>
}
const headliners = [
  {lines: ['Tim', 'McGraw']},
  {prefix: 'The', lines: ['Red Clay', 'Strays']},
  {lines: ['Riley', 'Green']},
  {lines: ['Sam', 'Barber']},
  {lines: ['Russell', 'Dickerson']},
  {lines: ['Dustin', 'Lynch']},
];

const lineupRows = [
  ['Midland', 'Ole 60', 'Waylon Wyatt'],
  ['Braxton Keith', 'George Birge', 'Neal McCoy'],
  ['Tracy Byrd', 'Kassi Ashton', 'Tyce Delk', 'Sela Campbell'],
  ['Colton Bowlin', 'Just Jayne', 'Landon Wilks', 'Rob Langdon', 'Chris Tungseth'],
  ['The Mighty Pines', 'Slamabama', 'Van & the Free Candies', 'The Woodland Spring'],
  ['Jamie Hansen', '49th Parallel', 'Brady Robertson', 'Elijah O’Sullivan'],
];

// The original lineup artwork remains available at /assets/69-771.webp.
function HomeLineup() {
  return (
    <div className="lineup-art">
      <ul className="lineup-headliners" role="list" aria-label="Headliners">
        {headliners.map(({prefix, lines}) => (
          <li key={lines.join(' ')}>
            {prefix && <span className="lineup-name-prefix">{prefix}</span>}{' '}
            <span>{lines[0]}</span>{' '}
            <span>{lines[1]}</span>
          </li>
        ))}
      </ul>
      {lineupRows.map((artists, index) => (
        <ul key={artists[0]} className="lineup-row" role="list" aria-label={index === 0 ? 'More artists' : undefined}
          style={{'--row-delay': `${1.56 + index * .38}s`} as CSSProperties}>
          {artists.map((artist, position) => (
            <li key={artist}>
              {position > 0 && <span className="lineup-separator" aria-hidden="true">•</span>}
              {artist}
            </li>
          ))}
        </ul>
      ))}
      <p className="lineup-more">+ More to be announced!</p>
    </div>
  );
}

export default function Home(){
  const [heroKey,setHeroKey]=useState(0);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('[data-reveal]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
  return <><SiteHeader /><main id="main">
      <section className="hero" id="lineup" aria-label="WE Fest 2027 lineup" key={heroKey}><div className="hero-grain" aria-hidden="true" /><div className="cloud-window" aria-hidden="true"><img src={A+'69-747.webp'} alt="" /></div><div className="hero-inner"><h1><CountryTitle /></h1><ArtistPreviews /><HomeLineup /><div className="hero-ticket"><CTA href={links.tickets}>Buy tickets</CTA></div></div><div className="landscape" aria-hidden="true"><img src={A+'69-755.webp'} alt="" /></div><Button variant="ghost" className="replay" onClick={()=>setHeroKey(k=>k+1)} aria-label="Replay hero entrance animation"><RotateCcw /> Replay the good stuff</Button><a href="#plan" className="hero-scroll" aria-label="Scroll to plan your weekend"><ChevronDown /></a></section>
      <section className="plan paper" id="plan"><div className="party-panel" data-reveal><PartyPhotos /><div className="party-copy"><h2>The biggest party in Minnesota is back!</h2><p>Join our WE-mail list to receive the latest WE Fest information.</p><div className="party-actions"><CTA href="#updates">Sign up</CTA><CTA href="/festival-app">Download the app</CTA></div><p className="social-label">Find us on social:</p><Socials /></div></div><div className="plan-cards">{cards.map(({title,detail,photo,href,Icon,kind},i)=><a key={title} className={`plan-card card-${kind}`} href={href} data-reveal style={{'--delay':`${i*90}ms`} as CSSProperties} onPointerMove={e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${(e.clientX-r.left)/r.width*100}%`);e.currentTarget.style.setProperty('--my',`${(e.clientY-r.top)/r.height*100}%`)}}><img src={photo} alt="" loading="lazy" /><div className="card-shade" /><Icon className="card-icon" aria-hidden="true" /><h3>{title}</h3><span className="card-detail">{detail}</span><span className="card-arrow"><ArrowUpRight /></span><span className="card-stamp" aria-hidden="true">WE’LL SEE YOU THERE</span></a>)}</div></section>
      <ReadingIntro /><Experience /><Signup /><SocialFeed socialLinks={<Socials />} /><StickyFestivalBar /><FestivalGallery slug="home"/><InnerFestivalBanner/><SiteFooter /></main></>;
}
