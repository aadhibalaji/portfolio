import {
  awards, contact, email, experience, intro, moreProjects, projects, skills, type Link,
} from "../content";
import { CopyEmail } from "./copy-email";

function Rich({ text }: { text: string }) {
  return text.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));
}

function Links({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <ul>
      {links.map((l) => (
        <li key={l.href}><a href={l.href}>{l.label} ↗</a></li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main>
      <section id="home">
        <p>01 · intro</p>
        <h1>{intro.name}</h1>
        <p>{intro.degree}</p>
        {intro.bio.map((p) => <p key={p}><Rich text={p} /></p>)}
        <CopyEmail email={email} />
        <Links links={intro.links} />
        <p><Rich text={intro.caption} /></p>
      </section>

      <section id="experience">
        <p>02 · experience</p>
        <h2>experience</h2>
        {experience.map((e) => (
          <article key={e.org}>
            <h3>{e.org}</h3>
            <p>{e.role}</p>
            <p>{e.dates}</p>
            <p><Rich text={e.caption} /></p>
            <ul>{e.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}</ul>
          </article>
        ))}
      </section>

      <section id="projects">
        <p>03 · projects</p>
        <h2>projects</h2>
        {projects.map((p) => (
          <article key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.tagline}</p>
            <p>{p.dates}</p>
            <p><Rich text={p.caption} /></p>
            <p><Rich text={p.line} /></p>
            <p>{p.tech.join(", ")}</p>
            <Links links={p.links} />
          </article>
        ))}
        <Links links={[moreProjects]} />
      </section>

      <section id="awards">
        <p>04 · awards</p>
        <h2>awards</h2>
        {awards.map((a) => (
          <article key={a.name}>
            <h3>{a.name}</h3>
            <p>{a.outcome}</p>
            <p>{a.dates}</p>
            <p><Rich text={a.caption} /></p>
          </article>
        ))}
      </section>

      <section id="skills">
        <p>05 · skills</p>
        <h2>skills</h2>
        <dl>
          {skills.map((g) => (
            <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(", ")}</dd></div>
          ))}
        </dl>
      </section>

      <section id="contact">
        <p>06 · contact</p>
        <h2>{contact.headline}</h2>
        <p>{contact.line}</p>
        <CopyEmail email={email} />
        <Links links={contact.links} />
        <footer>{contact.footer}</footer>
      </section>
    </main>
  );
}
