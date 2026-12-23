"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { doorway, films, openingFilms, type Film } from "../content/media";

const portraitQuery = "(max-width: 760px) and (orientation: portrait)";

function OpeningFilm({ covered }: { covered: boolean }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    if (!video || covered) return;
    const portrait = matchMedia(portraitQuery);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }).connection;
    let visible = false;
    const update = () => {
      if (reduced.matches || connection?.saveData) {
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      const film = portrait.matches ? openingFilms.portrait : openingFilms.landscape;
      if (video.getAttribute("src") !== film.video) video.src = film.video;
      video.setAttribute("aria-label", film.description);
      if (!video.ended) void video.play().catch(() => {});
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      update();
    }, { threshold: 0.15 });
    observer.observe(video);
    portrait.addEventListener("change", update);
    reduced.addEventListener("change", update);
    connection?.addEventListener?.("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      video.pause();
      observer.disconnect();
      portrait.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
      connection?.removeEventListener?.("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [covered]);

  return (
    <div className="opening-film" aria-hidden={covered || undefined}>
      <picture>
        <source media={portraitQuery} srcSet={openingFilms.portrait.poster} />
        <Image unoptimized src={openingFilms.landscape.poster} width={1276} height={718}
          fetchPriority="high" loading="eager" alt="A sunlit table at Jaman in Udaipur" />
      </picture>
      <video ref={player} preload="none" muted playsInline disablePictureInPicture
        aria-label={openingFilms.landscape.label}
        onPlaying={event => { event.currentTarget.dataset.playing = "true"; }}
        onEmptied={event => { delete event.currentTarget.dataset.playing; }}
        onError={event => { delete event.currentTarget.dataset.playing; }} />
    </div>
  );
}

export function EntryVisual() {
  const picture = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState<"Courtyard" | "Entrance" | null>(null);
  const [pastOpening, setPastOpening] = useState(false);
  const entrance = choice ? choice === "Entrance" : pastOpening;

  useEffect(() => {
    const section = picture.current?.closest("section");
    if (!section || choice !== null) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPastOpening(!reduced.matches && entry.boundingClientRect.top < -section.clientHeight * .1);
      }
    }, { threshold: [0, .88, .95, 1], rootMargin: "0px 0px 100% 0px" });
    const refresh = () => { observer.unobserve(section); observer.observe(section); };
    observer.observe(section);
    reduced.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", refresh);
    };
  }, [choice]);

  return (
    <>
      <div className="entry-picture" id="entry-view" ref={picture}>
        <OpeningFilm covered={entrance} />
        {entrance && <EntryDoors fromScroll={choice === null} />}
      </div>
      <fieldset className="entry-views" aria-controls="entry-view">
        <legend className="sr-only">Choose a view of Jaman</legend>
        {(["Courtyard", "Entrance"] as const).map(view => (
          <label key={view}>
            <input type="radio" name="entry-view" checked={entrance === (view === "Entrance")}
              onClick={() => setChoice(view)} onChange={() => setChoice(view)} />
            <span>{view}</span>
          </label>
        ))}
      </fieldset>
    </>
  );
}

function EntryDoors({ fromScroll }: { fromScroll: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const [showCourtyard, setShowCourtyard] = useState(false);
  useEffect(() => {
    const node = stage.current;
    const section = node?.closest("section");
    if (!node || !section) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let showingCourtyard = false;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const distance = -section.getBoundingClientRect().top / section.offsetHeight;
      const progress = reduced.matches ? 0 : Math.max(0, Math.min(1, (distance - (fromScroll ? .1 : 0)) / .44));
      node.style.setProperty("--swing", (progress * 82).toFixed(2) + "deg");
      node.style.setProperty("--light", Math.min(1, progress * 4).toFixed(3));
      const shouldShow = inView && progress > 0.1;
      if (shouldShow !== showingCourtyard) {
        showingCourtyard = shouldShow;
        setShowCourtyard(shouldShow);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    const observe = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      window.removeEventListener("scroll", schedule);
      if (entry.isIntersecting && !reduced.matches) window.addEventListener("scroll", schedule, { passive: true });
      schedule();
    });
    const refresh = () => { observe.unobserve(node); observe.observe(node); schedule(); };
    observe.observe(node);
    reduced.addEventListener("change", refresh);
    window.addEventListener("resize", schedule);
    paint();
    return () => {
      cancelAnimationFrame(frame);
      observe.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", refresh);
    };
  }, [fromScroll]);

  return (
    <div className="entrance-panorama">
      <div ref={stage} className="entry-door-scene" style={{
        "--wide-entrance": `url("${doorway.entrance}")`,
        "--small-entrance": `url("${doorway.mobileEntrance}")`,
      } as CSSProperties}>
        <picture>
          <source media="(max-width: 760px)" srcSet={doorway.mobileEntrance} />
          <Image unoptimized src={doorway.entrance} width={1920} height={1280} loading="eager" fetchPriority="high" alt="The carved wooden doors at Jaman’s garden entrance in Shobhagpura" className="entry-original" />
        </picture>
        <div className="entry-glimpse" aria-hidden="true" style={{ backgroundImage: `url("${doorway.courtyard}")` }}>
          {showCourtyard && <SilentFilm film={films.welcome} />}
        </div>
        <i className="door-wing wing-left" aria-hidden="true" />
        <i className="door-wing wing-right" aria-hidden="true" />
      </div>
    </div>
  );
}

export function SilentFilm({ film }: { film: Film }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    let visible = false;
    const update = () => {
      if (visible && !document.hidden && !reduced.matches && !saveData) {
        if (!element.hasAttribute("src")) element.src = film.video;
        void element.play().catch(() => {});
      } else {
        element.pause();
        if (reduced.matches && element.hasAttribute("src")) {
          element.removeAttribute("src");
          element.load();
        }
      }
    };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting && entry.intersectionRatio >= 0.2; update(); }, { threshold: 0.2 });
    observer.observe(element);
    reduced.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      element.pause();
      observer.disconnect();
      reduced.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [film.video]);

  return (
    <div className="film-frame" role="group" aria-label={film.label}>
      <video ref={video} poster={film.poster} aria-label={film.description} preload="none" muted loop playsInline disablePictureInPicture />
    </div>
  );
}
