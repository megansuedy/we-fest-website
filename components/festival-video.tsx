"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";

export type Player = { playVideo():void; pauseVideo():void; mute():void; unMute():void; setVolume(value:number):void; destroy():void };
type YouTubeAPI = {Player:new (element:HTMLIFrameElement,options:{events:{onReady:(event:{target:Player})=>void;onError:()=>void;onStateChange?:(event:{data:number})=>void}})=>Player};
declare global {interface Window {YT?:YouTubeAPI;onYouTubeIframeAPIReady?:()=>void}}
let apiPromise:Promise<YouTubeAPI>|null=null;
export function loadYouTube(){
  if(window.YT?.Player)return Promise.resolve(window.YT);
  if(!apiPromise)apiPromise=new Promise<YouTubeAPI>((resolve,reject)=>{
    const previous=window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady=()=>{previous?.();if(window.YT)resolve(window.YT)};
    const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.async=true;
    script.onerror=()=>{apiPromise=null;reject(new Error('Video controls could not load'))};document.head.appendChild(script);
  });
  return apiPromise;
}

export function FestivalVideo({active}:{active:boolean}){
  const wrapper=useRef<HTMLDivElement>(null),host=useRef<HTMLDivElement>(null),player=useRef<Player|null>(null),playing=useRef(false);
  const [visible,setVisible]=useState(false),[ready,setReady]=useState(false),[sound,setSound]=useState(false),[unavailable,setUnavailable]=useState(false);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>setVisible(entries[0]?.isIntersecting??false),{threshold:.25});if(wrapper.current)observer.observe(wrapper.current);return()=>observer.disconnect()},[]);
  const shouldPlay=active&&visible;
  const [previousShouldPlay,setPreviousShouldPlay]=useState(shouldPlay);
  if(previousShouldPlay!==shouldPlay){
    setPreviousShouldPlay(shouldPlay);
    if(!shouldPlay)setSound(false);
  }
  useEffect(()=>{playing.current=shouldPlay},[shouldPlay]);
  useEffect(()=>{
    let cancelled=false;
    if(!host.current)return;
    const element=document.createElement('iframe');
    element.title='WE Fest 2027 Lineup — Country Heaven in ’27';
    const url=new URL('https://www.youtube-nocookie.com/embed/l0CUkMjxNEU?enablejsapi=1&autoplay=0&mute=1&loop=1&playlist=l0CUkMjxNEU&playsinline=1&rel=0');url.searchParams.set('origin',location.origin);element.src=url.toString();
    element.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';element.referrerPolicy='strict-origin-when-cross-origin';element.allowFullscreen=true;host.current.appendChild(element);
    loadYouTube().then(api=>{
      if(cancelled)return;
      player.current=new api.Player(element,{events:{onReady:({target})=>{if(cancelled)return;setReady(true);target.mute();if(playing.current)target.playVideo();else target.pauseVideo()},onError:()=>{if(!cancelled){setUnavailable(true);setSound(false)}}}});
    }).catch(()=>{if(!cancelled)setUnavailable(true)});
    return()=>{cancelled=true;player.current?.destroy();element.remove();player.current=null};
  },[]);
  useEffect(()=>{if(!ready||!player.current)return;if(shouldPlay){player.current.playVideo()}else{player.current.mute();player.current.pauseVideo()}},[shouldPlay,ready]);
  useEffect(()=>{const pause=()=>{if(document.hidden){player.current?.mute();player.current?.pauseVideo();setSound(false)}else if(playing.current)player.current?.playVideo()};document.addEventListener('visibilitychange',pause);return()=>document.removeEventListener('visibilitychange',pause)},[]);
  function toggleSound(){if(!player.current||!ready)return;if(sound){player.current.mute();setSound(false)}else{player.current.unMute();player.current.setVolume(80);player.current.playVideo();setSound(true)}}
  return <div ref={wrapper} className="festival-video" aria-label="WE Fest 2027 lineup video"><div ref={host} className="film-player" /><div className="film-corner-controls"><button type="button" className="film-sound-button" onClick={toggleSound} disabled={!ready||unavailable} aria-pressed={sound}>{sound?<Volume2 aria-hidden="true" />:<VolumeX aria-hidden="true" />}{unavailable?'Video unavailable':sound?'Mute video':'Play with sound'}</button><a href="https://www.youtube.com/watch?v=l0CUkMjxNEU" target="_blank" rel="noreferrer">Watch on YouTube <ArrowUpRight aria-hidden="true" /></a></div></div>;
}
