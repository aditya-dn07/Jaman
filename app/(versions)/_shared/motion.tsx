"use client";

import Lenis from "lenis";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { photo, type PhotoName } from "./content";
import s from "./shared.module.css";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SmoothScroll() {
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.11 });
    return () => lenis.destroy();
  }, []);
  return null;
}

/** Photograph that uncovers once as it arrives. `drift` lets tall crops move slower than the page. */
export function Photo({ name, sizes, className = "", position, drift = false, eager = false, still = false }: {
  name: PhotoName; sizes: string; className?: string; position?: string; drift?: boolean; eager?: boolean; still?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = ref.current;
    if (!frame || still || reducedMotion()) return;
    // Anything already on screen stays put; only photos further down are covered first.
    if (frame.getBoundingClientRect().top < innerHeight) return;
    frame.dataset.reveal = "wait";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      frame.dataset.reveal = "in";
      observer.disconnect();
    }, { rootMargin: "0px 0px -12% 0px" });
    // The browser does not lazy-load a covered photo, so ask for it before it comes into view.
    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      frame.querySelector("img")?.setAttribute("loading", "eager");
      near.disconnect();
    }, { rootMargin: "1200px 0px" });
    observer.observe(frame);
    near.observe(frame);
    return () => { observer.disconnect(); near.disconnect(); };
  }, [still]);

  useEffect(() => {
    const frame = ref.current;
    if (!frame || !drift || reducedMotion()) return;
    let queued = 0;
    const move = () => {
      queued = 0;
      const box = frame.getBoundingClientRect();
      if (box.bottom < -50 || box.top > innerHeight + 50) return;
      const progress = (box.top + box.height / 2 - innerHeight / 2) / (innerHeight + box.height);
      frame.style.setProperty("--drift", `${(progress * -12).toFixed(2)}%`);
    };
    const queue = () => { queued ||= requestAnimationFrame(move); };
    move();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [drift]);

  return (
    <div ref={ref} className={`${s.frame} ${drift ? s.drift : ""} ${className}`}>
      <div className={s.cover}>
        <Image {...photo(name)} alt={photo(name).alt} fill sizes={sizes} loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined} style={position ? { objectPosition: position } : undefined} />
      </div>
    </div>
  );
}

/** Silent film that plays by itself while it is on screen. Visitors who ask for less motion or data see its still. */
export function Film({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reducedMotion() || saveData) return;
    let visible = false;
    const update = () => {
      if (visible && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => {
      video.pause();
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className={`${s.frame} ${s.film} ${className}`}>
      <video ref={ref} src={src} poster={poster} aria-label={label} preload="none" muted loop playsInline disablePictureInPicture />
    </div>
  );
}

/** Header that goes solid after the opening and steps aside while reading down the page. */
export function ScrollHeader({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let last = scrollY;
    const update = () => {
      const y = scrollY;
      header.dataset.solid = String(y > innerHeight * 0.7);
      if (Math.abs(y - last) > 6) {
        header.dataset.away = String(y > last && y > innerHeight * 0.5);
        last = y;
      }
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => removeEventListener("scroll", update);
  }, []);
  return <header ref={ref} className={className}>{children}</header>;
}

/** Full-screen menu for small screens. */
export function MobileMenu({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button type="button" className={s.menuButton} aria-label="Open menu" onClick={() => ref.current?.showModal()}>
        <Menu size={24} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <dialog ref={ref} className={`${s.menuDialog} ${className}`} aria-label="Menu" data-lenis-prevent
        onClick={(event) => { if ((event.target as HTMLElement).closest("a")) ref.current?.close(); }}>
        <button type="button" className={s.menuButton} aria-label="Close menu" onClick={() => ref.current?.close()}>
          <X size={24} strokeWidth={1.5} aria-hidden="true" />
        </button>
        {children}
      </dialog>
    </>
  );
}

/** Marks the link of the section being read. */
export function SectionNav({ items, className }: { items: { label: string; href: string }[]; className: string }) {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setCurrent(`#${entry.target.id}`);
    }, { rootMargin: "-45% 0px -50% 0px" });
    items.forEach(({ href }) => { const target = document.querySelector(href); if (target) observer.observe(target); });
    return () => observer.disconnect();
  }, [items]);
  return (
    <nav className={className} aria-label="Main">
      {items.map(({ label, href }) => <a key={href} href={href} aria-current={current === href ? "true" : undefined}>{label}</a>)}
    </nav>
  );
}

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Marks its element once it has come into view, so drawings and paintings can begin there. */
export function Seen({ className = "", children, amount = 0.25 }: { className?: string; children: ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.seen = "true";
      observer.disconnect();
    }, { threshold: amount });
    observer.observe(element);
    return () => observer.disconnect();
  }, [amount]);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Writes how far the reader has moved through the element into `--p`, from 0 to 1. */
export function Progress({ className = "", children, from = 0.8, to = 0.6 }: { className?: string; children: ReactNode; from?: number; to?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reducedMotion()) { element.style.setProperty("--p", "1"); return; }
    let queued = 0;
    let last = "";
    const measure = () => {
      queued = 0;
      const box = element.getBoundingClientRect();
      // 0 when the top edge meets `from` of the screen, 1 when the bottom edge meets `to`.
      const progress = (innerHeight * from - box.top) / (box.height + innerHeight * (from - to));
      const value = Math.min(1, Math.max(0, progress)).toFixed(3);
      if (value !== last) element.style.setProperty("--p", (last = value));
    };
    const queue = () => { queued ||= requestAnimationFrame(measure); };
    measure();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(queued);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, [from, to]);
  return <div ref={ref} className={className}>{children}</div>;
}
