import Image from "next/image";
import { links, type PhotoName } from "../_shared/content";
import { Film, MobileMenu, Photo, Progress, ScrollHeader } from "../_shared/motion";
import { Elsewhere, InkLogo, Questions, QuickBar, SkipLink, Title, VisitList } from "../_shared/site";
import { escape, events, faq, farewell, hero, kitchen, menu, moments, music, navigation, story, tradition, visit, welcome } from "../_shared/text-headings";
import s from "./v3.module.css";

const momentPhotos: PhotoName[] = ["naan", "under", "two", "kebab"];

function Heading({ label, title }: { label: string; title: string }) {
  return <div className={s.heading}><p>{label}</p><h2><Title>{title}</Title></h2></div>;
}

function Platter({ eager = false }: { eager?: boolean }) {
  return (
    <div className={s.platter}>
      <Image src="/media/versions/thali-cut.webp" alt={eager ? "A round platter of curries, breads, rice and samosas to share, on red bandhej silk" : ""}
        width={1400} height={1400} sizes={eager ? "(max-width: 800px) 92vw, 42vw" : "(max-width: 800px) 118vw, 54vw"} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
    </div>
  );
}

export default function Page() {
  return (
    <div className={s.page}>
      <SkipLink />
      <ScrollHeader className={s.header}>
        <nav aria-label="Main">{navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}</nav>
        <a href="#top" aria-label="Jaman home"><InkLogo className={s.logo} /></a>
        <a className={s.reserve} href={links.book}>Book a Table</a>
        <MobileMenu className={s.menu}>
          <InkLogo className={s.logo} />
          {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        </MobileMenu>
      </ScrollHeader>

      <main id="main">
        <section id="top">
          <Progress className={s.hero} from={0} to={0}>
            <div className={s.heroIntro}>
              <h1>{hero.h1}</h1>
              <h2>{hero.lines.map((line) => <span key={line}>{line} </span>)}</h2>
              <p>{hero.copy}</p>
              <div className={s.actions}>
                <a className={s.button} href={links.book}>Book a Table</a>
                <a className={s.textLink} href={links.menu}>View Menu</a>
              </div>
            </div>
            <Platter eager />
          </Progress>
        </section>
        <div className={s.border} />

        <section className={s.welcome}>
          <Heading {...welcome} />
          <Photo name="room" className={s.welcomePhoto} sizes="(max-width: 900px) 100vw, 56vw" position="center bottom" />
          <div>
            <p>{welcome.copy}</p>
            <a className={s.textLink} href="#visit">{welcome.cta}</a>
          </div>
        </section>

        <section className={s.moments}>
          <div className={s.row}>
            <Heading {...moments} />
            <a className={s.button} href={links.book}>{moments.cta}</a>
          </div>
          <ul>
            {moments.items.map(({ name, copy }, index) => (
              <li key={name}>
                <Photo name={momentPhotos[index]} sizes="(max-width: 900px) 50vw, 25vw" still />
                <div><h3>{name}</h3><p>{copy}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section className={s.tradition}>
          <Film className={s.traditionFilm} src="/media/versions/rasoi.mp4" poster="/media/versions/rasoi.webp"
            label="Ghee, spices and flame in Jaman’s kitchen" />
          <div>
            <Heading {...tradition} />
            <p>{tradition.copy}</p>
          </div>
        </section>

        <section className={s.menuSection} id="menu">
          <div className={s.row}>
            <Heading {...menu} />
            <p>{menu.copy}</p>
          </div>
        </section>

        <section className={s.kitchen}>
          <div className={s.kitchenTitle}><Heading {...kitchen} /></div>
          <ul>
            {kitchen.pairs.map(({ names, copy, photos }) => (
              <li key={names[0]}>
                {photos.map((name) => <Photo key={name} name={name} sizes="(max-width: 900px) 48vw, 34vw" still />)}
                <div>
                  <h3><span>{names[0]}{"\u00a0"}& </span><span>{names[1]}</span></h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <div className={s.kitchenFoot}><a className={s.button} href={links.menu}>{kitchen.cta}</a></div>

        <section className={s.story} id="story">
          <Photo name="table" className={s.storyPhoto} sizes="(max-width: 900px) 100vw, 44vw" drift />
          <div>
            <Heading {...story} />
            {story.chapters.map((chapter) => <p key={chapter}>{chapter}</p>)}
            <a className={s.textLink} href={links.story}>{story.cta}</a>
          </div>
        </section>

        <section className={s.escape}>
          <Photo name="friends" className={s.escapePhoto} sizes="100vw" position="50% 86%" drift />
          <div>
            <Heading {...escape} />
            <ul>{escape.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={s.textLink} href={links.gallery}>{escape.cta}</a>
          </div>
        </section>

        <section className={s.music} id="music">
          <Film className={s.musicFilm} src="/media/versions/numaish.mp4" poster="/media/versions/numaish.webp"
            label="Santoor and tabla beneath Jaman’s string-lit trees" />
          <div>
            <Heading {...music} />
            <div><p>{music.copy}</p><a className={s.button} href={links.programme}>{music.cta}</a></div>
          </div>
        </section>

        <section className={s.events} id="events">
          <div className={s.row}>
            <Heading {...events} />
            <div><p>{events.copy}</p><a className={s.textLink} href={links.programme}>{events.cta}</a></div>
          </div>
          <ul>{events.items.map(({ name, copy }) => <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ul>
        </section>
        <div className={s.border} />

        <section className={s.visit} id="visit">
          <div>
            <Heading {...visit} />
            <p>{visit.copy}</p>
            <div className={s.actions}>
              <a className={s.button} href={links.book}>Book a Table</a>
              <a className={s.textLink} href={links.call.href}>Call Jaman</a>
            </div>
          </div>
          <VisitList details={visit.details} className={s.details} />
        </section>

        <section className={s.faq} id="faq">
          <Heading {...faq} />
          <Questions items={faq.items} className={s.questions} />
        </section>

        <section className={s.farewell}>
          <Progress className={s.farewellInner} from={1} to={1}>
            <Heading {...farewell} />
            <p>{farewell.copy}</p>
            <div className={s.actions}>
              <a className={s.button} href={links.book}>Reserve Your Table</a>
              <a className={s.textLink} href={links.menu}>Explore Our Menu</a>
            </div>
            <Platter />
          </Progress>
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
