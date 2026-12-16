"use client";
import {FestivalImage} from '@/components/festival-image';
import type {FestivalPhoto} from '@/lib/festival-photos';
import {useEffect,useRef,useState,type ReactNode} from "react";
import {ArrowDown,ArrowUpRight,Check,ChevronDown,Search,X,ZoomIn} from "lucide-react";
import {SeatingMap} from "@/components/seating-map";
import {seatingMapAssets,type SeatingVariant} from "@/lib/seating-map";
import registry from "@/lib/page-registry.json";
import {FestivalButton} from "@/components/site-chrome";

export function Reveal({children,className=''}:{children:ReactNode;className?:string}){const ref=useRef<HTMLDivElement>(null);useEffect(()=>{const el=ref.current;if(!el)return;const m=matchMedia('(prefers-reduced-motion: reduce)');if(m.matches){el.classList.add('wf-visible');return}const observer=new IntersectionObserver(entries=>{if(entries[0]?.isIntersecting){el.classList.add('wf-visible');observer.disconnect()}},{threshold:.08});observer.observe(el);return()=>observer.disconnect()},[]);return <div ref={ref} className={`wf-reveal ${className}`}>{children}</div>}
type InnerHeroProps = {
  slug: string;
  title: string;
  accent: string;
  description: string;
  kicker?: string;
  action?: string;
  actionHref?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  sponsorLogo?: FestivalPhoto;
  artwork: ReactNode;
  photoCaption: string;
};

