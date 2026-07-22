"use client";

import { ArrowRight, Database, Network, ServerCog } from "lucide-react";

import Container from "@/components/common/Container";
import LanguageToggle from "@/components/controls/LanguageToggle";
import ThemeToggle from "@/components/controls/ThemeToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import { translations } from "@/data/translations";

export default function Home() {
  const { locale } = useLanguage();
  const content = translations[locale];

  const expertise = [
    {
      title: locale === "fr" ? "Systèmes d’information" : "Information Systems",
      description:
        locale === "fr"
          ? "Conception, gouvernance et transformation numérique."
          : "Design, governance and digital transformation.",
      icon: Network,
    },
    {
      title: "Data Engineering",
      description:
        locale === "fr"
          ? "Pipelines batch et streaming, traitement et qualité des données."
          : "Batch and streaming pipelines, processing and data quality.",
      icon: Database,
    },
    {
      title: "Cloud & Big Data",
      description:
        locale === "fr"
          ? "Architectures modernes, distribuées et évolutives."
          : "Modern, distributed and scalable architectures.",
      icon: ServerCog,
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden">
      <Container className="py-8 sm:py-12">
        <header className="flex items-center justify-between gap-4">
          <a
            href="#"
            className="group inline-flex items-center gap-3"
            aria-label="Accueil — Chaimae El Widadi"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 font-mono text-sm font-bold text-primary shadow-lg shadow-primary/10">
              CE
            </span>

            <span className="hidden sm:block">
              <span className="block text-sm font-semibold text-foreground">
                Chaimae El Widadi
              </span>

              <span className="block text-xs text-muted-foreground">
                Information Systems & Data
              </span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </header>

        <section className="flex min-h-[calc(100vh-9rem)] items-center py-20">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-2 text-sm font-medium text-success">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                </span>

                {content.hero.eyebrow}
              </div>

              <p className="mb-4 text-base font-medium text-muted-foreground sm:text-lg">
                {content.hero.greeting}
              </p>

              <h1 className="max-w-4xl text-5xl font-bold tracking-[-0.045em] text-foreground sm:text-6xl lg:text-7xl">
                <span className="text-gradient">
                  {content.hero.name}
                </span>
              </h1>

              <h2 className="mt-6 max-w-3xl text-2xl font-semibold leading-tight text-foreground sm:text-3xl lg:text-4xl">
                {content.hero.title}
              </h2>

              <p className="mt-5 font-mono text-sm font-medium text-primary sm:text-base">
                {content.hero.specialties}
              </p>

              <p className="mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
                {content.hero.description}
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#projects"
                  className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  {content.hero.projectsButton}

                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-border bg-surface px-6 text-sm font-semibold text-foreground backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated"
                >
                  {content.hero.contactButton}
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-8 -z-10 rounded-full bg-primary/10 blur-3xl" />

              <div className="glass-card rounded-[2rem] p-5 sm:p-7">
                <div className="mb-6 flex items-center justify-between border-b border-border pb-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
                      Engineering Profile
                    </p>

                    <p className="mt-2 text-lg font-semibold text-foreground">
                      Core Expertise
                    </p>
                  </div>

                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                    <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                    <span className="h-2.5 w-2.5 rounded-full bg-success" />
                  </div>
                </div>

                <div className="space-y-3">
                  {expertise.map((item, index) => {
                    const Icon = item.icon;

                    return (
                      <article
                        key={item.title}
                        className="group rounded-2xl border border-border bg-background/45 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface-elevated"
                      >
                        <div className="flex gap-4">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          </div>

                          <div>
                            <p className="mb-1 font-mono text-xs text-muted-foreground">
                              0{index + 1}
                            </p>

                            <h3 className="font-semibold text-foreground">
                              {item.title}
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}