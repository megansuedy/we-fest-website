"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { Tabs } from "radix-ui";
import { FestivalImage } from "@/components/festival-image";
import { FAQList, FeatureList, InfoCard, MapViewer, Note, PageNav, Section } from "@/components/inner-ui";
import { FestivalButton } from "@/components/site-chrome";
import { VenueMap } from "@/components/venue-map";
import { VIPVideo, useMotionAllowed, usePhotoAdvance, vipSponsorLogo } from "@/components/vip-media";
import { festivalPhoto } from "@/lib/festival-photos";
import data from "@/lib/ticket-data.json";

const benefits = [
  {
    title: "Your own stadium seat",
    text: "Reserved seating in Main Stage VIP sections 3–8, with the same seat for the weekend.",
    photo: festivalPhoto("vip-benefit-seats"),
  },
  {
    title: "Room to kick back",
    text: "East VIP Hospitality, the West VIP bar, and shaded places to regroup between shows.",
    photo: festivalPhoto("vip-benefit-lounge"),
  },
  {
    title: "Meals are part of the plan",
    text: "Dinner Thursday through Saturday, plus lunch Friday and Saturday.",
    photo: festivalPhoto("vip-benefit-meals"),
  },
];

const services = [
  {
    title: "VIP West Bar",
    text: "Find the second VIP bar on the west side of the stage, just behind the Grandstand.",
    photo: festivalPhoto("vip-service-west-bar"),
    color: "green",
  },
  {
    title: "VIP Cocktail Menu",
    text: "Order specialty cocktails for purchase alongside the complimentary drinks.",
    photo: festivalPhoto("vip-service-cocktails"),
    color: "red",
  },
  {
    title: "VIP Concierge Gazebo",
    text: "Stop by with questions from 10 AM – 5 PM, Thursday through Saturday. The gazebo is between Sponsor Tailgate and VIP Camping.",
    photo: festivalPhoto("vip-service-concierge"),
    color: "teal",
  },
  {
    title: "Fast Lane Access",
    text: "Premium Platinum, Platinum, and Prancing Pony members get express entry at the East VIP Gate and easy access between East VIP Hospitality and venue seating.",
    photo: festivalPhoto("vip-service-entry"),
    color: "gold",
  },
];

const gallery = [
  festivalPhoto("vip-gallery-friends"),
  festivalPhoto("vip-gallery-hospitality"),
  festivalPhoto("vip-gallery-west-bar"),
  festivalPhoto("vip-gallery-hat-bar"),
  festivalPhoto("vip-gallery-balcony"),
  festivalPhoto("vip-gallery-deck"),
  festivalPhoto("vip-gallery-crew"),
  festivalPhoto("vip-gallery-evening"),
  festivalPhoto("vip-gallery-stage-sunset"),
  festivalPhoto("vip-gallery-toast"),
];

function VIPMaps() {
  const [activeMap, setActiveMap] = useState("seating");

  useEffect(() => {
    function openVenueFromHash() {
      if (window.location.hash !== "#concert-venue-map") return;
      setActiveMap("venue");
    }

    const frame = requestAnimationFrame(openVenueFromHash);
    window.addEventListener("hashchange", openVenueFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openVenueFromHash);
    };
  }, []);

  useEffect(() => {
    if (activeMap === "venue" && window.location.hash === "#concert-venue-map") {
      document.getElementById("vip-maps")?.scrollIntoView();
    }
  }, [activeMap]);

  return (
    <Tabs.Root className="wf-vip-maps" value={activeMap} onValueChange={setActiveMap} activationMode="manual">
      <Tabs.List className="wf-vip-map-tabs" aria-label="Festival maps">
        <Tabs.Trigger value="seating">VIP Seating Chart</Tabs.Trigger>
        <Tabs.Trigger value="venue">Full Venue Map</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="seating" forceMount>
        <MapViewer src="/assets/inner/map-vip.jpg" title="VIP seating chart" showHeading={false} />
      </Tabs.Content>
      <Tabs.Content value="venue" forceMount>
        <VenueMap />
      </Tabs.Content>
    </Tabs.Root>
  );
}

