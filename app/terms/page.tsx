"use client";

import { TermsOfService } from "@openpolicy/react";
import type { CSSProperties } from "react";

const policyTheme = {
	"--op-body-color": "var(--foreground)",
	"--op-heading-color": "var(--foreground)",
} as CSSProperties;

export default function TermsPage() {
	return (
		<main className="p-4 container mx-auto max-w-xl">
			<TermsOfService style={policyTheme} />
		</main>
	);
}
