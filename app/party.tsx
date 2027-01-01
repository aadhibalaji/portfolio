"use client";

import { useId, useRef, useState, type MouseEvent } from "react";
import { inlineLogos, type Link, type Logo, type MotifId } from "../content";
import { motifs } from "./motifs";
import { Shard } from "./shard";
import { Rich, Tech, Tile } from "./ui";

type Row = {
  motif: MotifId;
  title: string;
  caption: string;
  dates?: string;
  logo?: Logo;
  sub?: string;
  outcome?: string;
  description?: string;
  tech?: string[];
  link?: Link;
  bullets?: string[];
};

// Party-menu list: hovering, focusing or tapping a row selects it and switches the shard.
// A row with a link is one big link. On touch the first tap only selects it.
export function Party({ rows }: { rows: Row[] }) {
  const [selected, setSelected] = useState(0);
  const [switched, setSwitched] = useState(false);
  const selectOnly = useRef(false);
  const id = useId();
  const current = rows[selected];

  function select(i: number) {
    if (i === selected) return;
    setSelected(i);
    setSwitched(true);
  }

  function onClick(e: MouseEvent<HTMLElement>, i: number) {
    // detail is 0 for keyboard clicks, so Enter always opens.
    if (selectOnly.current && e.detail > 0) e.preventDefault();
    select(i);
    // Closing a row above can pull this one under the pinned banner.
    const head = e.currentTarget.querySelector(".head");
    requestAnimationFrame(() => head?.scrollIntoView({ block: "nearest" }));
  }

  return (
    <>
      <div className="preview">
        <figure>
          {/* key remounts the face so the slice replays on every switch */}
          <Shard key={current.motif} className={`b${selected % 4} ${switched ? "slice" : ""}`}>
            {motifs[current.motif]}
          </Shard>
          {/* Captions are stacked so the tallest one sets the height and rows never jump. */}
          <figcaption aria-live="polite">
            {rows.map((row, i) => (
              <span key={row.title} className={i === selected ? "on" : undefined}>
                <Rich text={row.caption} />
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
      {rows.map((row, i) => {
        const title = (
          <>
            <span className="cursor" aria-hidden="true">▶</span>
            {row.title}
          </>
        );
        const content = (
          <>
            <div className="head">
              {row.logo && <Tile logo={row.logo} />}
              <div>
                <header>
                  <h3>
                    {row.link ? (
                      <>{title}<span className="arrow" aria-hidden="true">↗</span></>
                    ) : (
                      <button
                        type="button"
                        {...(row.bullets
                          ? { "aria-expanded": i === selected, "aria-controls": `${id}-${i}` }
                          : { "aria-pressed": i === selected })}
                      >
                        {title}
                      </button>
                    )}
                  </h3>
                  {row.dates && <span className="muted">{row.dates}</span>}
                </header>
                {row.sub && <p className="muted">{row.sub}</p>}
                {row.outcome && <p className="outcome">{row.outcome}</p>}
              </div>
            </div>
            {row.description && <p className="body">{row.description}</p>}
            {row.tech && (
              <div className="meta">
                <Tech items={row.tech} />
                {row.link && <span className="open">{row.link.label} ↗</span>}
              </div>
            )}
            {row.bullets && (
              <ul className="bullets" id={`${id}-${i}`} hidden={i !== selected}>
                {row.bullets.map((b) => <li key={b}><Rich text={b} logos={inlineLogos} /></li>)}
              </ul>
            )}
          </>
        );
        return (
          <article
            key={row.title}
            className={i === selected ? "row sel" : "row"}
            onMouseEnter={() => select(i)}
            onFocus={() => select(i)}
            // Decided before the tap's own focus and hover events change the selection.
            // A tap on the arrow always opens.
            onPointerDown={(e) => {
              const onArrow = (e.target as Element).closest(".arrow");
              selectOnly.current = e.pointerType !== "mouse" && i !== selected && !onArrow;
            }}
            onClick={(e) => onClick(e, i)}
          >
            {row.link ? (
              <a className="row-link" href={row.link.href} target="_blank" rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              content
            )}
          </article>
        );
      })}
    </>
  );
}
