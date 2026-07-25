"use client";

import { motion } from "framer-motion";
import {
    CheckCircle2,
    Download,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

import SocialLinks from "@/components/contact/SocialLinks";
import { contactInformation } from "@/data/contact";
import type { Locale } from "@/data/experience";

type ContactInformationProps = {
    locale: Locale;
};

export default function ContactInformation({
    locale,
}: ContactInformationProps) {
    const phoneHref = contactInformation.phone.replace(/\s+/g, "");

    return (
        <motion.article
            initial={{
                opacity: 0,
                x: -24,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            viewport={{
                once: true,
                amount: 0.15,
            }}
            transition={{
                duration: 0.65,
            }}
            className="premium-card relative min-w-0 overflow-hidden rounded-[1.5rem] border border-border bg-surface/50 p-5 backdrop-blur-xl sm:rounded-[2rem] sm:p-7 lg:p-9"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl sm:h-56 sm:w-56"
            />

            <div className="relative min-w-0">
                <div className="flex items-start gap-3">
                    <span className="relative mt-1 flex h-3 w-3 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />

                        <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                    </span>

                    <p className="text-sm font-semibold leading-6 text-primary">
                        {locale === "fr"
                            ? "Disponible pour de nouvelles opportunités"
                            : "Available for new opportunities"}
                    </p>
                </div>

                <h3 className="mt-6 break-words text-2xl font-bold leading-tight text-foreground sm:mt-7 sm:text-3xl">
                    {locale === "fr"
                        ? "Construisons quelque chose d’utile ensemble"
                        : "Let’s build something meaningful together"}
                </h3>

                <p className="mt-4 text-sm leading-7 text-muted-foreground sm:mt-5 sm:text-base sm:leading-8">
                    {contactInformation.availability[locale]}
                </p>

                <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
                    <a
                        href={`mailto:${contactInformation.email}`}
                        className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background/60 p-3.5 transition hover:border-primary/40 sm:gap-4 sm:p-4"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                            <Mail className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs sm:tracking-[0.15em]">
                                Email
                            </p>

                            <p className="mt-1 break-all text-sm font-semibold leading-6 text-foreground transition group-hover:text-primary">
                                {contactInformation.email}
                            </p>
                        </div>
                    </a>

                    <a
                        href={`tel:${phoneHref}`}
                        className="group flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background/60 p-3.5 transition hover:border-primary/40 sm:gap-4 sm:p-4"
                    >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                            <Phone className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs sm:tracking-[0.15em]">
                                {locale === "fr" ? "Téléphone" : "Phone"}
                            </p>

                            <p className="mt-1 break-words text-sm font-semibold leading-6 text-foreground transition group-hover:text-primary">
                                {contactInformation.phone}
                            </p>
                        </div>
                    </a>

                    <div className="flex min-w-0 items-center gap-3 rounded-2xl border border-border bg-background/60 p-3.5 sm:gap-4 sm:p-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary sm:h-11 sm:w-11">
                            <MapPin className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground sm:text-xs sm:tracking-[0.15em]">
                                {locale === "fr" ? "Localisation" : "Location"}
                            </p>

                            <p className="mt-1 break-words text-sm font-semibold leading-6 text-foreground">
                                {contactInformation.location[locale]}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-7 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:mt-8 sm:p-5">
                    <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                        <p className="text-sm leading-7 text-foreground/80">
                            {locale === "fr"
                                ? "Intéressée par les stages, collaborations, projets académiques et opportunités dans les domaines Data, Cloud et systèmes d’information."
                                : "Interested in internships, collaborations, academic projects and opportunities in Data, Cloud and information systems."}
                        </p>
                    </div>
                </div>

                <a
                    href="/cv/Chaimae-El-Widadi-CV.pdf"
                    download
                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3.5 text-center text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary sm:mt-7 sm:px-5"
                >
                    <Download className="h-4 w-4 shrink-0" />

                    <span>
                        {locale === "fr"
                            ? "Télécharger mon CV"
                            : "Download my resume"}
                    </span>
                </a>

                <div className="mt-7 border-t border-border pt-7 sm:mt-8 sm:pt-8">
                    <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:text-xs sm:tracking-[0.18em]">
                        {locale === "fr"
                            ? "Me retrouver en ligne"
                            : "Find me online"}
                    </p>

                    <SocialLinks />
                </div>
            </div>
        </motion.article>
    );
}