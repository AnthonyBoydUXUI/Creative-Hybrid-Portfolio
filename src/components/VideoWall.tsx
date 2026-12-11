"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";

type Clip = {
  id: string;
  kind: "video" | "still";
  src: string;
  poster: string;
  title: string;
  caption: string;
  alt: string;
};

type Props = {
  background: string;
  backgroundAlt: string;
  kicker: string;
  title: string;
  clips: Clip[];
  description: string;
  youtube: string;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VideoWall({ background, backgroundAlt, kicker, title, clips, description, youtube }: Props) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLElement>(null);
  const descriptionId = useId();
  const labelId = useId();
  const current = clips[index];
  const isVideo = current.kind === "video";

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    node.pause();
    setPlaying(false);
    setTime(0);
    node.currentTime = 0;
  }, [index]);

  useEffect(() => {
    const bar = barRef.current;
    const selected = bar?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!bar || !selected) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const barBox = bar.getBoundingClientRect();
    const selBox = selected.getBoundingClientRect();
    const delta = selBox.left - barBox.left - (bar.clientWidth - selBox.width) / 2;
    bar.scrollTo({ left: bar.scrollLeft + delta, behavior: reduce ? "auto" : "smooth" });
  }, [index]);

  useEffect(() => {
    const node = wallRef.current;
    if (!node) return;
    let seen = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen = true;
          node.classList.remove("is-away");
          return;
        }
        if (seen) node.classList.add("is-away");
      },
      { rootMargin: "80px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  function toggle() {
    if (!isVideo) return;
    const node = videoRef.current;
    if (!node) return;
    if (node.paused) {
      void node.play();
    } else {
      node.pause();
    }
  }

  function go(next: number) {
    setIndex((next + clips.length) % clips.length);
  }

  return (
    <section ref={wallRef} className="es-wall" aria-labelledby={labelId}>
      <div className="es-wall-bg" aria-hidden="true">
        <div className="es-wall-scene">
          <Image
            src={background}
            alt=""
            fill
            priority
            sizes="100vw"
            className="es-wall-photo"
          />
        </div>
        <div className="es-wall-cloud es-wall-cloud-a" />
        <div className="es-wall-cloud es-wall-cloud-b" />
      </div>
      <p className="sr-only">{backgroundAlt}</p>

      <div className="es-wall-inner">
        <header className="es-wall-copy">
          <p className="es-wall-kicker">{kicker}</p>
          <p id={labelId} className="es-wall-title">
            {title}
          </p>
        </header>

        <div className="es-wall-player">
          {isVideo ? (
            <video
              ref={videoRef}
              poster={current.poster}
              playsInline
              preload="metadata"
              aria-label={current.alt}
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onEnded={() => setPlaying(false)}
            >
              <source src={current.src} type="video/mp4" />
            </video>
          ) : (
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={1080}
              height={1920}
              sizes="(max-width: 700px) 70vw, 22rem"
              priority
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          )}
          {isVideo && !playing ? (
            <button type="button" className="es-wall-play icon-btn" onClick={toggle} aria-label={`Play ${current.title}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7L8 5Z" fill="currentColor" />
              </svg>
            </button>
          ) : null}
        </div>

        <div className="es-wall-dock">
          <div className="es-bar-wrap es-wall-bar-wrap">
            <button type="button" className="icon-btn es-bar-nav" onClick={() => go(index - 1)} aria-label="Previous clip">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M15 5 8 12l7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <div ref={barRef} className="es-bar es-wall-bar" role="tablist" aria-label="Episode beats">
              {clips.map((clip, itemIndex) => (
                <button
                  key={clip.id}
                  type="button"
                  role="tab"
                  aria-selected={itemIndex === index}
                  aria-label={`${clip.title}. ${clip.caption}${clip.kind === "video" ? ". Video" : ""}`}
                  className="es-bar-tile es-wall-tile"
                  onClick={() => setIndex(itemIndex)}
                >
                  <span className="es-bar-poster">
                    <Image src={clip.poster} alt="" width={1080} height={1920} sizes="120px" />
                    {clip.kind === "video" ? <span className="es-wall-badge">Play</span> : null}
                  </span>
                  <span className="es-bar-label">{clip.title}</span>
                </button>
              ))}
            </div>
            <button type="button" className="icon-btn es-bar-nav" onClick={() => go(index + 1)} aria-label="Next clip">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M9 5l7 7-7 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          {isVideo ? (
            <div className="es-wall-meter">
              <button
                type="button"
                className="icon-btn"
                onClick={toggle}
                aria-label={playing ? `Pause ${current.title}` : `Play ${current.title}`}
              >
                {playing ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="6" y="5" width="4" height="14" fill="currentColor" />
                    <rect x="14" y="5" width="4" height="14" fill="currentColor" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7L8 5Z" fill="currentColor" />
                  </svg>
                )}
              </button>
              <span className="es-video-time">{formatTime(time)}</span>
              <input
                className="player-meter"
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                aria-label={`Playback position for ${current.title}`}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setTime(next);
                  if (videoRef.current) videoRef.current.currentTime = next;
                }}
              />
              <span className="es-video-time">{formatTime(duration)}</span>
            </div>
          ) : (
            <p className="es-wall-still-note">{current.caption}</p>
          )}

          <div className="es-wall-actions">
            <button
              type="button"
              className="btn btn-ghost"
              aria-expanded={open}
              aria-controls={descriptionId}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Hide episode description" : "Show episode description"}
            </button>
            <a className="btn btn-primary" href={youtube} target="_blank" rel="noreferrer">
              Watch now
            </a>
          </div>
          {open ? (
            <div id={descriptionId} className="prose es-wall-description">
              <p>{description}</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
