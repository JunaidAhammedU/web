"use client";

import { useEffect, useRef, type RefObject } from "react";

import { revealDefaults } from "@/lib/animations";
import { gsap, registerGsapPlugins } from "@/lib/gsap";

interface UseScrollRevealOptions {
    start?: string;
    y?: number;
    duration?: number;
}

export function useScrollReveal<T extends HTMLElement>(
    options?: UseScrollRevealOptions,
): RefObject<T | null> {
    const elementRef = useRef<T | null>(null);

    useEffect(() => {
        registerGsapPlugins();

        const node = elementRef.current;

        if (!node) {
            return;
        }

        const animation = gsap.fromTo(
            node,
            { autoAlpha: 0, y: options?.y ?? revealDefaults.y },
            {
                autoAlpha: 1,
                y: 0,
                duration: options?.duration ?? revealDefaults.duration,
                ease: revealDefaults.ease,
                scrollTrigger: {
                    trigger: node,
                    start: options?.start ?? revealDefaults.start,
                    once: true,
                },
            },
        );

        return () => {
            animation.scrollTrigger?.kill();
            animation.kill();
        };
    }, [options?.duration, options?.start, options?.y]);

    return elementRef;
}
