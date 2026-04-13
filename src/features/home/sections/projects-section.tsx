"use client";

import { FadeIn } from "@/animations/fade-in";
import { ScrollReveal } from "@/animations/scroll-reveal";
import { SectionShell } from "@/components/shared/section-shell";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { projectItems } from "@/config/site";

export function ProjectsSection() {
    return (
        <SectionShell id="projects">
            <ScrollReveal className="mb-10 space-y-3">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
                    Projects
                </p>
                <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
                    Example project cards with reusable UI primitives.
                </h2>
            </ScrollReveal>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {projectItems.map((project, index) => (
                    <FadeIn key={project.id} delay={index * 0.08}>
                        <Card className="h-full">
                            <CardHeader>
                                <CardTitle>{project.title}</CardTitle>
                                <CardDescription>{project.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {project.tags.map((tag) => (
                                    <span
                                        key={`${project.id}-${tag}`}
                                        className="rounded-md border border-zinc-200/70 bg-zinc-100 px-2 py-1 text-xs dark:border-zinc-800/70 dark:bg-zinc-800"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </CardContent>
                        </Card>
                    </FadeIn>
                ))}
            </div>
        </SectionShell>
    );
}
