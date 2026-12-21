"use client";
import {useEffect,useRef,useState} from "react";
import {ArrowRight,ArrowUpRight,ChevronDown,Info,MapPin,Menu,Music2,Sparkles,Tent,Ticket,X} from "lucide-react";
import {Button} from "@/components/ui/button";
import {HeaderSiteSearch} from "@/components/site-search";
import {WishlistLink} from "@/components/ticket-wishlist";

const navigation={
 tickets:{Icon:Ticket,title:'Tickets & Passes',href:'/tickets-passes',links:[['VIP Experience','/vip-experience']]},
 stay:{Icon:Tent,title:'Stay',href:'/stay',links:[['Camping','/camping'],['Off Site Lodging','/off-site-lodging']]},
 arrival:{Icon:MapPin,title:'Getting There',href:'/map-parking',links:[]},
 music:{Icon:Music2,title:'Music',href:'/music',links:[['Our Lineup','/music'],['Festival History','/festival-history']]},
 experience:{Icon:Sparkles,title:'Experience',href:'/experience',links:[['The Buyers Guide','/planning-guide']]},
 info:{Icon:Info,title:'Festival Info',href:'/festival-info',links:[['General Info','/festival-info'],['Sponsors','/sponsors'],['Work at WEFest','/work-at-wefest'],['Volunteering','/volunteering'],['Accessibility Information','/accessibility-information'],['Press Resources','/press-resources'],['Festival App','/festival-app'],['FAQs','/faqs'],['Wristband Activation','/wristband-activation'],['Contact Us','/contact-us']]},
};
const siteNavigation = Object.values({
 ...navigation,
 tickets: {
  ...navigation.tickets,
  links: [['Find Your Ticket', navigation.tickets.href], ...navigation.tickets.links],
 },
 experience: {
  ...navigation.experience,
  links: [['WE Fest Experiences', navigation.experience.href], ...navigation.experience.links],
 },
});
const footerColumns = [
 [navigation.tickets, navigation.music, navigation.experience, navigation.arrival],
 [navigation.stay],
 [navigation.info],
];
const socialLinks=[['Facebook','facebook','https://www.facebook.com/wefestmn/'],['Instagram','instagram','https://www.instagram.com/wefestmn/'],['X','x','https://x.com/wefestmn'],['YouTube','youtube','https://www.youtube.com/channel/UC4l4mIQVZ75zJxrkhTXWv2g'],['Spotify','spotify','https://open.spotify.com/user/31ewhqpexz2guqzbzgqy7gt4jyrq']];
export function FestivalSocials(){return <div className="socials">{socialLinks.map(([name,icon,url])=><a key={name} href={url} target="_blank" rel="noreferrer" aria-label={`WE Fest on ${name}`}><img src={`/assets/social-${icon}.svg`} alt="" /></a>)}</div>}
export function FestivalButton({href,children,secondary=false}:{href:string;children:React.ReactNode;secondary?:boolean}){return <Button asChild className={secondary?'wf-button-secondary':'cta'}><a href={href}>{children}<ArrowRight aria-hidden="true" /></a></Button>}
export function SiteHeader(){
 const [open,setOpen]=useState(false),[expanded,setExpanded]=useState<string|null>(null);const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let cancelled=false;const scrollToSection=()=>{if(cancelled||!location.hash)return;const id=decodeURIComponent(location.hash.slice(1));document.getElementById(id)?.scrollIntoView({behavior:'instant',block:'start'})};document.fonts.ready.then(()=>requestAnimationFrame(()=>requestAnimationFrame(scrollToSection)));return()=>{cancelled=true}},[]);
 useEffect(()=>{if(open)ref.current?.showModal();else ref.current?.close();const previous=document.body.style.overflow;if(open)document.body.style.overflow='hidden';return()=>{document.body.style.overflow=previous}},[open]);
 return <><a className="skip-link" href="#main">Skip to content</a><header className="site-header"><Button variant="ghost" className="menu-toggle" onClick={()=>setOpen(true)} aria-label="Open navigation" aria-expanded={open}><Menu /></Button><a href="/" className="header-brand" aria-label="WE Fest home"><img className="brand-logo-white" src="/assets/we-fest-cmf-logo.png" alt="WE Fest Country Music Festival" width={2000} height={451} /><span>Detroit Lakes, MN<br/>Soo Pass Ranch<br/><b>August 4–7, 2027</b></span></a><div className="wf-header-actions"><HeaderSiteSearch /><a className="wf-header-find" href="/tickets-passes">Find my Tickets</a><WishlistLink /><FestivalButton href="https://wefest.frontgatetickets.com/">Buy Now</FestivalButton></div></header><dialog ref={ref} className="nav-dialog" onCancel={()=>setOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setOpen(false)}}><div className="nav-panel"><Button variant="ghost" className="close-menu" onClick={()=>setOpen(false)} aria-label="Close navigation"><X /></Button><a className="menu-brand" href="/" aria-label="WE Fest home" onClick={()=>setOpen(false)}><img className="brand-logo-white" src="/assets/we-fest-cmf-logo.png" alt="" width={2000} height={451}/></a><p className="eyebrow">Your country heaven awaits</p><nav aria-label="Main navigation"><ul className="menu-hierarchy">{siteNavigation.map((g,i)=><li key={g.title} className={`menu-group ${expanded===g.title?'expanded':''}`}><div className="menu-group-row"><a href={g.href} onClick={()=>setOpen(false)}><span className="menu-group-label"><g.Icon aria-hidden="true" />{g.title}</span><ArrowUpRight aria-hidden="true" /></a>{g.links.length > 0 && <button type="button" aria-expanded={expanded===g.title} aria-controls={`menu-pages-${i}`} aria-label={`${expanded===g.title?'Collapse':'Expand'} ${g.title} pages`} onClick={()=>setExpanded(x=>x===g.title?null:g.title)}><ChevronDown /></button>}</div>{g.links.length > 0 && <ul id={`menu-pages-${i}`} className="menu-children" hidden={expanded!==g.title}>{g.links.map(([label,url])=><li key={label}><a href={url} onClick={()=>setOpen(false)}>{label}<ArrowUpRight /></a></li>)}</ul>}</li>)}</ul></nav><a className="menu-updates" href="/#updates" onClick={()=>setOpen(false)}>WE-mail updates<ArrowUpRight /></a><FestivalButton href="/tickets-passes">Get your tickets</FestivalButton><FestivalSocials /></div></dialog></>;
}
export function SiteFooter() {
 return (
  <footer className="main-footer">
   <div className="main-footer-grid">
    <div className="footer-brand">
     <a href="/" aria-label="WE Fest home"><img className="brand-logo-white" src="/assets/we-fest-cmf-logo.png" alt="WE Fest Country Music Festival" width={2000} height={451}/></a>
     <p>August 4–7, 2027<br/>Soo Pass Ranch<br/>Detroit Lakes, Minnesota</p>
     <FestivalSocials />
    </div>
    <div className="footer-site-map">
     {footerColumns.map(column => (
      <div className="footer-site-map-column" key={column[0].href}>
       {column.map(group => (
        <nav key={group.href} aria-label={group.title + ' footer links'}>
         <h3><a href={group.href}>{group.title}</a></h3>
         {group.links.length > 0 && (
          <div className={group === navigation.info ? 'footer-info-links' : undefined}>
           {group.links.map(([label,href]) => <a key={href} href={href}>{label}</a>)}
          </div>
         )}
        </nav>
       ))}
      </div>
     ))}
    </div>
   </div>
   <div className="main-footer-legal">
    <span>© {new Date().getFullYear()} WE Fest. All rights reserved.</span>
    <a href="/privacy-policy">Privacy policy</a>
    <a href="/contact-us">Contact WE Fest</a>
    <a href="/page-tracker">Page Tracker</a>
    <a href="/media-library">Media Library</a>
   </div>
  </footer>
 );
}
export function InnerFestivalBanner(){return <div className="wf-festival-banner"><img src="/assets/69-755.webp" alt=""/><div><span>Country heaven is calling.</span><FestivalButton href="/tickets-passes">Find your tickets</FestivalButton></div></div>}
