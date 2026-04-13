import type { PropsWithChildren } from "react";

import { cn } from "@/lib/utils";

interface SectionShellProps extends PropsWithChildren {
    id: string;
    className?: string;
}

export function SectionShell({ id, className, children }: SectionShellProps) {
    return (
        <section id={id} className={cn("mx-auto w-full max-w-6xl px-6 py-24", className)}>
            {children}
        </section>
    );
}