function VIPGallery() {
  const [viewport, carousel] = useEmblaCarousel({ loop: true, align: "start", slidesToScroll: 1 });
  const region = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const motionAllowed = useMotionAllowed();
  const advance = useCallback(() => carousel?.scrollNext(), [carousel]);
  usePhotoAdvance(region, !!carousel && !paused && !hovered && !focused && selected === null, advance, 3000);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  function stepPhoto(direction: number) {
    setSelected(index => index === null ? null : (index + direction + gallery.length) % gallery.length);
  }

  return (
    <>
      <div className="wf-vip-carousel" ref={region} role="region" aria-label="VIP photo gallery" aria-roledescription="carousel">
        <div className="wf-vip-carousel-viewport" ref={viewport}
          tabIndex={0} role="group"
          aria-label={motionAllowed
            ? `Browse VIP photos with the arrow keys. Press Space to ${paused ? "resume" : "pause"} the slideshow.`
            : "Browse VIP photos with the arrow keys"}
          onKeyDown={event => {
            if (event.target === event.currentTarget && event.key === " " && motionAllowed) {
              event.preventDefault();
              setPaused(value => !value);
            } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              if (event.key === "ArrowLeft") carousel?.scrollPrev(!motionAllowed);
              else carousel?.scrollNext(!motionAllowed);
            }
          }}
          onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
        >
          <div className="wf-vip-carousel-track">
            {gallery.map((photo, index) => (
              <div className="wf-vip-carousel-slide" key={photo.src}>
                <button type="button" aria-haspopup="dialog"
                  onClick={event => {
                    opener.current = event.currentTarget;
                    setSelected(index);
                    dialog.current?.showModal();
                    closeButton.current?.focus();
                  }}
                >
                  <FestivalImage photo={photo} loading="lazy" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="wf-vip-lightbox"
        aria-label="VIP photo gallery"
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="wf-vip-lightbox-body">
          <button ref={closeButton} type="button" className="wf-vip-lightbox-close"
            aria-label="Close photo" onClick={() => dialog.current?.close()}
          ><X aria-hidden="true" /></button>
          {selected !== null && <FestivalImage photo={gallery[selected]} />}
          <div className="wf-vip-lightbox-controls">
            <button type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
              <ChevronLeft aria-hidden="true" />
            </button>
            <p aria-live="polite">
              {selected !== null && <>
                {selected + 1} / {gallery.length} <span className="sr-only">{gallery[selected].alt}</span>
              </>}
            </p>
            <button type="button" aria-label="Next photo" onClick={() => stepPhoto(1)}>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

export function VIPContent() {
  return (
    <>
      <PageNav items={[
        ["Life in VIP", "vip-life"], ["VIP perks", "perks"], ["Maps", "vip-maps"],
        ["Meals & services", "vip-schedule"], ["VIP FAQs", "vip-faqs"], ["Gallery", "vip-gallery"],
      ]} />
      <Section id="vip-life">
        <VIPVideo />
        <div className="wf-vip-life-copy">
          <div>
            <p className="wf-eyebrow">Good company. Great seats.</p>
            <h2>Live it up in VIP.</h2>
          </div>
          <div>
            <FeatureList items={data.vip.verified2027Benefits} />
            <div className="wf-actions">
              <FestivalButton href={data.sourceUrls.vipVendor}>Buy now</FestivalButton>
              <span className="wf-inline-price">{data.tickets[0].price}</span>
            </div>
          </div>
        </div>
      </Section>
      <Section id="perks" kicker="VIP Treatment" title="Benefits & Perks">
        <div className="wf-benefit-grid">
          {benefits.map(({ title, text, photo }) => (
            <article className="wf-info-card wf-vip-benefit" key={title}>
              <FestivalImage photo={photo} loading="lazy" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <Note>
          VIP Experience hosted by COUNTRY Financial. A{" "}
          <Link href="/tickets-passes#addon-camp-access">Camp Access wristband</Link>{" "}
          is still required to enter the campgrounds.
        </Note>
      </Section>
      <Section id="vip-maps" kicker="Know your way around" title="VIP Seating Chart">
        <VIPMaps />
      </Section>
      <Section id="vip-schedule" kicker="Meals and services" title={<>Live the VIP Life with{" "}<span className="wf-vip-sponsor-line">COUNTRY Financial</span></>}
        description="VIP tickets include access to two exclusive bars serving complimentary alcoholic beverages, soda, and water. Head to the spacious East VIP Hospitality tent for catered dinner on Thursday and lunch and dinner on Friday and Saturday."
        headingExtra={<FestivalImage className="wf-vip-meals-logo" photo={vipSponsorLogo} loading="lazy" />}
      >
        <div className="wf-card-grid two wf-vip-meal-times">
          <InfoCard title="Lunch">
            <p className="wf-time">12 PM – 2 PM</p>
            <p>Friday and Saturday in East VIP Hospitality.</p>
          </InfoCard>
          <InfoCard title="Dinner">
            <p className="wf-time">5 PM – 8 PM</p>
            <p>Thursday through Saturday in East VIP Hospitality.</p>
          </InfoCard>
        </div>
        <h3 className="wf-vip-services-heading">Get ready to experience life as a VIP</h3>
        <div className="wf-vip-services">
          {services.map(({ title, text, photo, color }) => (
            <article className={`wf-vip-service-card wf-vip-service-${color}`} key={title}>
              <FestivalImage photo={photo} loading="lazy" />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <Note>
          A big WE Fest <strong>thank you to COUNTRY Financial</strong> for making our VIPs feel extra special year after year!
        </Note>
      </Section>
      <Section id="vip-faqs" title="VIP FAQs">
        <FAQList items={[
          { question: "Can we share a VIP wristband?", answer: "A VIP wristband stays with the same guest throughout the weekend." },
          { question: "Do I need a separate camping pass?", answer: <>Yes. Campsites and Camp Access wristbands are separate from VIP concert admission.{" "}<Link href="/camping">Find more camping information</Link>.</> },
          { question: "What do I need for Will Call?", answer: "Bring your government-issued photo ID when collecting tickets at Will Call." },
        ]} />
      </Section>
      <Section id="vip-gallery" title="Wish you were here.">
        <VIPGallery />
      </Section>
    </>
  );
}
