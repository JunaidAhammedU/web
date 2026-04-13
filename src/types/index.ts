export type SectionId = "hero" | "about" | "projects" | "contact";

export interface NavItem {
    label: string;
    href: `#${SectionId}`;
}

export interface ProjectItem {
    id: string;
    title: string;
    description: string;
    tags: string[];
}
