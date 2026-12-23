"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { openingFilms, type Film } from "../content/media";

const portraitQuery = "(max-width: 760px) and (orientation: portrait)";

export function OpeningFilm() {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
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
  }, []);

  return (
    <div className="opening-film">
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
