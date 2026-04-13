"use client";

import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ScrollRevealProps extends PropsWithChildren {
    className?: string;
}

export function ScrollReveal({ children, className }: ScrollRevealProps) {
    const ref = useScrollReveal<HTMLDivElement>();

    return (
        <div ref={ref} className={cn("opacity-0", className)}>
            {children}
        </div>
    );
}
