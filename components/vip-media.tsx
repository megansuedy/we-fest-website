"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { FestivalImage } from "@/components/festival-image";
import { loadYouTube, type Player } from "@/components/festival-video";
import { festivalPhoto, PHOTO_ADVANCE_INTERVAL_MS, type FestivalPhoto } from "@/lib/festival-photos";

const motionQuery = "(prefers-reduced-motion: reduce)";
const vipVideoId = "xLawaxJf__g";

export const vipSponsorLogo: FestivalPhoto = {
  src: "/assets/inner/vip-host.png",
  alt: "COUNTRY Financial",
  width: 600,
  height: 166,
};

function subscribeToMotion(callback: () => void) {
  const query = matchMedia(motionQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function useMotionAllowed() {
  return useSyncExternalStore(subscribeToMotion, () => !matchMedia(motionQuery).matches, () => false);
}

function useInView(ref: RefObject<HTMLElement | null>, threshold: number, onChange?: (inView: boolean) => void) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;
    let intersecting = false;
    function update() {
      const visible = intersecting && !document.hidden;
      setInView(visible);
      onChange?.(visible);
    }

    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting && entry.intersectionRatio >= threshold;
      update();
    }, { threshold });
    observer.observe(target);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref, threshold, onChange]);

  return inView;
}

export function usePhotoAdvance(ref: RefObject<HTMLElement | null>, enabled: boolean, advance: () => void) {
  const inView = useInView(ref, 0.25);
  const motionAllowed = useMotionAllowed();

  useEffect(() => {
    if (!enabled || !inView || !motionAllowed) return;
    const timer = setInterval(advance, PHOTO_ADVANCE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [advance, enabled, inView, motionAllowed]);
}

const vipHeroAlternates = [
  festivalPhoto("vip-hero-dusk"),
  festivalPhoto("vip-invitation"),
  festivalPhoto("vip-hero-lounge"),
  festivalPhoto("vip-hero-concert"),
];

export function VIPHeroPhotos({ firstPhoto }: { firstPhoto: FestivalPhoto }) {
  const stack = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const photos = [firstPhoto, ...vipHeroAlternates];
  const advance = useCallback(() => {
    setCurrent(index => (index + 1) % (vipHeroAlternates.length + 1));
  }, []);
  usePhotoAdvance(stack, !paused, advance);

  const next = (current + 1) % photos.length;
  return (
    <div className="wf-vip-stack" ref={stack}>
      <div className="wf-hero-photo wf-vip-stack-frame">
        <div className="wf-vip-photo-card wf-vip-photo-backing" aria-hidden="true" />
        {[next, current].map(index => (
          <div className={`wf-vip-photo-card ${index === current ? "wf-vip-photo-front" : "wf-vip-photo-next"}`}
            key={photos[index].src} aria-hidden={index !== current}
          >
            <FestivalImage photo={photos[index]} fetchPriority={index === 0 && current === 0 ? "high" : "low"} />
          </div>
        ))}
      </div>
      <button className="wf-vip-stack-control" type="button" onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Resume VIP photo shuffle" : "Pause VIP photo shuffle"}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
    </div>
  );
}

export function VIPVideo() {
  const wrapper = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const [seen, setSeen] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [sound, setSound] = useState(false);
  const [playPreference, setPlayPreference] = useState<boolean | null>(null);
  const motionAllowed = useMotionAllowed();
  const onVisibility = useCallback((visible: boolean) => {
    if (visible) setSeen(true);
    else setSound(false);
  }, []);
  const inView = useInView(wrapper, 0.35, onVisibility);
  const shouldPlay = inView && (playPreference ?? motionAllowed);

  useEffect(() => {
    if (!seen || !host.current) return;
    const frame = document.createElement("iframe");
    const url = new URL(`https://www.youtube-nocookie.com/embed/${vipVideoId}`);
    url.search = new URLSearchParams({
      enablejsapi: "1", playsinline: "1", rel: "0", mute: "1", autoplay: "0",
      origin: window.location.origin,
    }).toString();
    frame.src = url.toString();
    frame.title = "WE Fest – Inside the VIP Experience";
    frame.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;
    host.current.appendChild(frame);

    let cancelled = false;
    const failed = () => { if (!cancelled) setUnavailable(true); };
    loadYouTube().then(api => {
      if (cancelled) return;
      player.current = new api.Player(frame, {
        events: {
          onReady: ({ target }) => {
            if (cancelled) return;
            target.mute();
            setReady(true);
          },
          onError: failed,
        },
      });
    }).catch(failed);
    return () => {
      cancelled = true;
      player.current?.destroy();
      player.current = null;
      frame.remove();
    };
  }, [seen]);

  useEffect(() => {
    const video = player.current;
    if (!ready || !video || unavailable) return;
    if (shouldPlay) video.playVideo();
    else video.pauseVideo();
    if (!shouldPlay || !sound) video.mute();
  }, [ready, shouldPlay, sound, unavailable]);

  function toggleSound() {
    const video = player.current;
    if (!ready || !video) return;
    if (sound) {
      video.mute();
      setSound(false);
      return;
    }
    video.unMute();
    video.setVolume(80);
    video.playVideo();
    setSound(true);
    setPlayPreference(true);
  }

  return (
    <div ref={wrapper} className="wf-vip-video-frame">
      <div ref={host} className="wf-vip-video-player" />
      {(!ready || unavailable || (!motionAllowed && playPreference === null)) &&
        <FestivalImage className="wf-vip-video-poster" photo={festivalPhoto("vip-life")} loading="lazy" />}
      <h2 className="wf-vip-video-title">Inside the VIP Experience</h2>
      <div className="wf-vip-video-controls">
        <button type="button" disabled={!ready || unavailable} onClick={toggleSound}>
          {sound ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
          {unavailable ? "Video unavailable" : sound ? "Mute video" : "Play with sound"}
        </button>
        <button type="button" disabled={!ready || unavailable}
          aria-label={shouldPlay ? "Pause video" : "Play video"}
          onClick={() => {
            if (shouldPlay) setSound(false);
            setPlayPreference(!shouldPlay);
          }}
        >
          {shouldPlay ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
