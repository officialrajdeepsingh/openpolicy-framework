"use client";

import { OpenPolicy } from "@openpolicy/react";
import type { ReactNode } from "react";
import openpolicy from "@/lib/openpolicy";
import { CookieBanner, CookiePreferences } from "./ui/openpolicy/cookie-banner";

export function OpenPolicyProvider({ children }: { children: ReactNode }) {
	return (
		<OpenPolicy config={openpolicy}>
			{children}
			<CookieBanner />
			<CookiePreferences />
		</OpenPolicy>
	);
}