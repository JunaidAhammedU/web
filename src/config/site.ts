import type { NavItem, ProjectItem } from "@/types";

export const siteConfig = {
    name: "Junaid Portfolio",
    description: "Scalable animated portfolio starter built with Next.js.",
};

export const navItems: NavItem[] = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export const projectItems: ProjectItem[] = [
    {
        id: "project-1",
        title: "Animated Product Showcase",
        description:
            "A performant section architecture with reusable motion wrappers and GSAP timelines.",
        tags: ["Next.js", "Framer Motion", "GSAP"],
    },
    {
        id: "project-2",
        title: "Interactive Landing Experience",
        description:
            "Smooth-scrolling hero with parallax patterns and a modular feature folder setup.",
        tags: ["Lenis", "TypeScript", "Tailwind"],
    },
    {
        id: "project-3",
        title: "3D-Ready Creative Template",
        description:
            "A clean starter that can scale into React Three Fiber scenes and advanced transitions.",
        tags: ["R3F", "Clean Architecture", "Scalable"],
    },
];
