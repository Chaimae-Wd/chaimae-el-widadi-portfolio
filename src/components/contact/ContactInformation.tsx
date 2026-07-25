"use client";

import {
    CheckCircle2,
    Download,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";
import { motion } from "framer-motion";

import SocialLinks from "@/components/contact/SocialLinks";
import { contactInformation } from "@/data/contact";
import type { Locale } from "@/data/experience";

type ContactInformationProps = {
    locale: Locale;
};

export default function ContactInformation({
    locale,
}: ContactInformationProps) {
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
            className="premium-card relative overflow-hidden rounded-[2rem] border border-border bg-surface/50 p-7 backdrop-blur-xl sm:p-9"        >
            <div
                aria-hidden="true"
                className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
            />

            <div className="relative">
                <div className="flex items-center gap-3">
                    <span className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />

                        <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
                    </span>

                    <p className="text-sm font-semibold text-primary">
                        {locale === "fr"
                            ? "Disponible pour de nouvelles opportunités"
                            : "Available for new opportunities"}
                    </p>
                </div>

                <h3 className="mt-7 text-2xl font-bold text-foreground sm:text-3xl">
                    {locale === "fr"
                        ? "Construisons quelque chose d’utile ensemble"
                        : "Let’s build something meaningful together"}
                </h3>

                <p className="mt-5 leading-8 text-muted-foreground">
                    {contactInformation.availability[locale]}
                </p>

                <div className="mt-8 space-y-4">
                    <a
                        href={`mailto:${contactInformation.email}`}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition hover:border-primary/40"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Mail className="h-5 w-5" />
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                                Email
                            </p>

                            <p className="mt-1 break-all text-sm font-semibold text-foreground group-hover:text-primary">
                                {contactInformation.email}
                            </p>
                        </div>
                    </a>

                    <a
                        href="tel:+212712168218"
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition hover:border-primary/40"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Phone className="h-5 w-5" />
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                                {locale === "fr"
                                    ? "Téléphone"
                                    : "Phone"}
                            </p>

                            <p className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary">
                                {contactInformation.phone}
                            </p>
                        </div>
                    </a>

                    <div className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <MapPin className="h-5 w-5" />
                        </div>

                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                                {locale === "fr"
                                    ? "Localisation"
                                    : "Location"}
                            </p>

                            <p className="mt-1 text-sm font-semibold text-foreground">
                                {contactInformation.location[locale]}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-5">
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
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                    <Download className="h-4 w-4" />

                    {locale === "fr"
                        ? "Télécharger mon CV"
                        : "Download my resume"}
                </a>

                <div className="mt-8 border-t border-border pt-8">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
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