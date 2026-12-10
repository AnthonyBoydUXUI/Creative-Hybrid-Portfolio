import Image from "next/image";
import { AudioPlayer } from "@/components/AudioPlayer";
import { echoStrikeCase } from "@/lib/content";

const es = echoStrikeCase;

function Frame({
  src,
  alt,
  caption,
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
  priority?: boolean;
}) {
  return (
    <figure className="es-frame">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes="(max-width: 800px) 100vw, 68rem"
        style={{ width: "100%", height: "auto" }}
      />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function EchoStrikeBody() {
  return (
    <div className="es-body">
      <p className="es-logo">
        <Image
          src="/media/echostrike/logo.png"
          alt="ECHOSTRIKE: The Sound of Silence"
          width={1024}
          height={341}
          sizes="(max-width: 800px) 100vw, 28rem"
          style={{ width: "min(28rem, 100%)", height: "auto" }}
        />
      </p>
      <p className="es-links">
        <a className="btn btn-primary" href={es.youtube} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      </p>
      <p className="es-link-note">Official series channel · @echostrikeseries</p>

      <section>
        <h2>Project overview</h2>
        {es.overview.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
      </section>

      <section>
        <h2>From comic to micro-series</h2>
        {es.origin.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
      </section>

      <section>
        <h2>Character development and visual identity</h2>
        <p className="prose">{es.charactersIntro}</p>
        <div className="es-chars">
          {es.characters.map((character) => (
            <details key={character.name} className="es-sheet">
              <summary>
                <span className="es-sheet-media">
                  <Image
                    src={character.src}
                    alt=""
                    width={character.width}
                    height={character.height}
                    sizes="(max-width: 700px) 50vw, 16rem"
                  />
                </span>
                <span className="es-sheet-copy">
                  <span className="eyebrow">{character.role}</span>
                  <span className="es-sheet-name">{character.name}</span>
                  <span className="es-sheet-hint">Expand character sheet</span>
                </span>
              </summary>
              <figure>
                <Image
                  src={character.src}
                  alt={character.alt}
                  width={character.width}
                  height={character.height}
                  sizes="(max-width: 800px) 100vw, 40rem"
                  style={{ width: "100%", height: "auto" }}
                />
                <figcaption>{character.note}</figcaption>
              </figure>
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2>Fashion as a storytelling device</h2>
        {es.fashion.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
      </section>

      <section>
        <h2>Narrative, relationships, and storyboarding</h2>
        {es.narrative.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
        <div className="es-stills">
          {es.stills.map((still) => (
            <Frame
              key={still.src}
              src={still.src}
              alt={still.alt}
              caption={still.caption}
              width={1080}
              height={1920}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>AI-assisted creative production</h2>
        <p className="prose">{es.workflowIntro}</p>
        <ol className="es-stages">
          {es.stages.map((stage) => (
            <li key={stage.stage}>
              <p className="eyebrow">
                {stage.stage} · {stage.tool}
              </p>
              <h3>{stage.title}</h3>
              <p>{stage.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Sound design and emotional storytelling</h2>
        <p className="prose">{es.soundIntro}</p>
        <div className="es-audio">
          {es.audio.map((track) => (
            <AudioPlayer
              key={track.src}
              src={track.src}
              title={track.title}
              cover={track.cover}
              transcript={track.transcript}
              durationLabel={track.durationLabel}
              kindLabel={track.kindLabel}
              playLabel={`Play ${track.title}`}
              pauseLabel={`Pause ${track.title}`}
              captionsSrc={track.captionsSrc}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Creative iteration and quality control</h2>
        {es.iteration.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
        <div className="es-compare">
          <Frame
            src="/media/echostrike/ian.jpg"
            alt="Approved Ian character sheet used as the visual-development source of truth."
            caption="Visual development · Ian sheet"
            width={325}
            height={527}
          />
          <Frame
            src="/media/echostrike/still-11.jpg"
            alt="Episode 02 production still of Ian, matching the sheet’s face, hair, and headphones."
            caption="Production still · Episode 02"
            width={1080}
            height={1920}
          />
        </div>
      </section>

      <section>
        <h2>Production outcomes</h2>
        {es.outcomes.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
        <p className="es-links" style={{ marginTop: "1.15rem" }}>
          <a className="btn btn-ghost" href={es.youtube} target="_blank" rel="noreferrer">
            ECHOSTRIKE on YouTube
          </a>
        </p>
      </section>
    </div>
  );
}
