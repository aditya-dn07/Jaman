import Image from "next/image";
import { MapPin } from "lucide-react";
import { directions, hero, photos, restaurant, sections } from "../content/homepage";
import { films } from "../content/media";
import { EntryVisual, SilentFilm } from "./courtyard-motion";

export function CourtyardEntry() {
  return (
    <section id="top" className="courtyard-entry" aria-labelledby="hero-title">
      <div className="entry-stage">
        <div className="entry-gate" aria-hidden="true">
          <span className="gate-lintel" />
          <span className="gate-jamb gate-jamb-left" />
          <span className="gate-jamb gate-jamb-right" />
        </div>
        <EntryVisual />
        <div className="entry-caption">
          <div className="entry-title">
            <h1 id="hero-title">{hero.title}</h1>
            <p className="entry-headline">{hero.line} <em>{hero.emphasis}</em></p>
          </div>
          <div className="entry-details">
            <p className="entry-note">{hero.copy}</p>
            <div className="entry-actions">
              <a className="button button-filled" href={restaurant.booking}>Book a Table</a>
              <a className="button button-outline" href="#menu">View Menu</a>
            </div>
          </div>
        </div>
      </div>
      <div className="entry-sill">
        <a href={directions}><MapPin size={14} strokeWidth={1.6} aria-hidden="true" />Shobhagpura, Udaipur</a>
        <p>{restaurant.hours}</p>
        <a className="explore-jaman" href="#meet"><span className="scroll-line" aria-hidden="true" />Explore Jaman</a>
      </div>
    </section>
  );
}

export function MeetJaman() {
  const welcome = sections.welcome;
  return (
    <section id="meet" className="courtyard-welcome" aria-labelledby="welcome-title">
      <div className="welcome-sheet">
        <div className="welcome-spread">
          <div className="welcome-still"><Image src={`/media/${photos.arches.file}.webp`} alt={photos.arches.alt} fill sizes="(max-width: 740px) 83vw, 37vw" /></div>
          <div className="welcome-cinema"><SilentFilm film={films.welcome} /></div>
        </div>
        <div className="welcome-letter">
          <p className="eyebrow">{welcome.label}</p>
          <h2 id="welcome-title">{welcome.title}</h2>
          <p>{welcome.copy}</p>
          <a href="#visit" className="button button-outline">Plan Your Visit</a>
        </div>
      </div>
    </section>
  );
}
