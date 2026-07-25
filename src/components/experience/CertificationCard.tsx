"use client";

import { motion } from "framer-motion";
import {
    Award,
    ExternalLink,
    Fingerprint,
} from "lucide-react";

import type {
    Certification,
    Locale,
} from "@/data/experience";

type CertificationCardProps = {
    certification: Certification;
    locale: Locale;
    index: number;
};

export default function CertificationCard({
    certification,
    locale,
    index,
}: CertificationCardProps) {
    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 20,
            }}
            whileInView={{
                opacity: 1,
                y: 0,
            }}
            viewport={{
                once: true,
                amount: 0.2,
            }}
            transition={{
                duration: 0.5,
                delay: index * 0.08,
            }}
            className="group flex h-full flex-col rounded-[1.75rem] border border-border bg-surface/50 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
        >
            <div className="flex items-start justify-between gap-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Award className="h-6 w-6" />
                </div>

                <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                    {certification.year}
                </span>
            </div>

            <h3 className="mt-6 text-lg font-semibold text-foreground">
                {certification.name}
            </h3>

            <p className="mt-2 text-sm font-medium text-primary">
                {certification.issuer}
            </p>

            {certification.expiration && (
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                    {certification.expiration[locale]}
                </p>
            )}

            <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                {certification.description[locale]}
            </p>

            {certification.credentialId && (
                <div className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-background/60 p-3">
                    <Fingerprint className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                            {locale === "fr"
                                ? "Identifiant"
                                : "Credential ID"}
                        </p>

                        <p className="mt-1 break-all font-mono text-xs text-foreground/80">
                            {certification.credentialId}
                        </p>
                    </div>
                </div>
            )}

            {certification.credentialUrl && (
                <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                    {locale === "fr"
                        ? "Voir le certificat"
                        : "View credential"}

                    <ExternalLink className="h-4 w-4" />
                </a>
            )}
        </motion.article>
    );
}