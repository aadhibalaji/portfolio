"use client";

import { useId, useState } from "react";
import type { Link, Logo, MotifId } from "../content";
import { motifs } from "./motifs";
import { Shard } from "./shard";
import { Links, Rich, Tech, Tile } from "./ui";

type Row = {
  motif: MotifId;
  title: string;
  dates: string;
  caption: string;
  logo?: Logo;
  sub?: string;
  outcome?: string;
  line?: string;
  bullets?: string[];
  links?: Link[];
  tech?: string[];
};

// Party-menu list: hovering, focusing or tapping a row selects it and switches the shard.
export function Party({ rows }: { rows: Row[] }) {
  const [selected, setSelected] = useState(0);
  const [switched, setSwitched] = useState(false);
  const id = useId();
  const current = rows[selected];

  function select(i: number) {
    if (i === selected) return;
    setSelected(i);
    setSwitched(true);
  }

  return (
    <>
      <div className="preview">
        <figure>
          {/* key remounts the face so the slice replays on every switch */}
          <Shard key={current.motif} className={`b${selected % 4} ${switched ? "slice" : ""}`}>
            {motifs[current.motif]}
          </Shard>
          <figcaption aria-live="polite">
            <span><Rich text={current.caption} /></span>
            {current.tech && <Tech items={current.tech} />}
          </figcaption>
        </figure>
      </div>
      {rows.map((row, i) => (
        <article
          key={row.title}
          className={i === selected ? "row sel" : "row"}
          onMouseEnter={() => select(i)}
          onFocus={() => select(i)}
          onClick={(e) => {
            select(i);
            // Closing a row above can pull this one under the pinned banner.
            const head = e.currentTarget.querySelector(".head");
            requestAnimationFrame(() => head?.scrollIntoView({ block: "nearest" }));
          }}
        >
          <div className="head">
            {row.logo && <Tile logo={row.logo} />}
            <div>
              <header>
                <h3>
                  <button
                    type="button"
                    {...(row.bullets
                      ? { "aria-expanded": i === selected, "aria-controls": `${id}-${i}` }
                      : { "aria-pressed": i === selected })}
                  >
                    <span className="cursor" aria-hidden="true">▶</span>
                    {row.title}
                  </button>
                </h3>
                <span className="muted">{row.dates}</span>
              </header>
              {row.sub && <p className="muted">{row.sub}</p>}
              {row.outcome && <p className="outcome">{row.outcome}</p>}
            </div>
          </div>
          {row.line && <p className="body"><Rich text={row.line} /></p>}
          {row.links && <Links links={row.links} />}
          {row.bullets && (
            <ul className="bullets" id={`${id}-${i}`} hidden={i !== selected}>
              {row.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}
            </ul>
          )}
        </article>
      ))}
    </>
  );
}
