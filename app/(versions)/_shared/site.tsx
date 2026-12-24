import { Plus } from "lucide-react";
import Image from "next/image";
import { address, links } from "./content";

export function Logo({ className = "" }: { className?: string }) {
  return <Image src="/media/jaman-logo.png" alt="Jaman, A Story to Be Told" width={1128} height={424} sizes="320px" loading="eager" className={className} />;
}

/** Keeps hyphenated words such as “Home-Style” on one line. */
export function Title({ children }: { children: string }) {
  return children.split(/(\S+-\S+)/).map((part, index) => (index % 2 ? <span key={index} style={{ whiteSpace: "nowrap" }}>{part}</span> : part));
}

export function SkipLink() {
  return <a className="skip-link" href="#main">Skip to content</a>;
}

export function QuickBar({ className }: { className: string }) {
  return (
    <nav className={className} aria-label="Quick links">
      <a href={links.call.href}>Call Jaman</a>
      <a href={links.book}>Book a Table</a>
    </nav>
  );
}

/** “Order through Zomato or Swiggy”, with both names linked. */
export function Delivery() {
  return <>Order through <a href={links.zomato}>Zomato</a> or <a href={links.swiggy}>Swiggy</a>. Call us to enquire about takeaway.</>;
}

export function Telephones() {
  const whole = { whiteSpace: "nowrap" } as const;
  return <><a href={links.call.href} style={whole}>{links.call.label}</a> or <a href={links.callSecond.href} style={whole}>{links.callSecond.label}</a>.</>;
}

/** The logo in the current text colour, for light pages. */
export function InkLogo({ className = "" }: { className?: string }) {
  return <span role="img" aria-label="Jaman, A Story to Be Told" className={className} style={{ display: "block", aspectRatio: "1128 / 424", background: "currentColor", mask: "url(/media/jaman-logo.png) center / contain no-repeat" }} />;
}

export const districts = ["hills", "sajjangarh", "oldcity", "palace", "water", "lakepalace", "tree", "boats", "birds"] as const;

/** Udaipur in line. Colours come from `color`, `--city-paper`, `--city-window` and `--city-leaf`. */
export function City({ className = "", viewBox = "0 0 2400 640", parts = districts }: { className?: string; viewBox?: string; parts?: readonly (typeof districts)[number][] }) {
  return (
    <svg className={className} viewBox={viewBox} stroke="currentColor" aria-hidden="true">
      {parts.map((part) => <use key={part} href={`/media/versions/udaipur.svg#${part}`} data-part={part} />)}
    </svg>
  );
}

export function Drawing({ name, viewBox, className = "" }: { name: "tree" | "music" | "handi"; viewBox: string; className?: string }) {
  return <svg className={className} viewBox={viewBox} stroke="currentColor" aria-hidden="true"><use href={`/media/versions/${name}.svg#d`} /></svg>;
}

export type VisitDetail = { label: string } & ({ text: string } | { show: "address" | "phones" | "delivery" });

export function VisitList({ details, className }: { details: VisitDetail[]; className: string }) {
  const parts = { address: <a href={links.directions}>{address}</a>, phones: <Telephones />, delivery: <Delivery /> };
  return (
    <dl className={className}>
      {details.map((detail) => <div key={detail.label}><dt>{detail.label}</dt><dd>{"text" in detail ? detail.text : parts[detail.show]}</dd></div>)}
    </dl>
  );
}

export function Questions({ items, className }: { items: { q: string; a: string }[]; className: string }) {
  return (
    <div className={className}>
      {items.map(({ q, a }) => (
        <details name="faq" key={q}>
          <summary>{q}<Plus size={20} strokeWidth={1.5} aria-hidden="true" /></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

export function Elsewhere({ className }: { className?: string }) {
  return (
    <nav aria-label="Elsewhere" className={className}>
      <a href={links.instagram}>Instagram</a>
      <a href={links.facebook}>Facebook</a>
      <a href={links.zomato}>Zomato</a>
      <a href={links.swiggy}>Swiggy</a>
    </nav>
  );
}

const paintings = {
  "bough-left": [1240, 760], "bough-right": [1200, 680], "bough-long": [2400, 470], peacock: [860, 980],
  "jamun-wood": [1600, 1449], "jamun-inner": [1600, 1449], "jamun-outer": [1600, 1449],
} as const;

/** Painted jamun boughs, parakeets, the peacock and the tree. Decorative, so hidden from screen readers. */
export function Painting({ name, sizes, className = "", eager = false }: { name: keyof typeof paintings; sizes: string; className?: string; eager?: boolean }) {
  const [width, height] = paintings[name];
  return <Image src={`/media/versions/${name}.webp`} alt="" width={width} height={height} sizes={sizes} loading={eager ? "eager" : "lazy"} className={className} />;
}
