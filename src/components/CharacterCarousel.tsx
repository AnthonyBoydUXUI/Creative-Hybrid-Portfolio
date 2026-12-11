"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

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
  const labelId = useId();
  const statusId = useId();
  const panelId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const current = characters[index];
  const total = characters.length;

  function go(next: number) {
    setIndex((next + total) % total);
  }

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

  return (
    <div
      className="es-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="es-carousel-head">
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

      <figure
        id={panelId}
        className="es-carousel-stage"
        role="group"
        aria-roledescription="slide"
        aria-label={`${current.name}, ${index + 1} of ${total}`}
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
            style={{ width: "auto", height: "auto", maxWidth: "100%", maxHeight: "32rem" }}
          />
        </div>
        <figcaption>
          <strong>{current.name}</strong>
          <span className="eyebrow"> · {current.role}</span>
          <p>{current.note}</p>
        </figcaption>
      </figure>

      <div className="es-bar-wrap">
        <button type="button" className="icon-btn es-bar-nav" onClick={() => go(index - 1)} aria-label="Previous character">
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
        <div ref={barRef} className="es-bar" role="tablist" aria-label="Choose a character">
          {characters.map((character, itemIndex) => (
            <button
              key={character.name}
              type="button"
              role="tab"
              id={`${panelId}-tab-${itemIndex}`}
              aria-selected={itemIndex === index}
              aria-controls={panelId}
              tabIndex={itemIndex === index ? 0 : -1}
              className="es-bar-tile"
              onClick={() => setIndex(itemIndex)}
            >
              <span className="es-bar-poster">
                <Image
                  src={character.src}
                  alt=""
                  width={character.width}
                  height={character.height}
                  sizes="140px"
                  style={{
                    objectPosition: character.width > character.height ? "center" : "top center",
                  }}
                />
              </span>
              <span className="es-bar-label">{character.name}</span>
            </button>
          ))}
        </div>
        <button type="button" className="icon-btn es-bar-nav" onClick={() => go(index + 1)} aria-label="Next character">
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
    </div>
  );
}
