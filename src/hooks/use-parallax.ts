"use client";

import { useEffect, useRef, type RefObject } from "react";

import { gsap, registerGsapPlugins } from "@/lib/gsap";

interface UseParallaxOptions {
    amount?: number;
}

export function useParallax<T extends HTMLElement>(
    options?: UseParallaxOptions,
): RefObject<T | null> {
    const ref = useRef<T | null>(null);

    useEffect(() => {
        registerGsapPlugins();

        const node = ref.current;

        if (!node) {
            return;
        }

        const tween = gsap.to(node, {
            yPercent: options?.amount ?? -12,
            ease: "none",
            scrollTrigger: {
                trigger: node,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });

        return () => {
            tween.scrollTrigger?.kill();
            tween.kill();
        };
    }, [options?.amount]);

    return ref;
}
