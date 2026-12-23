import Image from "next/image";
import { CalendarDays, Instagram, MapPin, Phone, Plus } from "lucide-react";
import {
  directions, dishes, events, faqs, gallery, navigation, occasions,
  photos, restaurant, sections, space, type Photo,
} from "../content/homepage";
import { CourtyardEntry, MeetJaman } from "./courtyard";
import "./courtyard.css";
import { MobileMenu } from "./mobile-menu";
import { PhotoGallery } from "./photo-gallery";
import { FamilyBook } from "./family-book";
import { SilentFilm } from "./courtyard-motion";
import { films } from "../content/media";
import "./dining.css";
import "./album.css";
import "./story-events.css";

function Logo() {
  return <Image src="/media/jaman-logo.png" alt="Jaman, A Story to Be Told" width={1128} height={424} unoptimized className="brand-image" />;
}

function Picture({ photo, sizes, className = "" }: { photo: Photo; sizes: string; className?: string }) {
  return (
    <div className={`photo ${className}`}>
      <Image
        src={`/media/${photo.file}.webp`}
        alt={photo.alt}
        sizes={sizes}
        fill
        style={photo.position ? { objectPosition: photo.position } : undefined}
      />
    </div>
  );
}

function Heading({ label, title, copy }: { label: string; title: string; copy?: string }) {
  return (
    <>
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      {copy && <p className="intro">{copy}</p>}
    </>
  );
}

function Booking({ children = "Book a Table" }: { children?: string }) {
  return <a href={restaurant.booking} className="button button-filled">{children}</a>;
}

function ScheduleLink({ href, label }: { href: string | null; label: string }) {
  return href ? (
    <a className="button button-outline" href={href}>{label}</a>
  ) : (
    <div className="schedule-link">
      <p>Online schedule coming soon.</p>
      <a className="button button-outline" href={restaurant.phones[0].href}>Call for dates<Phone size={15} aria-hidden="true" /></a>
    </div>
  );
}

const schema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${restaurant.site}#restaurant`,
  name: restaurant.name,
  url: restaurant.site,
  description: restaurant.description,
  image: ["garden-entrance", "arches-and-cane", "salumbri-dhungaar-paneer"].map((file) => `${restaurant.site}media/${file}.webp`),
  logo: `${restaurant.site}media/jaman-logo.png`,
  telephone: "+91-89557-29556",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 1, Shobhagpura Road, near Panchayat Bhawan, Pulla Bhuwana",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313001",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "12:30",
    closes: "23:30",
  },
  servesCuisine: ["North Indian", "Regional Indian", "Italian", "Chinese"],
  hasMenu: restaurant.menu,
  acceptsReservations: restaurant.booking,
  sameAs: [restaurant.instagram, restaurant.facebook],
  hasMap: directions,
};

