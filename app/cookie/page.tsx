"use client";

import { CookiePolicy } from "@openpolicy/react";
import type { CSSProperties } from "react";

const policyTheme = {
  "--op-body-color": "var(--foreground)",
  "--op-heading-color": "var(--foreground)",
} as CSSProperties;

export default function CookiePolicyPage() {
  return (
    <main className="p-4 container mx-auto max-w-xl ">
      <CookiePolicy style={policyTheme} />
    </main>
  );
}