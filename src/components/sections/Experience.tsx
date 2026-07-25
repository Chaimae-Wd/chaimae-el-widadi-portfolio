"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/common/Container";
import JourneyTimeline from "@/components/experience/JourneyTimeline";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";
import { timelineEntries } from "@/data/experience";

export default function Experience() {
    const { locale } = useLanguage();

    return (
        <section
            id="experience"
            className="relative scroll-mt-24 border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 top-32 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[130px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={
                        locale === "fr"
                            ? "Parcours"
                            : "Journey"
                    }
                    title={
                        locale === "fr"
                            ? "Une évolution construite entre systèmes d’information et Data Engineering"
                            : "A journey built around information systems and Data Engineering"
                    }
                    description={
                        locale === "fr"
                            ? "De la formation préparatoire à l’ENSA Khouribga à la conception d’une plateforme Lakehouse industrielle, chaque étape renforce mon projet professionnel."
                            : "From the preparatory program at ENSA Khouribga to the design of an industrial Lakehouse platform, each stage strengthens my professional direction."
                    }
                />

                <div className="mx-auto mt-14 max-w-5xl">
                    <JourneyTimeline
                        entries={timelineEntries}
                        locale={locale}
                    />
                </div>

                <div className="mt-4 flex justify-center">
                    <Link
                        href="/journey"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90"
                    >
                        {locale === "fr"
                            ? "Explorer mon parcours"
                            : "Explore my journey"}

                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </div>
            </Container>
        </section>
    );
}