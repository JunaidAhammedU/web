"use client";

import { navItems, siteConfig } from "@/config/site";
import { useLenis } from "@/hooks/use-lenis";

import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Navbar() {
    const { scrollTo } = useLenis();

    return (
        <header className="sticky top-0 z-50 border-b border-zinc-200/60 bg-white/80 backdrop-blur-lg dark:border-zinc-800/60 dark:bg-zinc-950/80">
            <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
                <button
                    className="text-sm font-semibold tracking-wide"
                    onClick={() => scrollTo("#hero")}
                >
                    {siteConfig.name}
                </button>
                <nav className="flex items-center gap-2">
                    {navItems.map((item) => (
                        <button
                            key={item.href}
                            className="rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                            onClick={() => scrollTo(item.href)}
                        >
                            {item.label}
                        </button>
                    ))}
                    <ThemeToggle />
                </nav>
            </div>
        </header>
    );
}
