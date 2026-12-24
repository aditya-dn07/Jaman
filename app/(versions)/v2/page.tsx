import type { Metadata } from "next";
import { links, type PhotoName } from "../_shared/content";
import { Film, MobileMenu, Photo, Progress, ScrollHeader, Seen } from "../_shared/motion";
import { Elsewhere, InkLogo, Painting, Questions, QuickBar, SkipLink, Title, VisitList } from "../_shared/site";
import { coffee, events, faq, farewell, hero, kitchen, meta, moments, music, nature, navigation, signature, story, visit, welcome } from "../_shared/text-nature";
import s from "./v2.module.css";

export const metadata: Metadata = meta;

const momentPhotos: PhotoName[] = ["thali", "table", "cane"];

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
          <Painting name="bough-left" sizes="100vw" />
        </MobileMenu>
      </ScrollHeader>

      <main id="main">
        <section className={s.hero} id="top">
          <Photo name="friends" className={s.heroPhoto} sizes="(max-width: 900px) 100vw, 50vw" position="50% 62%" eager still />
          <div className={s.heroCopy}>
            <h1>{hero.h1}</h1>
            <h2>{hero.lines.map((line) => <span key={line}>{line} </span>)}</h2>
            <p>{hero.copy}</p>
            <div className={s.actions}>
              <a className={s.button} href={links.book}>Book a Table</a>
              <a className={s.textLink} href={links.menu}>View Menu</a>
            </div>
          </div>
          <div className={s.heroBough}><Painting name="bough-left" sizes="(max-width: 900px) 120vw, 70vw" eager /></div>
          <div className={s.falling} aria-hidden="true"><i /><i /><i /><i /></div>
        </section>

        <section className={s.welcome}>
          <Heading {...welcome} />
          <p>{welcome.copy}</p>
          <a className={s.textLink} href="#story">{welcome.cta}</a>
          <Seen className={s.welcomeFrame} amount={0.2}>
            <Photo name="room" className={s.welcomePhoto} sizes="(max-width: 900px) 100vw, 88vw" drift />
            <div className={s.welcomeBough}><Painting name="bough-right" sizes="(max-width: 900px) 80vw, 46vw" /></div>
          </Seen>
        </section>

        <section className={s.nature}>
          <Seen className={s.natureArt} amount={0.2}>
            <Photo name="bench" className={s.naturePhoto} sizes="(max-width: 900px) 86vw, 42vw" />
            <div className={s.peacock}><Painting name="peacock" sizes="(max-width: 900px) 74vw, 42vw" /></div>
          </Seen>
          <div>
            <Heading {...nature} />
            <p>{nature.copy}</p>
            <ul>{nature.items.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className={s.textLink} href={links.gallery}>{nature.cta}</a>
          </div>
        </section>

        <section className={s.moments}>
          <Heading {...moments} />
          <p>{moments.copy}</p>
          <Seen className={s.hanging} amount={0.15}>
            <Painting name="bough-long" sizes="(max-width: 900px) 1300px, 100vw" className={s.longBough} />
            <ul>
              {moments.items.map(({ name, copy }, index) => (
                <li key={name}>
                  <Photo name={momentPhotos[index]} sizes="(max-width: 700px) 70vw, 27vw" still />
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
          <Photo name="plating" className={s.kitchenPhoto} sizes="(max-width: 900px) 50vw, 26vw" />
        </section>

        <section className={s.signature}>
          <Heading {...signature} />
          <ul className={s.plates}>
            {signature.dishes.map(({ name, copy, photo }) => (
              <li key={name}>
                <Photo name={photo} sizes="(max-width: 700px) 62vw, 25vw" position="50% 58%" still />
                <h3>{name}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ul>
          <a className={s.button} href={links.menu}>{signature.cta}</a>
        </section>

        <section className={s.coffee}>
          <Photo name="newspaper" className={s.coffeePhoto} sizes="(max-width: 900px) 100vw, 46vw" position="60% 90%" drift />
          <div>
            <Heading {...coffee} />
            <p>{coffee.copy}</p>
            <a className={s.textLink} href="#visit">{coffee.cta}</a>
            <Photo name="kebab" className={s.notebook} sizes="(max-width: 900px) 60vw, 24vw" position="40% 80%" />
          </div>
        </section>

        <section className={s.story} id="story">
          <Heading {...story} />
          <Progress className={s.growth} from={0.55} to={1}>
            <div className={s.tree}>
              {(["jamun-wood", "jamun-inner", "jamun-outer"] as const).map((name) => <Painting key={name} name={name} sizes="(max-width: 900px) 100vw, 60vw" />)}
            </div>
            <div className={s.chapters}>{story.chapters.map((chapter) => <p key={chapter}>{chapter}</p>)}</div>
          </Progress>
          <a className={s.button} href={links.story}>{story.cta}</a>
        </section>

        <section className={s.music} id="music">
          <Film className={s.musicFilm} src="/media/versions/numaish.mp4" poster="/media/versions/numaish.webp"
            label="Santoor and tabla beneath Jaman’s string-lit trees" />
          <div>
            <Heading {...music} />
            <p>{music.copy}</p>
            <a className={s.button} href={links.programme}>{music.cta}</a>
          </div>
        </section>

        <section className={s.events} id="events">
          <div className={s.row}>
            <Heading {...events} />
            <div><p>{events.copy}</p><a className={s.textLink} href={links.programme}>{events.cta}</a></div>
          </div>
          <ul>{events.items.map(({ name, copy }) => <li key={name}><h3>{name}</h3><p>{copy}</p></li>)}</ul>
        </section>

        <section className={s.visit} id="visit">
          <Photo name="tray" className={s.visitPhoto} sizes="(max-width: 900px) 100vw, 40vw" position="50% 40%" drift />
          <div>
            <Heading {...visit} />
            <p>{visit.copy}</p>
            <VisitList details={visit.details} className={s.details} />
            <div className={s.actions}>
              <a className={s.button} href={links.book}>Book a Table</a>
              <a className={s.textLink} href={links.call.href}>Call Jaman</a>
            </div>
          </div>
        </section>

        <section className={s.faq} id="faq">
          <Heading {...faq} />
          <Questions items={faq.items} className={s.questions} />
        </section>

        <section className={s.farewell}>
          <div className={s.farewellBoughs}><Painting name="bough-left" sizes="50vw" /><Painting name="bough-right" sizes="46vw" /></div>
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
