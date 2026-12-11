"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

type Props = {
  src: string;
  title: string;
  cover: string;
  transcript: string;
  durationLabel: string;
  kindLabel?: string;
  playLabel?: string;
  pauseLabel?: string;
  captionsSrc?: string;
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  src,
  title,
  cover,
  transcript,
  durationLabel,
  kindLabel = "Audio",
  playLabel = "Play audio",
  pauseLabel = "Pause audio",
  captionsSrc,
}: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [open, setOpen] = useState(false);
  const transcriptId = useId();

  function toggle() {
    const node = audioRef.current;
    if (!node) return;
    if (node.paused) {
      void node.play();
    } else {
      node.pause();
    }
  }

  return (
    <figure className="player-block">
      <div className="player">
        <Image className="player-cover" src={cover} alt="" width={140} height={140} />
        <div className="player-body">
          <div className="player-head">
            <button type="button" className="icon-btn" onClick={toggle} aria-label={playing ? pauseLabel : playLabel}>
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
            <div className="player-copy">
              <p className="player-title">{title}</p>
              <p className="player-meta">
                {kindLabel} · {durationLabel}
              </p>
            </div>
          </div>
          <div className="player-timeline">
            <span className="player-time">{formatTime(time)}</span>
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
                if (audioRef.current) audioRef.current.currentTime = next;
              }}
            />
            <span className="player-time">{formatTime(duration)}</span>
          </div>
        </div>
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
          onEnded={() => setPlaying(false)}
        >
          {captionsSrc ? <track kind="captions" src={captionsSrc} srcLang="en" label="English" default /> : null}
        </audio>
      </div>
      <p className="player-actions">
        <button
          type="button"
          className="btn btn-ghost"
          aria-expanded={open}
          aria-controls={transcriptId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide transcript" : "Show transcript"}
        </button>
      </p>
      {open ? (
        <div id={transcriptId} className="prose player-transcript">
          {transcript.split("\n\n").map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </div>
      ) : null}
      <figcaption className="sr-only">
        {title}. {kindLabel}. {durationLabel}.
      </figcaption>
    </figure>
  );
}
