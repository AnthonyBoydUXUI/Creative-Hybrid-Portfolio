"use client";

import { useId, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  title: string;
  durationLabel: string;
  description: string;
  kindLabel?: string;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VideoPlayer({
  src,
  poster,
  title,
  durationLabel,
  description,
  kindLabel = "Episode preview",
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);
  const descriptionId = useId();
  const labelId = useId();

  function toggle() {
    const node = videoRef.current;
    if (!node) return;
    if (node.paused) {
      void node.play();
    } else {
      node.pause();
    }
  }

  return (
    <figure className="es-video">
      <div className="es-video-card">
        <div className="es-video-stage">
          <video
            ref={videoRef}
            poster={poster}
            playsInline
            preload="metadata"
            aria-labelledby={labelId}
            onClick={toggle}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
            onEnded={() => setPlaying(false)}
          >
            <source src={src} type="video/mp4" />
          </video>
          {playing ? null : (
            <button type="button" className="es-video-play icon-btn" onClick={toggle} aria-label={`Play ${title}`}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7L8 5Z" fill="currentColor" />
              </svg>
            </button>
          )}
        </div>
        <div className="player es-video-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={toggle}
            aria-label={playing ? `Pause ${title}` : `Play ${title}`}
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
          <div className="es-video-meta">
            <div>
              <p id={labelId} className="es-video-title">
                {title}
              </p>
              <p className="es-video-kind">
                {kindLabel} · {durationLabel}
              </p>
            </div>
            <div className="es-video-meter">
              <span className="es-video-time">{formatTime(time)}</span>
              <input
                className="player-meter"
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                aria-label={`Playback position for ${title}`}
                onChange={(event) => {
                  const next = Number(event.target.value);
                  setTime(next);
                  if (videoRef.current) videoRef.current.currentTime = next;
                }}
              />
              <span className="es-video-time">{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="es-video-toggle">
        <button
          type="button"
          className="btn btn-ghost"
          aria-expanded={open}
          aria-controls={descriptionId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide episode description" : "Show episode description"}
        </button>
      </p>
      {open ? (
        <div id={descriptionId} className="prose es-video-description">
          <p>{description}</p>
        </div>
      ) : null}
      <figcaption className="sr-only">
        {title}. Episode preview. {durationLabel}. Playback starts only after you press play.
      </figcaption>
    </figure>
  );
}
