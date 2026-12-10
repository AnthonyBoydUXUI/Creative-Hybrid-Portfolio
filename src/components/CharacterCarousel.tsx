"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Character = {
  name: string;
  role: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  note: string;
};

export function CharacterCarousel({ characters }: { characters: Character[] }) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const labelId = useId();
  const statusId = useId();
  const panelId = useId();
  const current = characters[index];
  const total = characters.length;

  function go(next: number) {
    setIndex((next + total) % total);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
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

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    startX.current = event.clientX;
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    if (startX.current == null) return;
    const delta = event.clientX - startX.current;
    startX.current = null;
    if (delta > 48) go(index - 1);
    if (delta < -48) go(index + 1);
  }

  return (
    <div
      className="es-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="es-carousel-toolbar">
        <button type="button" className="icon-btn" onClick={() => go(index - 1)} aria-label="Previous character">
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
        <div>
          <p id={labelId} className="eyebrow es-carousel-kicker">
            Character sheets
          </p>
          <p id={statusId} aria-live="polite" className="es-carousel-status">
            {current.name}
            <span>
              {" "}
              · {index + 1} of {total}
            </span>
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={() => go(index + 1)} aria-label="Next character">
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

      <figure
        id={panelId}
        className="es-carousel-stage"
        role="group"
        aria-roledescription="slide"
        aria-label={`${current.name}, ${index + 1} of ${total}`}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        <div className="es-carousel-media">
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes="(max-width: 800px) 100vw, 36rem"
            priority
            style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "36rem" }}
          />
        </div>
        <figcaption>
          <strong>{current.name}</strong>
          <span className="eyebrow"> · {current.role}</span>
          <p>{current.note}</p>
        </figcaption>
      </figure>

      <div className="es-carousel-dots" role="tablist" aria-label="Choose a character">
        {characters.map((character, itemIndex) => (
          <button
            key={character.name}
            type="button"
            role="tab"
            id={`${panelId}-tab-${itemIndex}`}
            aria-selected={itemIndex === index}
            aria-controls={panelId}
            tabIndex={itemIndex === index ? 0 : -1}
            className="es-carousel-dot"
            onClick={() => setIndex(itemIndex)}
          >
            {character.name}
          </button>
        ))}
      </div>
    </div>
  );
}
