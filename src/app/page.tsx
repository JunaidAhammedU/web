import { AboutSection } from "@/features/home/sections/about-section";
import { ContactSection } from "@/features/home/sections/contact-section";
import { HeroSection } from "@/features/home/sections/hero-section";
import { ProjectsSection } from "@/features/home/sections/projects-section";

export default function HomePage() {
    return (
        <main>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <ContactSection />
        </main>
    );
}
