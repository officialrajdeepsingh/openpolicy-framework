import { NavBar } from "@/lib/navs";
import { DarkModeToggle } from "./DarkModeToggle";
import { Button } from "./ui/button";
import Link from "next/link";

export function Header() {
    return (
        <header className="border-b border-gray-200 dark:border-gray-800  transition-colors">
            <div className="container p-4 h-20 mx-auto flex justify-between flex-row items-center gap-6 text-center sm:items-start sm:text-left">
                <nav className="flex items-center gap-6 flex-1">
                    {
                        NavBar.map((item) => (
                            <Button key={item.key} asChild variant="link" size="sm" className="rounded-sm px-2 md:px-3 lg:px-4">
                                <Link  href={item.href}>
                                    {item.name}
                                </Link>
                            </Button>
                        ))
                    }
                </nav>
                <DarkModeToggle />
            </div>
        </header>
    )
}