import type { Metadata } from "next";
import { intro } from "../content";

export const metadata: Metadata = { title: intro.name, description: intro.degree };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
