// Single source of truth for all site copy. **double asterisks** mark bold scan points.
// No em dashes. Links that do not exist yet are left out, never stubbed.

export type Link = { label: string; href: string };

// Path to a file in public/, or initials when there is no logo file.
export type Logo = string;

export type MotifId =
  | "ge" | "wtc" | "cbml" | "wcc"
  | "surgf" | "chameleon" | "pickleiq" | "turnbyturn"
  | "madhacks" | "adobe" | "mlx";

export type Experience = {
  motif: MotifId;
  org: string;
  logo: Logo;
  role: string;
  dates: string;
  caption: string;
  bullets: string[];
};

export type Project = {
  motif: MotifId;
  name: string;
  affiliation: string;
  description: string;
  proof: string; // shown under the shard
  tech: string[];
  link?: Link; // the whole row opens this; leave out when there is no public page
};

export type Award = {
  motif: MotifId;
  name: string;
  logo: Logo;
  outcome: string;
  dates: string;
  caption: string;
};

export type SkillGroup = { label: string; items: string[] };

// Public address, used for link previews. Change this if the domain changes.
export const siteUrl = "https://aadhib07.vercel.app";

export const email = "aadhi.balaji07@gmail.com";

const github: Link = { label: "github", href: "https://github.com/aadhibalaji" };
const linkedin: Link = { label: "linkedin", href: "https://linkedin.com/in/aadhi07" };
const instagram: Link = { label: "@aadhi.codes", href: "https://instagram.com/aadhi.codes" };

export const intro = {
  name: "aadhitya balaji",
  degree: "cs + data science @ uw–madison ’29",
  bio: [
    "i'm a computer science and data science student at **uw–madison**, graduating in 2029. in summer 2027 i'm joining **ge healthcare** as a software engineering intern.",
    "i've been building **wisconsin tech consulting** from the very beginning and now lead its engineering as **vp of engineering**: technical direction, the systems we recruit and train analysts with, mentoring the engineers coming up behind me. i also do ml research in the **computational biology & ml lab**.",
    "i build where engineering meets the people using it: an ai coach with a commercial pickleball facility, award-winning tools for medical students and designers. part technical, part organizational is my favorite kind of problem. outside of that: aquariums, smooth r&b, and **@aadhi.codes**.",
  ],
  links: [github, linkedin],
};

// Mini logos shown before these bold phrases in the bio and the experience bullets.
export const inlineLogos: Record<string, Logo> = {
  "uw–madison": "/logos/uw.svg",
  "ge healthcare": "/logos/ge.svg",
  "wisconsin tech consulting": "/logos/wtc.png",
  "computational biology & ml lab": "/logos/uw.svg",
  "youtube music's": "/logos/youtube.svg",
};

export const experience: Experience[] = [
  {
    motif: "ge",
    org: "ge healthcare",
    logo: "/logos/ge.svg",
    role: "software engineering intern, incoming",
    dates: "summer 2027",
    caption: "**incoming** · summer 2027",
    bullets: ["joining for **summer 2027** as a software engineering intern"],
  },
  {
    motif: "wtc",
    org: "wisconsin tech consulting",
    logo: "/logos/wtc.png",
    role: "vp of engineering",
    dates: "oct 2026 · present",
    caption: "**building it** from the beginning",
    bullets: [
      "building the org with peers **from the very beginning**, now setting technical direction across client projects",
      "building the **recruitment system** and **analyst training program** that scale how we hire and develop engineers",
      "project lead for **cloud closet**, a client engagement on customer messaging",
    ],
  },
  {
    motif: "cbml",
    org: "computational biology & ml lab",
    logo: "/logos/uw.svg",
    role: "undergraduate researcher",
    dates: "sep 2025 · present",
    caption: "**research** · uw–madison",
    bullets: [
      "**morfea**: a cnn-lstm autoencoder mapping embryo development into learnable trajectories across **700+ time-lapse sequences**",
      "**eeg-to-image challenge team**: explored fourier representations of images for brain decoding, **1st place** in the ml+x brain decoding track",
    ],
  },
  {
    motif: "wcc",
    org: "wisconsin consulting club",
    logo: "/logos/wcc.png",
    role: "analyst, youtube music team",
    dates: "feb · may 2026",
    caption: "**consulting** · client work",
    bullets: [
      "analyzed **5 competitor platforms** and turned findings into mockups and a user journey map that shaped **youtube music's** engagement strategy",
    ],
  },
];

