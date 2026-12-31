import {
  awards, bioLogos, contact, email, experience, intro, moreProjects, projects, skills, techIcons,
  type Link, type Logo,
} from "../content";
import { CopyEmail } from "./copy-email";
import { Nav } from "./nav";

function Rich({ text, logos = {} }: { text: string; logos?: Record<string, Logo> }) {
  return text.split("**").map((part, i) => {
    if (i % 2 === 0) return part;
    if (!logos[part]) return <b key={i}>{part}</b>;
    // Keep the logo on the same line as the first word.
    const [first, ...rest] = part.split(" ");
    return (
      <b key={i}>
        <span className="nowrap">
          <span className="mini"><img src={logos[part]} alt="" /></span>
          {first}
        </span>
        {rest.length > 0 && ` ${rest.join(" ")}`}
      </b>
    );
  });
}

function Links({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <ul className="links">
      {links.map((l) => (
        <li key={l.href}><a href={l.href}>{l.label} ↗</a></li>
      ))}
    </ul>
  );
}

function Tile({ logo }: { logo: Logo }) {
  return logo.startsWith("/") ? (
    <span className="tile"><img src={logo} alt="" /></span>
  ) : (
    <span className="tile initials" aria-hidden="true">{logo}</span>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="tech">
      {items.map((name) => (
        <li key={name}>
          {techIcons[name] ? (
            <img src={`/tech/${techIcons[name]}.svg`} alt="" width={16} height={16} />
          ) : (
            <i className="diamond" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}

function Heading({ n, label }: { n: string; label: string }) {
  return (
    <>
      <p className="kick"><span className="num">{n}</span> · {label}</p>
      <h2>{label}</h2>
    </>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section id="home">
          <p className="kick"><span className="num">01</span> · intro</p>
          <h1>{intro.name}</h1>
          <p className="muted">{intro.degree}</p>
          <figure className="hero">
            <div className="shard">
              <img src="/hero-photo.jpg" alt={`portrait of ${intro.name}`} width={560} height={612} />
            </div>
            <span className="vlabel" aria-hidden="true">{intro.name}</span>
            <figcaption><Rich text={intro.caption} /></figcaption>
          </figure>
          {intro.bio.map((p) => <p className="body" key={p}><Rich text={p} logos={bioLogos} /></p>)}
          <div className="actions">
            <CopyEmail email={email} />
            <Links links={intro.links} />
          </div>
        </section>

        <section id="experience">
          <Heading n="02" label="experience" />
          {experience.map((e) => (
            <article className="row" key={e.org}>
              <Tile logo={e.logo} />
              <div>
                <header><h3>{e.org}</h3><span className="muted">{e.dates}</span></header>
                <p className="muted">{e.role}</p>
                <ul className="bullets">{e.bullets.map((b) => <li key={b}><Rich text={b} /></li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="projects">
          <Heading n="03" label="projects" />
          {projects.map((p) => (
            <article className="row" key={p.name}>
              <div>
                <header><h3>{p.name}</h3><span className="muted">{p.dates}</span></header>
                <p className="muted">{p.tagline}</p>
                <p className="body"><Rich text={p.line} /></p>
                <div className="meta"><Tech items={p.tech} /><Links links={p.links} /></div>
              </div>
            </article>
          ))}
          <div className="row"><Links links={[moreProjects]} /></div>
        </section>

        <section id="awards">
          <Heading n="04" label="awards" />
          {awards.map((a) => (
            <article className="row" key={a.name}>
              <Tile logo={a.logo} />
              <div>
                <header><h3>{a.name}</h3><span className="muted">{a.dates}</span></header>
                <p className="outcome">{a.outcome}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="skills">
          <Heading n="05" label="skills" />
          <dl>
            {skills.map((g) => (
              <div key={g.label}><dt>{g.label}</dt><dd><Tech items={g.items} /></dd></div>
            ))}
          </dl>
        </section>

        <section id="contact">
          <p className="kick"><span className="num">06</span> · contact</p>
          <h2 className="big">{contact.headline}</h2>
          <p className="body">{contact.line}</p>
          <div className="actions">
            <CopyEmail email={email} />
            <Links links={contact.links} />
          </div>
          <footer className="muted">{contact.footer}</footer>
        </section>
      </main>
    </>
  );
}
