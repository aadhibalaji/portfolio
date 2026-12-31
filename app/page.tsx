import {
  awards, bioLogos, contact, email, experience, intro, moreProjects, projects, skills,
} from "../content";
import { CopyEmail } from "./copy-email";
import { Nav } from "./nav";
import { Party } from "./party";
import { Shard } from "./shard";
import { Links, Rich, Tech } from "./ui";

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
            <Shard>
              <img src="/hero-photo.jpg" alt={`portrait of ${intro.name}`} width={560} height={612} />
            </Shard>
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
          <Party
            rows={experience.map((e) => ({ ...e, title: e.org, sub: e.role }))}
          />
        </section>

        <section id="projects">
          <Heading n="03" label="projects" />
          <Party
            rows={projects.map((p) => ({ ...p, title: p.name, sub: p.tagline }))}
          />
          <div className="more"><Links links={[moreProjects]} /></div>
        </section>

        <section id="awards">
          <Heading n="04" label="awards" />
          <Party rows={awards.map((a) => ({ ...a, title: a.name }))} />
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
