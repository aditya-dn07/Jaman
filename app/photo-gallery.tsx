"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useRef, useState } from "react";
import type { GalleryPhoto } from "../content/homepage";

export function PhotoGallery({ photos }: { photos: GalleryPhoto[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  function openPhoto(index: number) {
    setCurrent(index);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    setCurrent(index => index === null ? null : (index + direction + photos.length) % photos.length);
  }

  return (
    <section id="closer-look" className="photo-album" aria-labelledby="album-title">
      <div className="folio">
        <header className="album-heading">
          <h2 id="album-title">A closer look <em>at Jaman</em></h2>
          <button className="button button-outline" type="button" aria-haspopup="dialog" onClick={() => openPhoto(0)}>
            View all {photos.length} photos
          </button>
        </header>
        <div className="album-wall">
          {photos.slice(0, 4).map((item, index) => (
            <button key={item.file} type="button" className="album-tile" aria-label={`Enlarge photo: ${item.caption}`} aria-haspopup="dialog" onClick={() => openPhoto(index)}>
              <Image src={`/media/${item.file}.webp`} alt={item.alt} fill sizes={index === 0 ? "(max-width: 740px) 54vw, (max-width: 1500px) 43vw, 625px" : "(max-width: 740px) 45vw, (max-width: 1500px) 30vw, 420px"} style={{ objectPosition: item.position }} />
              <span className="tile-caption">{item.caption}</span>
              <Maximize2 className="tile-expand" size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="album-title" className="album-dialog"
        onClose={() => setCurrent(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="album-viewer">
          <button type="button" className="viewer-close" aria-label="Close gallery" onClick={() => dialog.current?.close()}><X size={20} aria-hidden="true" /></button>
          {photo && current !== null && <>
            <div className="viewer-image">
              <Image key={photo.file} src={`/media/${photo.file}.webp`} alt={photo.alt} width={photo.width} height={photo.height} loading="eager" sizes="(max-width: 760px) 92vw, 950px" />
            </div>
            <div className="viewer-bar">
              <p aria-live="polite" aria-atomic="true"><span>{current + 1} / {photos.length}</span>{photo.caption}</p>
              <div className="viewer-navigation">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft aria-hidden="true" size={20} /></button>
                <button type="button" aria-label="Next photo" onClick={() => step(1)}><ChevronRight aria-hidden="true" size={20} /></button>
              </div>
            </div>
          </>}
        </div>
      </dialog>
    </section>
  );
}
