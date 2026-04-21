"use client";
import { useCookies } from "@openpolicy/react";
import { Button } from "./ui/button";

export function Banner() {
    const { route, acceptAll, acceptNecessary, setRoute } = useCookies();
    if (route !== "cookie") return null;
    return (
        <div className="w-fill flex justify-center gap-4 items-center bg-accent p-4">
            <p className="text-accent-foreground">We use cookies to improve your experience.</p>
            <div className="flex gap-3.5">
                <Button onClick={acceptAll}>Accept all</Button>
                <Button onClick={acceptNecessary}>Accept necessary only</Button>
                <Button onClick={() => setRoute("preferences")}>Preferences</Button>
            </div>
        </div>
    );
}