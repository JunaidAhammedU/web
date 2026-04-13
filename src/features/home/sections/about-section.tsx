"use client";

import { ScrollReveal } from "@/animations/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";

export function AboutSection() {
    return (
        <SectionShell id="about">
            <ScrollReveal className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                    About
                </p>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    Engineered for growth, collaboration, and animation-heavy experiences.
                </h2>
                <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">
                    This starter separates layout, features, animation wrappers, and shared UI to keep
                    complexity low as your portfolio grows. Add new sections as feature modules without
                    touching foundational infrastructure.
                </p>
            </ScrollReveal>
        </SectionShell>
    );
}
