"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

import { fadeUpVariants } from "@/lib/animations";

interface FadeInProps extends HTMLMotionProps<"div"> {
    delay?: number;
}

export function FadeIn({ delay = 0, children, ...props }: FadeInProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUpVariants}
            transition={{ delay }}
            {...props}
        >
            {children}
        </motion.div>
    );
}
