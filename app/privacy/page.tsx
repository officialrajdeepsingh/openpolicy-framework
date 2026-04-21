"use client";

import { PrivacyPolicy } from "@openpolicy/react";
import type { CSSProperties } from "react";

const policyTheme = {
	"--op-body-color": "var(--foreground)",
	"--op-heading-color": "var(--foreground)",
} as CSSProperties;

export default function PrivacyPage() {
	return (
		<main className="p-4 container mx-auto max-w-xl">
			<PrivacyPolicy style={policyTheme} />
		</main>
	);
}
