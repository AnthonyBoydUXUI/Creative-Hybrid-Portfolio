"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Character = {
  name: string;
  role: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  note: string;
};

type Episode = {
  src: string;
  poster: string;
  alt: string;
  kicker: string;
  title: string;
  lede: string;
};

type Props = {
  background: string;
  backgroundAlt: string;
  logo: string;
  youtube: string;
  handle: string;
  episode: Episode;
  characters: Character[];
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VideoWall({ background, backgroundAlt, logo, youtube, handle, episode, characters }: Props) {
  const [mode, setMode] = useState<"video" | "characters">("video");
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wallRef = useRef<HTMLElement>(null);
  const swipeX = useRef<number | null>(null);
  const labelId = useId();
  const character = characters[index];
  const isVideo = mode === "video";
  const total = characters.length;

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
        if (seen) {
          node.classList.add("is-away");
          videoRef.current?.pause();
        }
      },
      { rootMargin: "80px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  function showVideo() {
    setMode("video");
  }

  function showCharacters() {
    videoRef.current?.pause();
    setMode("characters");
  }

  function toggle() {
    const node = videoRef.current;
    if (!node) return;
    if (node.paused) {
      void node.play();
    } else {
      node.pause();
    }
  }

  function go(next: number) {
    setIndex((next + total) % total);
  }

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (mode !== "characters") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      setIndex(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      setIndex(total - 1);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!isVideo) swipeX.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (isVideo || swipeX.current === null) return;
    const delta = event.clientX - swipeX.current;
    swipeX.current = null;
    if (Math.abs(delta) < 40) return;
    go(delta < 0 ? index + 1 : index - 1);
  }

  return (
    <section
      ref={wallRef}
      className={`es-wall${isVideo ? " is-video" : " is-characters"}`}
      aria-labelledby={labelId}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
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
        <div className="es-wall-cloud es-wall-cloud-c" />
      </div>
      <p className="sr-only">{backgroundAlt}</p>

      <div className="es-wall-inner">
        <p className="es-wall-logo">
          <Image
            src={logo}
            alt="ECHOSTRIKE: The Sound of Silence"
            width={1024}
            height={341}
            priority
            sizes="(max-width: 700px) 70vw, 16.5rem"
          />
        </p>
        <h2 id={labelId} className="sr-only">
          {isVideo ? `${episode.kicker}. ${episode.title}` : `${character.name}. ${character.role}`}
        </h2>

        <div className="es-wall-stage">
          <button
            type="button"
            className="es-wall-chev"
            onClick={() => go(index - 1)}
            aria-label="Previous character"
            tabIndex={isVideo ? -1 : 0}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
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

          <div
            className="es-wall-viewport"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipeX.current = null;
            }}
          >
            <div className={`es-wall-layer${isVideo ? " is-shown" : ""}`}>
              <Image
                src={episode.poster}
                alt=""
                fill
                sizes="(max-width: 700px) 70vw, 22rem"
                priority
                className={`es-wall-poster${playing ? " is-hidden" : ""}`}
              />
              <video
                ref={videoRef}
                poster={episode.poster}
                playsInline
                preload="metadata"
                aria-label={episode.alt}
                onClick={toggle}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                onEnded={() => {
                  const node = videoRef.current;
                  if (node) node.currentTime = 0;
                  setPlaying(false);
                  setTime(0);
                }}
              >
                <source src={episode.src} type="video/mp4" />
              </video>
              {isVideo && !playing ? (
                <button type="button" className="es-wall-play" onClick={toggle} aria-label={`Play ${episode.title}`}>
                  <span className="es-wall-play-icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7L8 5Z" fill="currentColor" />
                    </svg>
                  </span>
                  <span className="es-wall-play-label">Episode preview</span>
                </button>
              ) : null}
              {isVideo ? (
                <div className="es-wall-progress">
                  <span className="sr-only">
                    {formatTime(time)} of {formatTime(duration)}
                  </span>
                  <span className="es-wall-progress-bar" style={{ width: duration ? `${(time / duration) * 100}%` : "0%" }} />
                </div>
              ) : null}
            </div>

            <div className={`es-wall-layer es-wall-sheet${isVideo ? "" : " is-shown"}`}>
              <Image
                key={character.src}
                src={character.src}
                alt={character.alt}
                width={character.width}
                height={character.height}
                sizes="(max-width: 700px) 70vw, 22rem"
                priority
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
            </div>
          </div>

          <button
            type="button"
            className="es-wall-chev"
            onClick={() => go(index + 1)}
            aria-label="Next character"
            tabIndex={isVideo ? -1 : 0}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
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

        <p className="es-wall-dots" aria-hidden={isVideo}>
          {characters.map((item, itemIndex) => (
            <span key={item.name} className={itemIndex === index ? "is-on" : undefined} />
          ))}
        </p>

        <div className="es-cta" role="group" aria-label="ECHOSTRIKE showcase">
          <button
            type="button"
            className="es-cta-btn"
            aria-pressed={isVideo}
            onClick={showVideo}
          >
            Video
          </button>
          <button
            type="button"
            className="es-cta-btn"
            aria-pressed={!isVideo}
            onClick={showCharacters}
          >
            Characters
          </button>
          <a className="es-cta-btn" href={youtube} target="_blank" rel="noreferrer">
            Watch now
          </a>
        </div>
        <a className="es-wall-handle" href={youtube} target="_blank" rel="noreferrer">
          {handle}
        </a>

        <div className="es-wall-meta">
          {isVideo ? (
            <>
              <p className="es-wall-kicker">{episode.kicker}</p>
              <p className="es-wall-heading">{episode.title}</p>
              <p className="es-wall-lede">{episode.lede}</p>
            </>
          ) : (
            <>
              <p className="es-wall-kicker">
                {character.role} · {index + 1} of {total}
              </p>
              <p className="es-wall-heading">{character.name}</p>
              <p className="es-wall-lede">{character.note}</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
