"use client";
import {FestivalImage} from '@/components/festival-image';
import {festivalPhoto} from '@/lib/festival-photos';
import {useState,useSyncExternalStore} from "react";
import {ArrowRight,ArrowUpRight,CalendarDays,Download,Mail,MapPin,Music,Smartphone,Tent,Ticket,Users,Check} from "lucide-react";
import data from "@/lib/info-data.json";
import tickets from "@/lib/ticket-data.json";
import assets from "@/lib/asset-index.json";
import {FestivalButton} from "@/components/site-chrome";
import {FestivalMapTabs} from "@/components/festival-map-tabs";
import {Callout,FAQList,FeatureList,InfoCard,Note,PageNav,SearchField,Section,SourceNote} from "@/components/inner-ui";

function FestivalChecklist({items}: {items: string[]}) {
  return (
    <div className="wf-packing-list wf-packing-list-compact">
      {items.map(item => (
        <label key={item}>
          <input type="checkbox" />
          <span>{item}</span>
        </label>
      ))}
    </div>
  );
}

export function FestivalInfoContent() {
  const page = data.pages['festival-info'];

  return (
    <>
      <PageNav items={[
        ["Essentials", "essentials"],
        ["Bag & item policy", "what-to-bring"],
        ["Policies", "festival-policies"],
        ["Safety", "safety"],
      ]} />
      <Section id="essentials" kicker="A little planning. A great weekend." title="Good to know before you go.">
        <div className="wf-card-grid four">
          {page.keyFacts.map(({title, text}) => (
            <InfoCard key={title} title={title} href={title === "Pets" ? "/contact-us" : undefined} label="Contact WE Fest">
              <p>{text}</p>
            </InfoCard>
          ))}
        </div>
        <div className="wf-help-links">
          <a href="/tickets-passes"><Ticket/>Tickets &amp; passes<ArrowUpRight/></a>
          <a href="/map-parking"><MapPin/>Maps &amp; parking<ArrowUpRight/></a>
          <a href="/camping"><Users/>Camping details<ArrowUpRight/></a>
        </div>
      </Section>
      <Section id="what-to-bring" kicker="Pack the right things" title="Ready for the concert bowl.">
        <div className="wf-policy-columns">
          <div>
            <span className="wf-badge">Yes, bring it</span>
            <h3>Welcome in.</h3>
            <FeatureList items={page.allowedItems}/>
          </div>
          <div>
            <span className="wf-badge wf-badge-prohibited">Leave it at home</span>
            <h3>Not in the bowl.</h3>
            <ul className="wf-plain-list">
              {page.notAllowedItems.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <Note>Bag check: bags over 4.5 × 6.5 inches must be clear and single-compartment, with a maximum size of 12 × 6 × 12 inches. This list summarizes the live festival policy; security has final say on prohibited items.</Note>
      </Section>
      <Section id="festival-policies" tone="white" kicker="Look out for your people" title="Keep the good times good.">
        <FAQList items={[
          {question:'Code of conduct and security',answer:'Follow festival rules and staff directions. Prohibited items may be confiscated, and violations can lead to removal without a refund. Weapons are not permitted anywhere on the ranch.'},
          {question:'Alcohol policy',answer:'Outside alcohol is not permitted in the concert bowl. Follow posted venue rules and directions from festival staff.'},
          {question:'Service animals',answer:'Pets and emotional-support animals do not qualify as service animals. Contact WE Fest in advance about bringing a service animal and completing the festival credentialing process.'},
        ]} />
        <div className="wf-actions">
          <FestivalButton href="/accessibility-information">Accessibility information</FestivalButton>
          <a className="wf-text-link" href="/faqs">Read the FAQs<ArrowUpRight/></a>
        </div>
      </Section>
      <Section id="safety" kicker="Take care out there" title="Come prepared for the ranch.">
        <div className="wf-card-grid three">
          <InfoCard title="Sun, rain, and everything between">
            <FestivalChecklist items={[
              "Sunscreen",
              "Rain gear",
              "Weather-appropriate clothing",
              "Sealed plastic water bottles",
              "Empty plastic water bottles",
            ]} />
          </InfoCard>
          <InfoCard title="Natural terrain">
            <p>Plan for grass, dirt, gravel, and walking distances. Rain can change ground conditions; the accessibility page explains available support.</p>
            <FestivalChecklist items={["Walking shoes", "Boots"]} />
          </InfoCard>
          <InfoCard title="Medication">
            <p>Keep prescriptions in their labeled packaging with matching photo ID. Contact the festival before your visit about refrigerated medication or special medical dietary needs.</p>
          </InfoCard>
        </div>
      </Section>
    </>
  );
}
export function FAQsContent(){const [query,setQuery]=useState(''),[category,setCategory]=useState('All questions');const items=data.pages.faqs.faqs.filter(x=>(x.question+' '+x.answer).toLowerCase().includes(query.toLowerCase())&&(category==='All questions'||x.category===category));return <><Section id="questions" kicker="A little help before the good times" title="You've got questions. We've got answers."><div className="wf-faq-search"><SearchField label="Search frequently asked questions" value={query} onChange={setQuery} placeholder="Try camping, tickets, bags…"/><div className="wf-chips">{['All questions','Concert','Tickets & passes','Camping','VIP','General'].map(x=><button key={x} aria-pressed={category===x} onClick={()=>setCategory(x)}>{x}</button>)}</div></div><p className="wf-results" role="status">{items.length} answers</p><FAQList items={items}/>{!items.length?<div className="wf-empty"><p>No answers match that search.</p><button onClick={()=>{setQuery('');setCategory('All questions')}}>Reset search</button></div>:null}<SourceNote href="https://wefest.com/faqs/"/><Callout title="Still wondering?" text="The WE Fest team can help you find the right answer." href="/contact-us" label="Get in touch" photo={festivalPhoto("faqs-contact")}/></Section></>}
export function AccessibilityContent() {
  const page = data.pages["accessibility-information"];

  return (
    <>
      <Section id="accessibility" kicker="Country music is for everyone"
        title="Plan a weekend that works for you."
        description="Explore the terrain, seating, transport, and services at Soo Pass Ranch.">
        <div className="wf-access-list">
          {page.sections.map(({ title, text }, index) => (
            <article key={title}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <Note>Check accessible ticket and campsite availability directly with the WE Fest team. Prior-year sold-out messages have not been treated as 2027 availability.</Note>
        <div id="accessible-maps" className="wf-access-maps">
          <h3>Accessible areas on the festival maps</h3>
          <FestivalMapTabs highlightAccessibility />
        </div>
      </Section>
      <Section id="access-contact" kicker="Make arrangements ahead of time" title="Accessibility Questions">
        <div className="wf-card-grid two">
          <InfoCard title="Accessible services" href="mailto:ada@wefest.com" label="Email ada@wefest.com">
            <p>Ask about seating, camping, and accessible transport before you arrive.</p>
          </InfoCard>
          <InfoCard title="Medication & special arrangements" href="mailto:info@wefest.com" label="Email info@wefest.com">
            <p>Contact the team about refrigerated medication, dietary requirements, service animals, or other arrangements.</p>
          </InfoCard>
        </div>
        <FAQList items={[
          { question: "Is accessible transport a taxi service?", answer: "No. The accessible transport team operates between designated pickup and drop-off points. Contact the festival about your needs before arriving." },
          { question: "Which mobility devices are allowed?", answer: "Guests with mobility disabilities may use motorized wheelchairs and three- or four-wheel scooters. Personal golf carts, ATVs, motorbikes, and two-wheel scooters are not permitted." },
          { question: "What is required for accessible parking?", answer: "Bring a state-issued disability plate, placard, or hangtag. Check the parking page for pass options and locations." },
        ]} />
      </Section>
    </>
  );
}

export function SponsorsContent(){const [category,setCategory]=useState('All partners');const list=assets.sponsors.filter(x=>category==='All partners'||x.category===category);return <><Section id="partners" kicker="Good people make great weekends" title="Thank you to our partners." description="Meet the partners currently recognized on the official WE Fest website."><div className="wf-chips">{['All partners','SPONSORS','BEVERAGE PARTNERS','MEDIA PARTNERS'].map(x=><button key={x} aria-pressed={category===x} onClick={()=>setCategory(x)}>{x==='All partners'?x:x.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}</button>)}</div><div className="wf-sponsor-grid">{list.map(x=><figure key={x.name}><img src={x.src} alt={x.name} loading="lazy"/><figcaption>{x.name}</figcaption></figure>)}</div><Callout title="Be part of the good times." text="Explore sponsorship opportunities and put your brand in the middle of country heaven." href="/contact-us?topic=Sponsorship" label="Ask about sponsorship" photo={festivalPhoto("sponsors-invitation")}/></Section></>}
export function WorkContent() {
  const page = data.pages["work-at-wefest"];
  const benefitCards = [
    { title: "Music off the clock", text: "Enjoy the festival with an employee music wristband.", Icon: Music },
    { title: "Stay on-site", text: "Free employee parking and camping.", Icon: Tent },
    { title: "Flexible opportunities", text: "Shifts before, during, and after WE Fest.", Icon: CalendarDays },
    { title: "Work with your crew", text: "Request shifts with friends.", Icon: Users },
  ];

  return (
    <>
      <PageNav items={[["Why work WE Fest", "work-benefits"], ["Roles", "roles"], ["Apply", "apply"], ["Volunteer", "volunteer"]]} />
      <Section id="work-benefits" kicker="Your crew. Your festival." title="Bring the weekend to life.">
        <div className="wf-card-grid four">
          {benefitCards.map(({ title, text, Icon }) => (
            <InfoCard key={title} title={title} icon={<Icon className="wf-feature-icon" aria-hidden="true" />}>
              <p>{text}</p>
            </InfoCard>
          ))}
        </div>
      </Section>
      <Section id="roles" tone="blue" kicker="Find your place on the team" title="A role for the way you work.">
        <div className="wf-role-list">
          {page.roles.map((role, index) => (
            <a href={page.applyUrl} target="_blank" rel="noreferrer" key={role}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{role}</h3>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="wf-small-note">Pay varies by role and experience. Current openings and job-specific details are listed in the official hiring portal.</p>
      </Section>
      <Section id="apply">
        <div className="wf-split">
          <div>
            <p className="wf-eyebrow">Ready to join us?</p>
            <h2>Why Work WE Fest?</h2>
            <p>Explore the open roles and apply through the official WE Fest hiring portal. Employment questions go directly to the festival team.</p>
            <ul className="wf-feature-list">
              {page.benefits.map(({ title, description }) => (
                <li key={title}>
                  <Check aria-hidden="true" />
                  <span><strong>{title}</strong> — {description}</span>
                </li>
              ))}
            </ul>
            <div className="wf-actions">
              <FestivalButton href="/contact-us?topic=Employment">Ask about working</FestivalButton>
              <a className="wf-text-link" href={page.applyUrl} target="_blank" rel="noreferrer">Official hiring portal<ArrowUpRight aria-hidden="true" /></a>
              <a className="wf-text-link" href={`mailto:${page.contactEmail}`}>{page.contactEmail}<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </div>
          <div className="wf-work-apply-photos">
            <FestivalImage className="wf-rounded-photo" photo={festivalPhoto("work-crew")} loading="lazy" />
            <FestivalImage className="wf-rounded-photo" photo={festivalPhoto("work-apply-night-crew")} loading="lazy" />
          </div>
        </div>
      </Section>
      <Section id="volunteer" tone="white">
        <Callout title="More of a community crew?" text="Meet the local organizations who help make the festival possible and ask about volunteer group opportunities." href="/volunteering" label="Explore volunteering" photo={festivalPhoto("work-community")} />
      </Section>
    </>
  );
}

export function VolunteeringContent() {
  const page = data.pages.volunteering;

  return (
    <>
      <Section kicker="Good times with a greater purpose" title="The community behind the music."
        description="Meet the local organizations featured in WE Fest’s Volunteer Spotlight.">
        <div className="wf-volunteer-grid">
          {page.organizations.map(org => {
            const photo = assets.volunteers.find(asset => asset.name === org.name && asset.type === "volunteer-photo");
            const logo = assets.volunteers.find(asset => asset.name === org.name && asset.type === "volunteer-logo");

            return (
              <article key={org.name}>
                {photo && <img className="wf-volunteer-photo" src={photo.src} alt="" loading="lazy" />}
                <div>
                  {logo && <img className="wf-volunteer-logo" src={logo.src} alt="" loading="lazy" />}
                  <h3>{org.name}</h3>
                  <p>{org.description}</p>
                  <details className="wf-card-details">
                    <summary>Learn about the organization<span className="sr-only"> {org.name}</span></summary>
                    <p>{org.details}</p>
                    <a className="wf-inline-link" href={org.donate} target="_blank" rel="noreferrer"
                      aria-label={`Donate to ${org.name}`}>
                      Donate <ArrowUpRight aria-hidden="true" />
                    </a>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
      </Section>
      <Section id="volunteer-interest" tone="white">
        <div className="wf-split">
          <div>
            <p className="wf-eyebrow">Bring your organization</p>
            <h2>Do some good. Share the good times.</h2>
            <p>Ask the WE Fest team about volunteer group opportunities through the official inquiry form. Choose “Volunteer Groups” so your question reaches the right team.</p>
            <div className="wf-actions">
              <FestivalButton href="/contact-us?topic=Volunteer%20Groups">Ask about volunteering</FestivalButton>
            </div>
          </div>
          <FestivalImage className="wf-rounded-photo" photo={festivalPhoto("volunteer-interest-crew")} loading="lazy" />
        </div>
        <Note>Volunteer roles, group availability, and commitments are confirmed by WE Fest. There is no general 2027 volunteer registration link published on the pages reviewed.</Note>
      </Section>
    </>
  );
}

export function PressContent(){const page=data.pages['press-resources'];return <><PageNav items={[["Media kit","media-kit"],["Photography & logos","media-assets"],["Credentials","credentials"]]}/><Section id="media-kit" kicker="Tell the WE Fest story" title="Your 2027 media kit." description="Official releases, artist information, and approved creative assets, all in one place."><div className="wf-download-list">{page.resources.map((r,i)=><a key={r.title} href={r.url} target="_blank" rel="noreferrer" id={i===2?'media-assets':undefined}><span className="wf-download-icon">{r.kind==='PDF'?<Download/>:<ArrowUpRight/>}</span><div><span>{r.kind}</span><h3>{r.title}</h3></div><ArrowUpRight/></a>)}</div></Section><Section id="credentials" tone="teal" className="wf-press-credentials"><div className="wf-split"><div><p className="wf-eyebrow">Come cover country heaven</p><h2>Media credentials.</h2><p className="wf-press-credentials-intro">Request media access for August 4–7, 2027 through the official WE Fest application. The form includes your outlet, coverage plans, requested credentials, and festival dates.</p><FestivalButton href="/contact-us?topic=Press">Ask about media access</FestivalButton><p className="wf-section-link"><a className="wf-text-link" href={page.mediaApplicationUrl} target="_blank" rel="noreferrer">Official media application<ArrowUpRight/></a></p></div><FestivalImage className="wf-rounded-photo" photo={festivalPhoto('press-credentials-stage')} loading="lazy"/></div></Section></>}
export function AppContent() {
  const page = data.pages["festival-app"];

  return (
    <Section id="download">
      <div className="wf-app-layout">
        <div className="wf-app-phone" aria-label="WE Fest app illustration">
          <div className="wf-phone-speaker" />
          <img className="brand-logo-white" src="/assets/we-fest-cmf-logo.png" alt="WE Fest" />
          <span>COUNTRY HEAVEN IN &apos;27</span>
          <FestivalImage className="wf-phone-photo" photo={festivalPhoto("app-concert")} />
          <div><Music /><p>Music. Memories.<br />Your festival weekend.</p></div>
        </div>
        <div>
          <p className="wf-eyebrow">Official WE Fest App</p>
          <h2>One more thing for your festival kit.</h2>
          <FeatureList items={[
            "Festival information and updates",
            "Reminders as the weekend approaches",
            "Mobile app for your device",
            "A web version when you open it on desktop",
          ]} />
          <div className="wf-actions">
            <FestivalButton href="/#updates">Get festival updates</FestivalButton>
            <div className="wf-app-download-links">
              <a className="wf-text-link" href={page.appleAppStoreUrl} target="_blank" rel="noreferrer">
                Download for iPhone &amp; iPad <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="wf-text-link" href={page.googlePlayUrl} target="_blank" rel="noreferrer">
                Download for Android <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
const wristbandRegistration2026 = 'https://registration.frontgatetickets.com/#/2026wefest/';
const wristbandBillfold2026 = 'https://www.billfold.app/auth?redirect=/event/8256fb22-3270-4525-a6cd-ea6b83f5bc13';

export function WristbandContent() {
  return <>
    <Section id="activation">
      <div className="wf-split">
        <div>
          <p className="wf-eyebrow">Get ready for the gate</p>
          <h2>Register and activate your wristband</h2>
          <p>Your WE Fest wristband is your admission ticket. Register it as soon as registration opens so you can prove it belongs to you if it needs to be replaced.</p>
          <p>Sign up for cashless payments when you register to securely link a credit or debit card and pay with your wristband. RFID-only checkout lanes help keep lines moving.</p>
          <Note>2027 registration is pending</Note>
          <FestivalButton href="/tickets-passes">Get your wristband</FestivalButton>
        </div>
        <FestivalImage className="wf-rounded-photo" photo={festivalPhoto('wristband-entry')} loading="lazy"/>
      </div>
    </Section>

    <Section id="activation-steps" tone="teal" className="wf-light-on-teal"
      kicker="2026 guide for reference" title="Register your wristband and set up payments"
      description="Use these steps to see how activation works. WE Fest will publish the 2027 registration and payment links when they’re available.">
      <div className="wf-steps wf-wristband-steps">
        <article>
          <span aria-hidden="true">01</span>
          <h3>Step one. Register with Front Gate Tickets</h3>
          <a className="wf-text-link" href={wristbandRegistration2026}>
            Register your wristband (2026) <ArrowUpRight aria-hidden="true" />
          </a>
          <ol>
            <li>Find the 8-digit activation code printed inside your wristband.</li>
            <li>Enter that code as your Item ID.</li>
            <li>Select “Let’s Get Started!”</li>
            <li>Follow the prompts to finish registration.</li>
          </ol>
        </article>
        <article id="cashless-setup">
          <span aria-hidden="true">02</span>
          <h3>Step two. Set up cashless payments</h3>
          <p>After you register, look for the cashless setup link on the confirmation screen or in your Front Gate Tickets confirmation email.</p>
          <p>If your wristband arrived by mail, you can link a credit or debit card on your phone before the festival. If you pick it up at Will Call, you can do that when you arrive.</p>
          <p>The 2026 guide lists activation terminals in East Village, at East Gate, and at the Customer Service Booth inside the Concert Bowl. Staff can help you set up payments or switch cards.</p>
          <a className="wf-text-link" href={wristbandBillfold2026}>
            Open Billfold (2026) <ArrowUpRight aria-hidden="true" />
          </a>
          <p>To load cash onto your wristband, visit an RFID cashier inside the Concert Bowl. <a className="wf-text-link" href="#wristband-payments">See the cash and refund policy</a>.</p>
        </article>
      </div>
    </Section>

    <Section id="wristband-payments" kicker="2026 payment policy for reference" title="Pay with your wristband.">
      <div className="wf-wristband-cash">
        <h3>Vendors don’t accept cash.</h3>
        <p>Under the published 2026 policy, RFID cashiers inside the Concert Bowl could load cash onto your wristband and refund unused cash during the festival.</p>
        <p>For a refund, return to the tent where you loaded your wristband before 11 p.m. The final refund window listed in the guide was Sunday from 9 a.m. to noon at the Ranch House. Check with WE Fest for 2027 refund hours and locations.</p>
      </div>
    </Section>

    <Section id="wristband-tips" title="Wristband tips">
      <div className="wf-split wf-wristband-tips">
        <div>
          <FeatureList items={[
            'Wear your admission wristband to enter the venue.',
            'Bring your additional laminate if you have a VIP or Reserved Seat.',
            'Bring the extra credentials that came with your campsite, Camp Access Pass, parking pass, Country Club, or Pit Pass.',
            'To add campground access to a music-only wristband, purchase a Camp Access Pass at a ticket booth and exchange your wristband there.',
          ]} />
        </div>
        <img src="/assets/inner/wristband-guide.png" alt="Illustration of a WE Fest wristband and its locking clasp"
          width={1200} height={532} loading="lazy" />
      </div>
    </Section>

    <Section id="wristband-credentials" title="What to bring to the gate." tone="white">
      <Note><strong>Wait until you’re heading to WE Fest to put on your wristband.</strong> Once you tighten it, you can’t loosen it.</Note>
      <div className="wf-card-grid three wf-wristband-guide">
        <InfoCard title="Admission wristband">
          <p>A lost, stolen, or tampered-with wristband costs $25 to replace if you can prove you’re the original purchaser or registrant. Otherwise, you’ll need to buy a new wristband.</p>
          <p>Keep this page handy. If you forget your payment PIN, use the Billfold link for your event to reset it. <a className="wf-text-link" href="#cashless-setup">Find the payment links</a>.</p>
        </InfoCard>
        <InfoCard title="Laminates and other credentials">
          <img src="/assets/inner/vip-credential-guide.png" alt="" width={1200} height={1852} loading="lazy"/>
          <p>VIP and reserved-seating guests receive a laminate. VIP laminates show seat assignments and carry daily meal punches. Campsites, camp access, parking, Country Club and Pit Pass orders come with additional credentials.</p>
        </InfoCard>
        <InfoCard title="Vehicle stickers">
          <img src="/assets/inner/vehicle-sticker-guide.png" alt="" width={1200} height={921} loading="lazy"/>
          <p>Early Camping Access, standard and electric campsites, and parking use vehicle stickers. Wait until you arrive to apply yours. It will tear and become invalid if removed.</p>
        </InfoCard>
      </div>
    </Section>

    <Section id="wristband-faqs" kicker="Keep it safe" title="A little wristband know-how.">
      <FAQList items={[
        {question: 'When should I put it on?', answer: 'Put it on when you head to WE Fest. Once you tighten it, it cannot be loosened.'},
        {question: 'Can I register it for someone else?', answer: 'The person attending should register their own wristband. The ticket owner handles any ticket transfer.'},
        {question: 'What if my wristband is lost, stolen, or tampered with?', answer: 'The published guide lists a $25 replacement fee if you can show that you are the original purchaser or registrant. Anyone else must buy a new wristband. Keep your proof of purchase and contact ticketing@wefest.com for help.'},
        {question: 'Where do I set up cashless payments?', answer: 'Use the official Billfold payment link from wristband registration or ask for help at one of the festival activation terminals.'},
        {question: 'What about vehicle stickers?', answer: 'Keep them unpeeled until you arrive. They tear if you try to remove them after applying them.'},
      ]}/>
      <div className="wf-actions">
        <FestivalButton href="/contact-us?topic=Tickets">Ask ticketing</FestivalButton>
        <a className="wf-text-link" href="/faqs">More ticket FAQs<ArrowUpRight/></a>
      </div>
    </Section>
  </>;
}
const topicEmails:Record<string,string>={'Tickets':'ticketing@wefest.com','VIP':'ticketing@wefest.com','Accessible Services':'ada@wefest.com','Employment':'employment@wefest.com'};
function subscribeToContactLocation(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}
function getContactTopic() {
  return new URLSearchParams(window.location.search).get('topic');
}
export function ContactContent(){const page=data.pages['contact-us'];const [selectedTopic,setTopic]=useState<string|null>(null),[name,setName]=useState(''),[email,setEmail]=useState(''),[message,setMessage]=useState('');
 const incoming=useSyncExternalStore(subscribeToContactLocation,getContactTopic,()=>null);
 const topic=selectedTopic??(incoming&&page.topics.includes(incoming)?incoming:'General Festival Information');const to=topicEmails[topic]??'info@wefest.com';return <><Section id="contact" kicker="We're here to help" title="Find your kind of help."><div className="wf-contact-layout"><div className="wf-contact-directory">{page.verifiedEmailContacts.map(x=><a href={'mailto:'+x.email} key={x.email}><Mail/><span><b>{x.title}</b>{x.email}</span><ArrowUpRight/></a>)}<div className="wf-contact-address"><MapPin/><p>Soo Pass Ranch<br/>25526 County Highway 22<br/>Detroit Lakes, MN 56501</p></div></div><form className="wf-contact-form" onSubmit={e=>{e.preventDefault();location.href=`mailto:${to}?subject=${encodeURIComponent('WE Fest 2027 — '+topic)}&body=${encodeURIComponent('Name: '+name+'\nReply email: '+email+'\n\n'+message)}`}}><p className="wf-eyebrow">Let&apos;s start a conversation</p><h3>What&apos;s on your mind?</h3><label>Inquiry topic<select value={topic} onChange={e=>setTopic(e.target.value)}>{page.topics.map(x=><option key={x}>{x}</option>)}</select></label><div className="wf-form-row"><label>Full name<input required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label><label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label></div><label>Message<textarea required rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Tell us how we can help…"/></label><button className="wf-form-submit" type="submit">Submit<ArrowRight/></button></form></div></Section></>}