export const projects: Project[] = [
  {
    motif: "surgf",
    name: "surg+f",
    affiliation: "madhacks · databricks prize track winner",
    description: "search surgery videos in plain english and jump to the moment.",
    proof: "i owned the databricks pipeline, including visual question answering and the database, across 50 full-length surgery videos. featured on databricks' project gallery.",
    tech: ["databricks", "python"],
    link: { label: "open databricks gallery", href: "https://students.dbx.community/gallery/surg-f" },
  },
  {
    motif: "chameleon",
    name: "project chameleon",
    affiliation: "adobe university hackathon · top 3, finals in san jose",
    description: "rebuilds one ad design for every size without stretching it.",
    proof: "deterministic plain-python layout engine, no ai inside the engine. across 70 test layouts in 10 real ad sizes, it broke none of the layout rules.",
    tech: ["python"],
    // No public destination, on purpose.
  },
  {
    motif: "pickleiq",
    name: "pickleiq",
    affiliation: "lead software & cloud engineer · apr · oct 2026",
    description: "ai coach that tracks pickleball matches and gives feedback from video.",
    proof: "built with a commercial pickleball facility partner and served from aws.",
    tech: ["aws", "docker", "claude"],
    link: { label: "open github", href: "https://github.com/aadhibalaji/PickleIQ" },
  },
  {
    motif: "turnbyturn",
    name: "turn by turn",
    affiliation: "in progress · dec 2026",
    description: "models a rubik's cube as a graph to find shortest solutions.",
    proof: "from a full-bfs optimal 2x2 solver toward ida* with pattern databases on the 3x3.",
    tech: ["python", "typescript"],
    link: { label: "open github", href: "https://github.com/aadhibalaji/turnbyturn" },
  },
];

export const moreProjects: Link = { label: "more on github", href: github.href };

export const awards: Award[] = [
  {
    motif: "madhacks",
    name: "madhacks",
    logo: "/tech/databricks.svg",
    outcome: "databricks prize track winner",
    dates: "2026",
    caption: "**surg+f** · featured on databricks' gallery",
  },
  {
    motif: "adobe",
    name: "adobe university hackathon",
    logo: "/logos/adobe.svg",
    outcome: "top 3, finals in san jose",
    dates: "2026",
    caption: "**project chameleon** · layout engine",
  },
  {
    motif: "mlx",
    name: "ml+x marathon",
    logo: "/logos/mlx.png",
    outcome: "1st place, brain decoding track",
    dates: "2026",
    caption: "**eeg-to-image** · challenge team",
  },
];

export const skills: SkillGroup[] = [
  { label: "languages", items: ["python", "java", "typescript", "javascript", "sql", "r"] },
  { label: "ml + data", items: ["pytorch", "opencv", "pandas", "numpy", "databricks", "mlflow", "hugging face"] },
  { label: "web", items: ["react", "next.js", "tailwind", "postgres", "firebase", "supabase"] },
  { label: "cloud + tools", items: ["aws", "docker", "git", "claude code", "cursor", "mcp"] },
];

// Icon files in public/tech. Anything not listed (mcp) gets a diamond marker.
export const techIcons: Record<string, string> = {
  python: "python",
  java: "java",
  typescript: "typescript",
  javascript: "javascript",
  sql: "database",
  r: "r",
  pytorch: "pytorch",
  opencv: "opencv",
  pandas: "pandas",
  numpy: "numpy",
  databricks: "databricks",
  mlflow: "mlflow",
  "hugging face": "huggingface",
  react: "react",
  "next.js": "nextdotjs",
  tailwind: "tailwindcss",
  postgres: "postgresql",
  firebase: "firebase",
  supabase: "supabase",
  aws: "aws",
  docker: "docker",
  git: "git",
  claude: "claude",
  "claude code": "claude",
  cursor: "cursor",
};

export const contact = {
  headline: "let's build something",
  line: "always up for talking products, teams, and hard problems at the intersection of the two",
  links: [github, linkedin, instagram],
  footer: "© 2026 aadhitya balaji · last updated dec 2026",
};
