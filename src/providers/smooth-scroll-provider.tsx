"use client";

import Lenis from "lenis";
import {
    createContext,
    useEffect,
    useRef,
    type MutableRefObject,
    type ReactNode,
} from "react";

import { gsap, registerGsapPlugins, ScrollTrigger } from "@/lib/gsap";

export const LenisContext = createContext<MutableRefObject<Lenis | null> | null>(
    null,
);

interface SmoothScrollProviderProps {
    children: ReactNode;
}

export function SmoothScrollProvider({
    children,
}: SmoothScrollProviderProps) {
    const lenisRef = useRef<Lenis | null>(null);

    useEffect(() => {
        registerGsapPlugins();

        const lenis = new Lenis({
            autoRaf: false,
            smoothWheel: true,
            duration: 1.05,
        });

        lenisRef.current = lenis;

        const update = (time: number): void => {
            lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        lenis.on("scroll", ScrollTrigger.update);

        return () => {
            gsap.ticker.remove(update);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}
