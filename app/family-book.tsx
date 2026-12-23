"use client";

import Image from "next/image";
import { useState } from "react";
import { sections, story } from "../content/homepage";

export function FamilyBook() {
  const [page, setPage] = useState(0);
  const chapter = story[page];

  return (
    <section id="story" className="family-story" aria-labelledby="story-title">
      <div className="family-book">
        <div className="book-spread">
          <header className="book-heading">
            <p className="eyebrow">{sections.story.label}</p>
            <h2 id="story-title">{sections.story.title} <em>{sections.story.emphasis}</em></h2>
          </header>
          <div className="book-prints" key={chapter.image}>
            <figure className="mounted-print main-print">
              <Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 700px) 57vw, (max-width: 1250px) 31vw, 370px" style={{ objectPosition: chapter.position }} />
              <figcaption>{chapter.caption}</figcaption>
            </figure>
            <div className="mounted-print detail-print">
              <Image src={chapter.detail} alt={chapter.detailAlt} fill sizes="(max-width: 700px) 28vw, (max-width: 1250px) 14vw, 165px" />
            </div>
          </div>
          <ol className="book-passages" aria-label="Family story timeline">
            {story.map((item, index) => (
              <li key={item.label} id={`story-passage-${index}`} aria-hidden={page !== index}>
                <h3>{item.label}</h3><p>{item.copy}</p>
              </li>
            ))}
          </ol>
          <div className="book-action"><a className="button button-outline" href="https://jaman.in/about">Discover Our Story</a></div>
        </div>
        <fieldset className="chapter-index">
          <legend className="sr-only">Choose a story chapter</legend>
          {story.map((item, index) => (
            <label key={item.label}>
              <input className="sr-only" type="radio" name="family-chapter" checked={page === index}
                aria-controls={`story-passage-${index}`} onChange={() => setPage(index)} />
              <span className="chapter-selector"><span className="chapter-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{item.label}</span>
            </label>
          ))}
        </fieldset>
      </div>
    </section>
  );
}
