"use client";

import {useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Pause, Play, X} from 'lucide-react';
import {FestivalImage} from '@/components/festival-image';
import {loadYouTube} from '@/components/festival-video';
import {festivalPhoto} from '@/lib/festival-photos';

const videoId = 'nn-L0UDkSaI';
const watchUrl = 'https://www.youtube.com/watch?v=' + videoId;
const embedUrl = 'https://www.youtube-nocookie.com/embed/' + videoId;
const videoTitle = 'Your 2025 Guide to Camping at WE Fest';
const poster = {...festivalPhoto('hero-camping'), alt: ''};
type PreviewPlayer = InstanceType<Awaited<ReturnType<typeof loadYouTube>>['Player']>;

export function CampingVideo() {
  const frame = useRef<HTMLDivElement>(null);
  const previewHost = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [previewReady, setPreviewReady] = useState(false);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [previewPaused, setPreviewPaused] = useState(false);
  const [fullVideoOpen, setFullVideoOpen] = useState(false);
  const player = useRef<PreviewPlayer | null>(null);
  const previewRequested = useRef(true);
  const inView = useRef(false);

  useEffect(() => {
    const frameElement = frame.current;
    const host = previewHost.current;
    if (!frameElement || !host || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let iframe: HTMLIFrameElement | undefined;

    function sync() {
      if (inView.current && !document.hidden && previewRequested.current) {
        player.current?.mute?.();
        player.current?.playVideo?.();
      } else {
        player.current?.pauseVideo?.();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting;
      if (inView.current && !iframe) {
        const element = document.createElement('iframe');
        const url = new URL(embedUrl);
        url.search = new URLSearchParams({
          enablejsapi: '1', autoplay: '0', controls: '0', mute: '1', loop: '1',
          playlist: videoId, playsinline: '1', rel: '0', origin: location.origin,
        }).toString();
        element.src = url.toString();
        element.title = 'Muted camping video preview';
        element.allow = 'autoplay; encrypted-media';
        element.tabIndex = -1;
        host.appendChild(element);
        iframe = element;
        loadYouTube().then(api => {
          if (disposed) return;
          player.current = new api.Player(element, {events: {
            onReady: () => { if (!disposed) { setPreviewReady(true); sync(); } },
            onError: () => { if (!disposed) { setPreviewReady(false); setPreviewPlaying(false); } },
            onStateChange: ({data}) => {
              if (disposed) return;
              if (data === 1) setPreviewPlaying(true);
              else if (data === 0 || data === 2) setPreviewPlaying(false);
            },
          }});
        }).catch(() => { if (!disposed) setPreviewPlaying(false); });
      }
      sync();
    }, {threshold: .2});

    observer.observe(frameElement);
    document.addEventListener('visibilitychange', sync);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      player.current?.destroy?.();
      player.current = null;
      iframe?.remove();
    };
  }, []);

  function openFullVideo() {
    if (!dialog.current) return;
    previewRequested.current = false;
    player.current?.pauseVideo?.();
    setFullVideoOpen(true);
    dialog.current.showModal();
  }

  function closeFullVideo() {
    setFullVideoOpen(false);
    previewRequested.current = !previewPaused;
    if (previewRequested.current && inView.current && !document.hidden) player.current?.playVideo?.();
  }

  function togglePreview() {
    previewRequested.current = previewPaused;
    setPreviewPaused(!previewPaused);
    if (previewPaused) player.current?.playVideo?.();
    else player.current?.pauseVideo?.();
  }

  return <section id="camping-video" className="wf-camp-film" aria-labelledby="camping-video-title">
    <div className="wf-container">
      <div className="wf-camp-film-frame" ref={frame}>
        <FestivalImage photo={poster}/>
        <div className={'wf-camp-film-preview' + (previewPlaying ? ' playing' : '')} ref={previewHost} aria-hidden="true"/>
        <div className="wf-camp-film-title">
          <p>2025 Camping Guide</p>
          <h2 id="camping-video-title">Camping at WE Fest</h2>
        </div>
        <div className="wf-camp-film-controls">
          <button type="button" className="wf-camp-film-play" onClick={openFullVideo}><Play aria-hidden="true" fill="currentColor"/>Play video</button>
          {previewReady && <button type="button" className="wf-camp-film-toggle" onClick={togglePreview}
            aria-label={previewPaused ? 'Resume muted preview' : 'Pause muted preview'}>
            {previewPaused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}
          </button>}
        </div>
      </div>
      <p className="wf-camp-film-note">For current dates and hours, see <a href="#camp-arrival">2027 check-in</a>.</p>
    </div>
    <dialog className="wf-camp-film-dialog" ref={dialog} aria-labelledby="camping-video-dialog-title"
      onClose={closeFullVideo} onClick={event => {if (event.target === event.currentTarget) dialog.current?.close();}}>
      <div>
        <header>
          <h3 id="camping-video-dialog-title">{videoTitle}</h3>
          <button type="button" aria-label="Close camping video" onClick={() => dialog.current?.close()}><X aria-hidden="true"/></button>
        </header>
        {fullVideoOpen && <iframe title={videoTitle} src={embedUrl + '?autoplay=1&playsinline=1&rel=0'}
          allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen/>}
        <a href={watchUrl} target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight aria-hidden="true"/></a>
      </div>
    </dialog>
  </section>;
}
