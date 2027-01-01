"use client";

import { useEffect, useState } from "react";

const sections = ["home", "experience", "projects", "awards", "skills"];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {} // storage blocked: the toggle still works for this visit
}

export function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    // A section is active while it crosses a line 30% down the viewport.
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -70% 0px" },
    );
    document.querySelectorAll("main section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="sections">
      <div className="tabs">
        {sections.map((id, i) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            <span className="tab-num">0{i + 1} </span>{id}
          </a>
        ))}
        <button type="button" onClick={toggleTheme} aria-label="toggle dark mode">◐</button>
      </div>
    </nav>
  );
}
