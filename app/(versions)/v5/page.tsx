import Image from "next/image";
import { links, photo, type PhotoName } from "../_shared/content";
import { Film, MobileMenu, Photo, Progress, ScrollHeader } from "../_shared/motion";
import { Elsewhere, InkLogo, Questions, QuickBar, SkipLink, Title, VisitList } from "../_shared/site";
import { escape, events, faq, farewell, hero, kitchen, menu, moments, music, navigation, story, tradition, visit, welcome } from "../_shared/text-serenity";
import { Arch, Lantern } from "./arch";
import { Daylight } from "./daylight";
import s from "./v5.module.css";

// Each picture was taken in the light of its hour: lunch, coffee, late afternoon, last sun on the wall.
const momentPhotos: { name: PhotoName; hour: number }[] = [
  { name: "naan", hour: 13.9 }, { name: "tray", hour: 14.8 }, { name: "two", hour: 15.7 }, { name: "newspaper", hour: 16.4 },
];

// In the order the dishes are named.
const dishPhotos: PhotoName[][] = [["paneer", "dal"], ["galouti", "seekh"], ["bhuna", "biryani"], ["momos", "keema"]];

function Heading({ label, title }: { label: string; title: string }) {
  return <div className={s.heading}><p>{label}</p><h2><Title>{title}</Title></h2></div>;
}

/** A photograph hung on the wall; its shadow follows the sun. */
function Print({ name, sizes, className = "", hour, position }: { name: PhotoName; sizes: string; className?: string; hour?: number; position?: string }) {
  return <div className={`${s.print} ${className}`} data-hour={hour}><Photo name={name} sizes={sizes} position={position} /></div>;
}

export default function Page() {
  return (
    <div className={s.page}>
      <Daylight />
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
        <div className={s.day}>
          <section className={s.hero} id="top">
            <div>
              <h1>{hero.h1}</h1>
              <h2>{hero.lines.map((line) => <span key={line}>{line} </span>)}</h2>
              <p>{hero.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Book a Table</a>
                <a className={s.textLink} href={links.menu}>View Menu</a>
              </div>
            </div>
            <Arch shape="tall" className={s.heroArch}>
              <Image {...photo("plating")} alt={photo("plating").alt} fill sizes="(max-width: 900px) 80vw, 40vw" loading="eager" fetchPriority="high" />
            </Arch>
          </section>

          <section className={s.welcome}>
            <Print name="friends" hour={13.1} className={s.welcomePhoto} sizes="(max-width: 900px) 100vw, 55vw" position="50% 62%" />
            <div>
              <Heading {...welcome} />
              <p>{welcome.copy}</p>
              <a className={s.textLink} href="#visit">{welcome.cta}</a>
            </div>
          </section>

          <section className={s.moments}>
            <Heading {...moments} />
            <ul>
              {moments.items.map(({ name, copy }, index) => (
                <li key={name}>
                  <Print {...momentPhotos[index]} sizes="(max-width: 900px) 90vw, 42vw" />
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ul>
            <a className={s.button} href={links.book}>{moments.cta}</a>
          </section>

          <section className={s.tradition}>
            <div>
              <Heading {...tradition} />
              <p>{tradition.copy}</p>
            </div>
            <div className={`${s.print} ${s.traditionFilm}`} data-hour={16.8}>
              <Film className={s.film} src="/media/versions/rasoi.mp4" poster="/media/versions/rasoi.webp" label="Ghee, spices and flame in Jaman’s kitchen" />
            </div>
          </section>

          <section className={s.menuSection} id="menu">
            <div className={s.row}>
              <Heading {...menu} />
              <p>{menu.copy}</p>
            </div>
            <Heading {...kitchen} />
            <ul data-hour={17.2}>
              {kitchen.pairs.map(({ names, copy }, index) => (
                <li key={names[0]}>
                  <div className={s.pair}>{dishPhotos[index].map((name) => <Print key={name} name={name} sizes="(max-width: 900px) 46vw, 21vw" />)}</div>
                  <h3>{names[0]}{"\u00a0"}& {names[1]}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ul>
            <a className={s.button} href={links.menu}>{kitchen.cta}</a>
          </section>

          <section className={s.story} id="story">
            <Print name="room" hour={17.45} className={s.storyPhoto} sizes="(max-width: 900px) 100vw, 86vw" position="50% 60%" />
            <Heading {...story} />
            <div data-hour={17.7}>
              {story.chapters.map((chapter) => <p key={chapter}>{chapter}</p>)}
              <a className={s.textLink} href={links.story}>{story.cta}</a>
            </div>
          </section>
        </div>

        <section className={s.escape}>
          <div data-hour="17.85 19.7">
            <Progress className={s.sunset} from={0} to={1}>
              <div className={s.stage}>
                <Lantern className={s.lampLeft} />
                <Lantern className={s.lampRight} />
                <Arch shape="turning" className={s.wideArch}>
                  <Image {...photo("bench")} alt={photo("bench").alt} fill sizes="(max-width: 900px) 150vw, 80vw" />
                  <Image {...photo("evening")} alt={photo("evening").alt} fill sizes="(max-width: 900px) 150vw, 80vw" className={s.later} />
                  <h2>{escape.title}</h2>
                </Arch>
              </div>
            </Progress>
          </div>
          <div className={s.escapeFoot}>
            <ul>{escape.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={s.textLink} href={links.gallery}>{escape.cta}</a>
          </div>
        </section>

        <div className={s.night}>
          <section className={s.music} id="music">
            <div className={s.row}>
              <Heading {...music} />
              <div>
                <p>{music.copy}</p>
                <a className={s.button} href={links.programme}>{music.cta}</a>
              </div>
            </div>
            <div className={s.musicFilm} data-hour={20.5}>
              <Film className={s.film} src="/media/versions/numaish.mp4" poster="/media/versions/numaish.webp" label="Santoor and tabla by candlelight at Jaman" />
            </div>
          </section>

          <section className={s.events} id="events">
            <Lantern className={s.eventsLamp} />
            <Heading {...events} />
            <div>
              <p>{events.copy}</p>
              <ul>{events.items.map(({ name, copy }) => <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ul>
              <a className={s.textLink} href={links.programme}>{events.cta}</a>
            </div>
            <div className={s.eventsPhoto} data-hour={21.4}><Photo name="baithak" sizes="(max-width: 900px) 92vw, 48vw" /></div>
          </section>

          <section className={s.visit} id="visit" data-hour={22.2}>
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

          <section className={s.faq} id="faq" data-hour={22.8}>
            <Heading {...faq} />
            <Questions items={faq.items} className={s.questions} />
          </section>

          <section className={s.farewell}>
            <Lantern className={s.farewellLamp} />
            <Arch shape="tall" className={s.farewellArch}>
              <Image src="/media/garden-at-night.webp" alt="The stone path through Jaman’s garden at night, lit from the walls on either side" fill sizes="(max-width: 900px) 130vw, 70vw" />
            </Arch>
            <div>
              <Heading {...farewell} />
              <p>{farewell.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Reserve Your Table</a>
                <a className={s.textLink} href={links.menu}>Explore Our Menu</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className={s.footer}>
        <InkLogo className={s.logo} />
        <Elsewhere />
      </footer>
      <QuickBar className={s.quick} />
    </div>
  );
}