export function InnerHero({
  slug, title, accent, description, kicker, action, actionHref, secondaryHref,
  secondaryLabel, sponsorLogo, artwork, photoCaption,
}: InnerHeroProps) {
  const page = registry.find(item => item.slug === slug);
  const parent = registry.find(item => item.slug === page?.parent);

  return (
    <section className={`wf-hero wf-hero-${slug}`}>
      <div className="wf-container">
        <nav className="wf-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span>
          {parent && parent.slug !== "home" && <><a href={"/" + parent.slug}>{parent.title}</a><span>/</span></>}
          <span aria-current="page">{page?.title}</span>
        </nav>
        <div className="wf-hero-grid">
          <div className="wf-hero-copy">
            {sponsorLogo && <FestivalImage className="wf-hero-sponsor-logo" photo={sponsorLogo} />}
            {kicker && <p className="wf-eyebrow">{kicker}</p>}
            <h1>{title}{" "}<em>{accent}</em></h1>
            <p className="wf-hero-description">{description}</p>
            <div className="wf-actions">
              {action && actionHref && <FestivalButton href={actionHref}>{action}</FestivalButton>}
              {secondaryHref && <a className="wf-text-link" href={secondaryHref}>{secondaryLabel ?? "Explore the details"}<ArrowDown /></a>}
            </div>
          </div>
          <div className="wf-hero-art">
            {artwork}
            <span className="wf-photo-tag">{photoCaption}</span>
            <span className="wf-hero-stamp" aria-hidden="true">SEE YOU<br />AT THE<br /><b>RANCH</b></span>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Section({id,kicker,title,description,headingExtra,children,tone='cream',className=''}:{id?:string;kicker?:string;title?:ReactNode;description?:string;headingExtra?:ReactNode;children:ReactNode;tone?:'cream'|'blue'|'white'|'teal'|'gold';className?:string}){return <section id={id} className={`wf-section wf-tone-${tone} ${className}`}><div className="wf-container"><Reveal><div className="wf-section-heading">{kicker?<p className="wf-eyebrow">{kicker}</p>:null}{title?<h2>{title}</h2>:null}{description?<p>{description}</p>:null}{headingExtra}</div></Reveal>{children}</div></section>}
export function PageNav({items}:{items:[string,string][]}){return <nav className="wf-page-nav" aria-label="On this page"><div className="wf-container">{items.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</div></nav>}
export function Note({children}:{children:ReactNode}){return <div className="wf-note"><span aria-hidden="true">✦</span><div>{children}</div></div>}
export function FeatureList({items}:{items:string[]}){return <ul className="wf-feature-list">{items.map(x=><li key={x}><Check aria-hidden="true"/><span>{x}</span></li>)}</ul>}
export function InfoCard({
  title, children, href, label, number, icon, id, headingAction, linkStyle = "inline",
}: {
  id?: string;
  title: string;
  children: ReactNode;
  href?: string;
  label?: string;
  number?: string;
  icon?: ReactNode;
  headingAction?: ReactNode;
  linkStyle?: "inline" | "button";
}) {
  const linkLabel = label ?? "Find out more";
  return (
    <div id={id} className="wf-info-card">
      {icon ?? (number && <span className="wf-card-number">{number}</span>)}
      {headingAction ? <header className="wf-info-card-heading"><h3>{title}</h3>{headingAction}</header> : <h3>{title}</h3>}
      <div>{children}</div>
      {href && (linkStyle === "button"
        ? <FestivalButton href={href}>{linkLabel}</FestivalButton>
        : <a className="wf-inline-link" href={href}>{linkLabel}<ArrowUpRight /></a>)}
    </div>
  );
}
export function PhotoLink({title,text,href,photo,tag}:{title:string;text:string;href:string;photo:FestivalPhoto;tag?:string}){return <a href={href} className="wf-photo-link"><img src={photo.src} alt="" loading="lazy"/><div><span>{tag??'Make it your weekend'}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight /></div></a>}
export function SearchField({label,value,onChange,placeholder}:{label:string;value:string;onChange:(value:string)=>void;placeholder?:string}){return <label className="wf-search"><span className="sr-only">{label}</span><Search aria-hidden="true"/><input type="search" value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder??label}/></label>}
export type QA={question:string;answer:ReactNode;category?:string};
export function FAQList({items}:{items:QA[]}){return <div className="wf-faq-list">{items.map(x=><details key={x.question}><summary>{x.question}<ChevronDown aria-hidden="true"/></summary><div><p>{x.answer}</p></div></details>)}</div>}
export function MapViewer({src,title,description,minimal=false,compact=false,showHeading=true}:{src:string;title:string;description?:string;minimal?:boolean;compact?:boolean;showHeading?:boolean}){if(seatingMapAssets.has(src)){const variant=src.split('/map-')[1].replace('.jpg','') as SeatingVariant;return <SeatingMap variant={variant} title={title} description={description} minimal={minimal} compact={compact} showHeading={showHeading}/>;}return <OriginalMapViewer src={src} title={title} description={description}/>;}
function OriginalMapViewer({src,title,description}:{src:string;title:string;description?:string}){const ref=useRef<HTMLDialogElement>(null);return <div className="wf-map-card"><button className="wf-map-preview" type="button" onClick={()=>ref.current?.showModal()} aria-label={`Enlarge ${title}`}><img src={src} alt={title} loading="lazy"/><span><ZoomIn /> View full map</span></button><div className="wf-map-caption"><div><h3>{title}</h3>{description?<p>{description}</p>:null}</div><a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${title} in a new tab`}><ArrowUpRight /></a></div><dialog ref={ref} className="wf-map-dialog" aria-label={title} onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}><button type="button" onClick={()=>ref.current?.close()} aria-label="Close map"><X /></button><img src={src} alt={title}/><a href={src} target="_blank" rel="noreferrer">Open original map <ArrowUpRight /></a></dialog></div>}
export function Callout({title,text,href,label='Find your tickets',photo}:{title:string;text:string;href:string;label?:string;photo:FestivalPhoto}){return <div className="wf-callout"><div><p className="wf-eyebrow">Your country heaven awaits</p><h2>{title}</h2><p>{text}</p><FestivalButton href={href}>{label}</FestivalButton></div><FestivalImage photo={photo} loading="lazy"/></div>}
export function SourceNote({href,label='Official festival information'}:{href:string;label?:string}){return <p className="wf-source-note">Information checked November 10, 2026. <a href={href} target="_blank" rel="noreferrer">{label}<ArrowUpRight /></a></p>}
