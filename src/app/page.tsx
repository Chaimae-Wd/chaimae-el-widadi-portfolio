"use client";

import Container from "@/components/common/Container";
import Hero from "@/components/sections/Hero";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function Home() {
  const { locale } = useLanguage();
  const content = translations[locale];

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Hero />

      <section
        id="about"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.about}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.about.title}
          </h2>
        </Container>
      </section>

      <section
        id="expertise"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.expertise}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.expertise.title}
          </h2>
        </Container>
      </section>

      <section
        id="projects"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.projects}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.projects.title}
          </h2>
        </Container>
      </section>

      <section
        id="experience"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.experience}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.experience.title}
          </h2>
        </Container>
      </section>

      <section
        id="certifications"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.certifications}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.certifications.title}
          </h2>
        </Container>
      </section>

      <section
        id="contact"
        className="min-h-[70vh] scroll-mt-24 border-t border-border py-28"
      >
        <Container>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-primary">
            {content.navigation.contact}
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {content.sections.contact.title}
          </h2>
        </Container>
      </section>
    </main>
  );
}