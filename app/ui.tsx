import { techIcons, type Link, type Logo } from "../content";

export function Rich({ text, logos = {} }: { text: string; logos?: Record<string, Logo> }) {
  return text.split("**").map((part, i) => {
    if (i % 2 === 0) return part;
    if (!logos[part]) return <b key={i}>{part}</b>;
    // Keep the logo on the same line as the first word.
    const [first, ...rest] = part.split(" ");
    return (
      <b key={i}>
        <span className="nowrap">
          <img className="mini" src={logos[part]} alt="" />
          {first}
        </span>
        {rest.length > 0 && ` ${rest.join(" ")}`}
      </b>
    );
  });
}

export function Links({ links }: { links: Link[] }) {
  if (!links.length) return null;
  return (
    <ul className="links">
      {links.map((l) => (
        <li key={l.href}><a href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></li>
      ))}
    </ul>
  );
}

export function Tile({ logo }: { logo: Logo }) {
  return logo.startsWith("/") ? (
    <img className="tile" src={logo} alt="" />
  ) : (
    <span className="tile initials" aria-hidden="true">{logo}</span>
  );
}

export function Tech({ items }: { items: string[] }) {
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
