import Image from "next/image";
import { AudioPlayer } from "@/components/AudioPlayer";
import { echoStrikeCase } from "@/lib/content";

const es = echoStrikeCase;

export function EchoStrikeBody() {
  return (
    <div className="es-body">
      <p className="es-banner">
        <Image
          src="/media/echostrike/banner.jpg"
          alt="ECHOSTRIKE: The Sound of Silence, title over a night city river — teal towers to the left, a violet skyline and moon to the right."
          fill
          sizes="(max-width: 800px) 100vw, 68rem"
          style={{ objectFit: "cover", objectPosition: "center" }}
          priority
        />
      </p>
      <div className="es-channel">
        <p className="es-links">
          <a className="btn btn-primary" href={es.youtube} target="_blank" rel="noreferrer">
            Watch now
          </a>
        </p>
        <p className="eyebrow">YouTube</p>
        <a className="es-handle" href={es.youtube} target="_blank" rel="noreferrer">
          {es.channelHandle}
        </a>
        <p className="es-channel-note">{es.channelNote}</p>
      </div>

      <section className="es-chapter">
        <p className="eyebrow">{es.chapter.kicker}</p>
        <h2>{es.chapter.title}</h2>
        <p className="es-chapter-lede">{es.chapter.lede}</p>
        <figure className="es-comic">
          <div className="es-comic-frame">
            <div className="es-comic-sheet">
              <Image
                src={es.comic.src}
                alt={es.comic.alt}
                width={es.comic.width}
                height={es.comic.height}
                sizes="2856px"
                quality={90}
                priority
                unoptimized
              />
            </div>
          </div>
          <figcaption>
            <p className="eyebrow">{es.comic.kicker}</p>
            <span>{es.comic.note}</span>
          </figcaption>
        </figure>
        <h3>Project overview</h3>
        {es.overview.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
        <h3>From comic to micro-series</h3>
        {es.origin.map((paragraph) => (
          <p className="prose" key={paragraph.slice(0, 40)}>
            {paragraph}
          </p>
        ))}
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
        <ol className="es-beats" aria-label="Episode 02 pacing, in story order">
          {es.stills.map((still, index) => {
            const [title, detail] = still.caption.split(" · ");
            return (
              <li key={still.src} className="es-beat">
                <p className="es-beat-index">
                  <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
                </p>
                <figure className="es-beat-frame">
                  <span className="es-beat-media">
                    <Image
                      src={still.src}
                      alt={still.alt}
                      width={1080}
                      height={1920}
                      sizes="(max-width: 700px) 70vw, 16rem"
                    />
                  </span>
                  <figcaption>
                    <strong>{title}</strong>
                    {detail ? <span>{detail}</span> : null}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ol>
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
        <div className="es-compare" role="group" aria-label="Ian character sheet next to an Episode 02 production still">
          <figure>
            <p className="eyebrow">01 · Source</p>
            <div className="es-compare-stage">
              <Image
                src="/media/echostrike/ian.jpg"
                alt="Approved Ian character sheet used as the visual-development source of truth."
                width={325}
                height={527}
                sizes="(max-width: 800px) 100vw, 28rem"
              />
            </div>
            <figcaption>
              <strong>Ian sheet</strong>
              <span>Visual development</span>
            </figcaption>
          </figure>
          <figure>
            <p className="eyebrow">02 · Frame</p>
            <div className="es-compare-stage">
              <Image
                src="/media/echostrike/still-11.jpg"
                alt="Episode 02 production still of Ian, matching the sheet’s face, hair, and headphones."
                width={1080}
                height={1920}
                sizes="(max-width: 800px) 100vw, 28rem"
              />
            </div>
            <figcaption>
              <strong>Episode 02</strong>
              <span>Production still</span>
            </figcaption>
          </figure>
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
            Watch now
          </a>
        </p>
      </section>
    </div>
  );
}
