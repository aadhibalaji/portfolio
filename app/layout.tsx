import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { intro, siteUrl } from "../content";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: intro.name,
  description: intro.degree,
  openGraph: { title: intro.name, description: intro.degree, url: "/", type: "website" },
  twitter: { card: "summary_large_image" },
};

// Runs before first paint: saved choice wins, otherwise follow the system.
const themeScript = `(() => {
  let t; try { t = localStorage.getItem("theme"); } catch {}
  if (t !== "dark" && t !== "light") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <noscript><style>{".bullets[hidden] { display: block; }"}</style></noscript>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
