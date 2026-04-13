"use client";

import dynamic from "next/dynamic";

import { FadeIn } from "@/animations/fade-in";
import { SectionShell } from "@/components/shared/section-shell";
import { Button } from "@/components/ui/button";
import { useLenis } from "@/hooks/use-lenis";
import { useParallax } from "@/hooks/use-parallax";

const R3FReady = dynamic(
    () => import("@/components/shared/r3f-ready").then((mod) => mod.R3FReady),
    {
        ssr: false,
        loading: () => (
            <div className="h-56 w-full animate-pulse rounded-xl border border-zinc-200/60 bg-zinc-100 dark:border-zinc-800/60 dark:bg-zinc-900" />
        ),
    },
);

export function HeroSection() {
    const { scrollTo } = useLenis();
    const parallaxRef = useParallax<HTMLDivElement>({ amount: -8 });

    return (
        <SectionShell id="hero" className="pt-16">
            <FadeIn className="grid gap-10 lg:grid-cols-2 lg:items-center">
                <div className="space-y-6">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                        Portfolio Starter Foundation
                    </p>
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        Build polished animated portfolios with a clean, scalable architecture.
                    </h1>
                    <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
                        Modern Next.js + TypeScript starter with reusable sections, animation hooks,
                        smooth scrolling, and 3D-ready infrastructure.
                    </p>
                    <div className="flex items-center gap-3">
                        <Button onClick={() => scrollTo("#projects")}>View Projects</Button>
                        <Button variant="outline" onClick={() => scrollTo("#contact")}>
                            Contact
                        </Button>
                    </div>
                </div>
                <div ref={parallaxRef}>
                    <R3FReady />
                </div>
            </FadeIn>
        </SectionShell>
    );
}
