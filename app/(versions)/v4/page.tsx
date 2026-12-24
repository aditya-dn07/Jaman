import type { Metadata } from "next";
import Image from "next/image";
import { links, type PhotoName } from "../_shared/content";
import { Film, MobileMenu, Photo, ScrollHeader, Seen, type Vars } from "../_shared/motion";
import { Elsewhere, InkLogo, Questions, QuickBar, SkipLink, Title, VisitList } from "../_shared/site";
import { coffee, events, faq, farewell, hero, kitchen, meta, moments, music, nature, navigation, signature, story, visit, welcome } from "../_shared/text-nature";
import { GardenDay } from "./garden-day";
import { NightLake } from "./night-lake";
import s from "./v4.module.css";

export const metadata: Metadata = meta;

const momentPhotos: PhotoName[] = ["naan", "table", "friends"];

function Heading({ label, title }: { label: string; title: string }) {
  return <div className={s.heading}><p>{label}</p><h2><Title>{title}</Title></h2></div>;
}

/** A run of garden lights, hung in shallow curves, that come on from left to right. */
function Lights() {
  const spans = 4, width = 1600 / spans, bulbs = 7;
  const points = Array.from({ length: spans * bulbs }, (_, index) => {
    const span = Math.floor(index / bulbs), t = (index % bulbs + 0.5) / bulbs;
    return { x: (span + t) * width, y: 8 + 4 * (span % 2 ? 44 : 58) * t * (1 - t) };
  });
  return (
    <Seen className={s.lights} amount={0.6}>
      <svg viewBox="0 0 1600 90" aria-hidden="true">
        {Array.from({ length: spans }, (_, span) => <path key={span} d={`M${span * width} 8Q${(span + 0.5) * width} ${8 + 2 * (span % 2 ? 44 : 58)} ${(span + 1) * width} 8`} />)}
        {points.map(({ x, y }, index) => <circle key={index} cx={x.toFixed(1)} cy={(y + 5).toFixed(1)} r="4" style={{ "--n": index } as Vars} />)}
      </svg>
    </Seen>
  );
}

export default function Page() {
  return (
    <div className={s.page}>
      <SkipLink />
      <ScrollHeader className={s.header}>
        <a href="#top" aria-label="Jaman home"><InkLogo className={s.logo} /></a>
        <nav aria-label="Main">{navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav>
        <a className={s.reserve} href={links.book}>Book a Table</a>
        <MobileMenu className={s.menu}>
          <InkLogo className={s.logo} />
          {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </MobileMenu>
      </ScrollHeader>

      <main id="main">
        <section className={s.hero} id="top">
          <div className={s.heroTitle}>
            <h1>{hero.h1}</h1>
            <h2>{hero.lines.map((line) => <span key={line}>{line} </span>)}</h2>
          </div>
          <div className={s.heroFoot} data-foot>
            <div>
              <p>{hero.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Book a Table</a>
                <a className={s.textLink} href={links.menu}>View Menu</a>
              </div>
            </div>
            <GardenDay />
          </div>
        </section>

        <section className={s.welcome}>
          <Photo name="evening" className={s.welcomePhoto} sizes="(max-width: 900px) 100vw, 60vw" drift />
          <div>
            <Heading {...welcome} />
            <p>{welcome.copy}</p>
            <a className={s.textLink} href="#story">{welcome.cta}</a>
          </div>
        </section>

        <section className={s.nature}>
          <div>
            <Heading {...nature} />
            <p>{nature.copy}</p>
            <ul>{nature.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={s.textLink} href={links.gallery}>{nature.cta}</a>
          </div>
          <div className={s.naturePhoto}>
            <Image src="/media/garden-at-night.webp" alt="The stone path through Jaman’s garden at night, lit from the walls on either side" fill sizes="(max-width: 900px) 100vw, 58vw" />
          </div>
        </section>

        <section className={s.moments}>
          <Lights />
          <Heading {...moments} />
          <p>{moments.copy}</p>
          <Seen className={s.windows} amount={0.2}>
            <ul>
              {moments.items.map(({ name, copy }, index) => (
                <li key={name}>
                  <Photo name={momentPhotos[index]} sizes="(max-width: 700px) 46vw, 27vw" still />
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ul>
          </Seen>
          <a className={s.button} href={links.book}>{moments.cta}</a>
        </section>

        <section className={s.kitchen} id="menu">
          <div>
            <Heading {...kitchen} />
            <p>{kitchen.copy}</p>
            <a className={s.button} href={links.menu}>{kitchen.cta}</a>
          </div>
          <Film className={s.kitchenFilm} src="/media/versions/rasoi.mp4" poster="/media/versions/rasoi.webp"
            label="Ghee, spices and flame in Jaman’s kitchen" />
        </section>

        <section className={s.signature}>
          <Heading {...signature} />
          <ul>
            {signature.dishes.map(({ name, copy, photo }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{copy}</p>
                <Photo name={photo} sizes="(max-width: 700px) 92vw, 34vw" position="50% 58%" />
              </li>
            ))}
          </ul>
          <a className={s.button} href={links.menu}>{signature.cta}</a>
        </section>

        <section className={s.coffee}>
          <Photo name="newspaper" className={s.coffeePhoto} sizes="(max-width: 900px) 100vw, 58vw" position="50% 92%" drift />
          <div>
            <Heading {...coffee} />
            <p>{coffee.copy}</p>
            <a className={s.textLink} href="#visit">{coffee.cta}</a>
          </div>
        </section>

        <section className={s.story} id="story">
          <Heading {...story} />
          <div>
            {story.chapters.map((chapter) => <Seen key={chapter} className={s.chapter} amount={0.7}><p>{chapter}</p></Seen>)}
            <a className={s.textLink} href={links.story}>{story.cta}</a>
          </div>
        </section>

        <section className={s.music} id="music">
          <Film className={s.musicFilm} src="/media/versions/numaish.mp4" poster="/media/versions/numaish.webp"
            label="Santoor and tabla by candlelight at Jaman" />
          <div>
            <Heading {...music} />
            <p>{music.copy}</p>
            <a className={s.button} href={links.programme}>{music.cta}</a>
          </div>
        </section>

        <section className={s.events} id="events">
          <Lights />
          <div className={s.row}>
            <Heading {...events} />
            <div><p>{events.copy}</p><a className={s.textLink} href={links.programme}>{events.cta}</a></div>
          </div>
          <div className={s.eventsBody}>
            <Photo name="baithak" className={s.eventsPhoto} sizes="(max-width: 900px) 92vw, 54vw" />
            <ul>{events.items.map(({ name, copy }) => <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ul>
          </div>
        </section>

        <section className={s.visit} id="visit">
          <div className={s.row}>
            <Heading {...visit} />
            <div>
              <p>{visit.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Book a Table</a>
                <a className={s.textLink} href={links.call.href}>Call Jaman</a>
              </div>
            </div>
          </div>
          <VisitList details={visit.details} className={s.details} />
        </section>

        <section className={s.faq} id="faq">
          <Heading {...faq} />
          <Questions items={faq.items} className={s.questions} />
        </section>

        <section className={s.farewell}>
          <NightLake className={s.farewellLake} horizon={0.79} centred />
          <Heading {...farewell} />
          <p>{farewell.copy}</p>
          <div className={s.actions}>
            <a className={s.button} href={links.book}>Reserve Your Table</a>
            <a className={s.textLink} href={links.menu}>View Menu</a>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <InkLogo className={s.logo} />
        <Elsewhere />
      </footer>
      <QuickBar className={s.quick} />
    </div>
  );
}
