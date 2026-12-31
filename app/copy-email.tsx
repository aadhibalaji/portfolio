"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("copy my email");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("copied ✓");
    } catch {
      setLabel(email); // clipboard blocked: show the address so it can be copied by hand
      return;
    }
    setTimeout(() => setLabel("copy my email"), 1600);
  }

  return (
    <button type="button" className="copy" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
