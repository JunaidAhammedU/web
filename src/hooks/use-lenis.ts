"use client";

import type Lenis from "lenis";
import { useCallback, useContext } from "react";

import { LenisContext } from "@/providers/smooth-scroll-provider";

export function useLenis() {
    const lenisRef = useContext(LenisContext);

    const scrollTo = useCallback(
        (
            target: string | number | HTMLElement,
            options?: Parameters<Lenis["scrollTo"]>[1],
        ) => {
            lenisRef?.current?.scrollTo(target, options);
        },
        [lenisRef],
    );

    return {
        lenisRef,
        scrollTo,
    };
}
