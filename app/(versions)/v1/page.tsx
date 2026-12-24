import type { Metadata } from "next";
import { links, type PhotoName } from "../_shared/content";
import { Film, MobileMenu, Photo, Progress, ScrollHeader, Seen } from "../_shared/motion";
import { Drawing, Elsewhere, InkLogo, Questions, QuickBar, SkipLink, Title, VisitList } from "../_shared/site";
import { ambience, events, faq, farewell, hero, kitchen, menu, meta, moments, music, navigation, story, visit, welcome } from "../_shared/text-family";
import { Lantern, Table } from "./table";
import s from "./v1.module.css";

export const metadata: Metadata = meta;

const momentPhotos: PhotoName[] = ["thali", "table", "naan", "bench"];

function Heading({ label, title }: { label: string; title: string }) {
  return <div className={s.heading}><p>{label}</p><h2><Title>{title}</Title></h2></div>;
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
          <Drawing name="handi" viewBox="60 20 1100 380" className={s.menuDrawing} />
        </MobileMenu>
      </ScrollHeader>

      <main id="main">
        <section className={s.hero} id="top">
          <svg className={s.spray} viewBox="0 0 540 450" aria-hidden="true"><use href="/media/versions/table.svg#spray" /></svg>
          <Lantern className={s.lantern} />
          <Lantern className={s.lantern} />
          <Table className={s.heroTable} serve="feast" />
          <div className={s.heroTitle}>
            <h1>{hero.h1}</h1>
            <h2>{hero.lines.map((line) => <span key={line}>{line} </span>)}</h2>
          </div>
          <div className={s.heroFoot}>
            <p>{hero.copy}</p>
            <div className={s.actions}>
              <a className={s.button} href={links.book}>Book a Table</a>
              <a className={s.textLink} href={links.menu}>View Menu</a>
            </div>
          </div>
        </section>

        <section className={s.welcome}>
          <div>
            <Heading {...welcome} />
            {welcome.copy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <a className={s.textLink} href="#visit">{welcome.cta}</a>
          </div>
          <Photo name="friends" className={s.welcomePhoto} sizes="(max-width: 900px) 100vw, 50vw" position="50% 62%" drift />
        </section>

        <section className={s.moments}>
          <div className={s.row}>
            <Heading {...moments} />
            <div>
              <p>{moments.copy}</p>
              <a className={s.button} href={links.book}>{moments.cta}</a>
            </div>
          </div>
          <ul>
            {moments.items.map(({ name, copy }, index) => (
              <li key={name}>
                <Photo name={momentPhotos[index]} sizes="(max-width: 700px) 72vw, 24vw" />
                <h3>{name}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.tradition} id="menu">
          <Film className={s.traditionFilm} src="/media/versions/rasoi.mp4" poster="/media/versions/rasoi.webp"
            label="Ghee, spices and flame in Jaman’s kitchen" />
          <div>
            <Heading {...menu} />
            <p>{menu.copy}</p>
          </div>
          <Seen className={s.drawn}><Drawing name="handi" viewBox="60 20 1100 380" /></Seen>
        </section>

        <section className={s.kitchen}>
          <Heading {...kitchen} />
          <div className={s.dishes}>
            <ul>
              {kitchen.dishes.map(({ name, copy, photos }) => (
                <li key={name}>
                  <div>{photos.map((photo) => <Photo key={photo} name={photo} sizes={photos.length > 1 ? "(max-width: 700px) 46vw, 24vw" : "(max-width: 700px) 92vw, 48vw"} position="50% 58%" />)}</div>
                  <h3>{name}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ul>
            <div>
              <p>{kitchen.copy}</p>
              <a className={s.button} href={links.menu}>{kitchen.cta}</a>
            </div>
          </div>
        </section>

        <section className={s.ambience}>
          <Photo name="room" className={s.ambiencePhoto} sizes="(max-width: 900px) 150vw, 90vw" position="60% 50%" drift />
          <div>
            <Heading {...ambience} />
            <p>{ambience.copy}</p>
            <a className={s.textLink} href={links.gallery}>{ambience.cta}</a>
          </div>
        </section>

        <section id="story">
          <Progress className={s.story} from={0.6} to={0.95}>
            <div className={s.storyTree}><Drawing name="tree" viewBox="40 70 920 920" /></div>
            <div className={s.storyCopy}>
              <Heading {...story} />
              {story.chapters.map((chapter) => <p key={chapter}>{chapter}</p>)}
              <a className={s.textLink} href={links.story}>{story.cta}</a>
            </div>
          </Progress>
        </section>

        <section className={s.music} id="music">
          <div className={s.musicTop}>
            <Heading {...music} />
            <Seen className={s.drawn} amount={0.5}><Drawing name="music" viewBox="20 170 1080 240" /></Seen>
          </div>
          <Film className={s.musicFilm} src="/media/versions/numaish.mp4" poster="/media/versions/numaish.webp"
            label="Santoor and tabla beneath Jaman’s string-lit trees" />
          <div className={s.row}>
            <p>{music.copy}</p>
            <a className={s.button} href={links.programme}>{music.cta}</a>
          </div>
        </section>

        <section className={s.events} id="events">
          <div>
            <Heading {...events} />
            <p>{events.copy}</p>
            <a className={s.button} href={links.programme}>{events.cta}</a>
            <Photo name="baithak" className={s.eventsPhoto} sizes="(max-width: 900px) 92vw, 42vw" />
          </div>
          <ul>{events.items.map(({ name, copy }) => <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ul>
        </section>

        <section className={s.visit} id="visit">
          <div className={s.row}>
            <Heading {...visit} />
            <div>
              <p>{visit.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Reserve Your Table</a>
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
          <Heading {...farewell} />
          <p>{farewell.copy}</p>
          <div className={s.actions}>
            <a className={s.button} href={links.book}>Book a Table</a>
            <a className={s.textLink} href={links.menu}>Explore the Menu</a>
          </div>
          <div className={s.farewellTable}><Table serve="snack" /></div>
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
