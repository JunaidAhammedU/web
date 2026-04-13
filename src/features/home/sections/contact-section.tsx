"use client";

import { ScrollReveal } from "@/animations/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import { buttonVariants } from "@/components/ui/button";

export function ContactSection() {
    return (
        <SectionShell id="contact" className="pb-32">
            <ScrollReveal className="rounded-2xl border border-zinc-200/70 bg-white/60 p-8 md:p-10 dark:border-zinc-800/70 dark:bg-zinc-900/60">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                    Contact
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                    Let’s build your next animated web experience.
                </h2>
                <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
                    Plug in your email service or form backend here. This section is intentionally minimal,
                    typed, and modular for extension.
                </p>
                <div className="mt-8">
                    <a
                        className={buttonVariants({ variant: "default" })}
                        href="mailto:hello@example.com"
                    >
                        hello@example.com
                    </a>
                </div>
            </ScrollReveal>
        </SectionShell>
    );
}