export default function Homepage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="Jaman home"><Logo /></a>
          <nav className="desktop-nav" aria-label="Discover Jaman">
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <a className="button button-outline header-book" href={restaurant.booking}>Book a Table</a>
          <MobileMenu />
        </div>
      </header>

      <main id="main">
        <CourtyardEntry />
        <MeetJaman />

        <section className="gatherings" id="gatherings" aria-labelledby="gatherings-title">
          <div className="gathering-spread">
            <div className="gathering-invite">
              <p className="eyebrow">{sections.occasions.label}</p>
              <h2 id="gatherings-title">
                {sections.occasions.titleLines.map((line, index) => (
                  <span key={line}>{index > 0 && " "}{line}</span>
                ))}
              </h2>
              <a className="button button-filled" href={restaurant.booking}>Reserve a Table</a>
            </div>
            <div className="gathering-scene">
              <Picture photo={photos.diningRoom} className="gathering-room" sizes="(max-width: 760px) 100vw, 50vw" />
              <div className="tea-window"><SilentFilm film={films.tea} /></div>
            </div>
          </div>
          <ul className="gathering-list">
            {occasions.map(({ key, title, copy }) => (
              <li key={key}><h3>{title}</h3><p>{copy}</p></li>
            ))}
          </ul>
        </section>

        <section className="chapter family-kitchen" id="cooking">
          <div className="folio kitchen-layout reveal">
            <div className="kitchen-prose"><Heading {...sections.cooking} /></div>
            <div className="kitchen-reel"><SilentFilm film={films.kitchen} /></div>
            <Picture photo={photos.cooking} className="plating-print" sizes="(max-width: 740px) 40vw, (max-width: 1300px) 23vw, 280px" />
          </div>
        </section>

        <section className="chapter menu-page" id="menu">
          <div className="folio menu-sheet reveal">
            <Picture photo={photos.lunch} className="menu-plate" sizes="(max-width: 760px) 90vw, 45vw" />
            <div className="menu-letter">
              <Heading {...sections.menu} />
              <a href={restaurant.menu} className="button button-outline">View Full Menu</a>
            </div>
          </div>
        </section>

        <section className="chapter favourites" id="dishes">
          <div className="folio reveal">
            <div className="favourites-mast">
              <div><Heading {...sections.dishes} /></div>
              <a href={restaurant.menu} className="button button-outline">Explore the Menu</a>
            </div>
            <ul className="dish-ledger">
              {dishes.map(({ title, copy, photo }) => (
                <li key={title}>
                  <Picture photo={photo} sizes="(max-width: 760px) 46vw, 24vw" />
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FamilyBook />

        <section className="chapter garden-room" id="around-the-table">
          <div className="folio reveal">
            <div className="garden-wall">
              <div className="garden-title"><Heading {...sections.space} /></div>
              <Picture photo={photos.garden} className="garden-window" sizes="(max-width: 760px) 85vw, 47vw" />
              <Picture photo={photos.arches} className="garden-inset" sizes="(max-width: 760px) 43vw, 24vw" />
              <div className="garden-notes">
                <ul>{space.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className="button button-outline" href="https://jaman.in/gallery">View Our Gallery</a>
              </div>
            </div>
          </div>
        </section>

        <PhotoGallery photos={gallery} />

        <section className="chapter music-court" id="music">
          <div className="folio music-layout reveal">
            <div className="music-heading"><Heading label={sections.music.label} title={sections.music.title} /></div>
            <div className="performance-screen"><SilentFilm film={films.music} /></div>
            <div className="performance-note">
              <p>{sections.music.copy}</p>
              <ScheduleLink href={restaurant.musicSchedule} label="See Live Music" />
            </div>
          </div>
        </section>

        <section className="programme" id="events" aria-labelledby="events-title">
          <div className="evening-programme">
            <div className="concert-scene">
              <Picture photo={photos.performance} className="concert-photo" sizes="(max-width: 760px) 100vw, (max-width: 1600px) 59vw, 860px" />
              <div className="concert-heading">
                <h2 id="events-title">{sections.events.title} <em>{sections.events.emphasis}</em></h2>
                <p>{sections.events.copy}</p>
              </div>
            </div>
            <div className="event-ticket">
              <p className="eyebrow">{sections.events.label}</p>
              <ul className="ticket-list">
                {events.map(({ title, copy }) => <li key={title}><h3>{title}</h3><p>{copy}</p></li>)}
              </ul>
              <div className="ticket-booking"><ScheduleLink href={restaurant.eventsSchedule} label="Explore Events" /></div>
            </div>
          </div>
        </section>

        <section className="chapter visit-page" id="visit">
          <div className="folio visit-stationery reveal">
            <Picture photo={photos.dusk} sizes="(max-width: 760px) 90vw, 41vw" className="visit-image" />
            <div className="visit-heading">
              <Heading label={sections.visit.label} title={sections.visit.title} />
              <p>{sections.visit.copy}</p>
            </div>
            <div className="visit-information">
              <div className="visit-address">
                <h3>Location</h3><address>{restaurant.address}.</address>
                <a className="button button-outline" href={directions}>Get Directions<MapPin size={15} aria-hidden="true" /></a>
              </div>
              <dl className="visit-times">
                <div><dt>Hours</dt><dd>{restaurant.hours}.</dd></div>
                <div><dt>Dining for two</dt><dd>Approximately ₹1,800 depending on your order.</dd></div>
                <div><dt>Telephone</dt><dd><a href={restaurant.phones[0].href}>{restaurant.phones[0].label}</a> or <a href={restaurant.phones[1].href}>{restaurant.phones[1].label}</a>.</dd></div>
              </dl>
            </div>
            <div className="visit-bottom">
              <p className="delivery">Order delivery on <a href={restaurant.zomato}>Zomato</a> or <a href={restaurant.swiggy}>Swiggy</a>. Call us to enquire about takeaway.</p>
              <div className="actions"><a className="button button-filled" href={restaurant.booking}>Book a Table</a><a className="button button-outline" href={restaurant.phones[0].href}>Call Jaman<Phone size={15} aria-hidden="true" /></a></div>
            </div>
          </div>
        </section>

        <section className="chapter faq-page" id="faq">
          <div className="faq-folio reveal">
            <div><Heading {...sections.faq} /></div>
            <div className="questions">
              {faqs.map(({ question, answer }) => (
                <details name="jaman-faq" key={question}>
                  <summary>{question}<Plus size={18} aria-hidden="true" /></summary>
                  <p>{answer}{question === "Is Jaman a live music restaurant in Udaipur?" && <> <a href="#music">See Live Music</a>.</>}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="last-table" id="your-next-meal" aria-labelledby="next-meal-title">
          <Picture photo={photos.night} sizes="100vw" className="night-panorama" />
          <div className="last-invite">
            <p className="eyebrow">{sections.close.label}</p>
            <h2 id="next-meal-title">{sections.close.title} <em>{sections.close.emphasis}</em></h2>
            <p className="intro">{sections.close.copy}</p>
            <div className="actions"><Booking>Reserve Your Table</Booking><a className="button button-outline" href={restaurant.menu}>Explore Our Menu</a></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <a className="brand" href="#top" aria-label="Jaman home"><Logo /></a>
          <div><p>Shobhagpura, Udaipur</p><a href={directions}>Get directions</a></div>
          <div><p>{restaurant.hours}</p><a href={restaurant.phones[0].href}>{restaurant.phones[0].label}</a></div>
          <a className="social-link" href={restaurant.instagram}><Instagram size={18} aria-hidden="true" /> Instagram</a>
        </div>
      </footer>

      <nav className="mobile-actions" aria-label="Quick restaurant links">
        <a href={restaurant.phones[0].href}><Phone size={17} aria-hidden="true" />Call</a>
        <a href={directions}><MapPin size={18} aria-hidden="true" />Directions</a>
        <a href={restaurant.booking}><CalendarDays size={17} aria-hidden="true" />Book Table</a>
      </nav>
    </>
  );
}
