"use client";

import Image from "next/image";
import {
    BriefcaseBusiness,
    CheckCircle2,
    Clock3,
    Download,
    ExternalLink,
    Globe2,
    GraduationCap,
    Languages,
    Mail,
    MapPin,
    MessageCircleMore,
    MonitorSmartphone,
    Phone,
    Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import SocialLinks from "@/components/contact/SocialLinks";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";
import { contactInformation } from "@/data/contact";

export default function Contact() {
    const { locale } = useLanguage();

    const availability = [
        {
            fr: "Stage PFA",
            en: "PFA internship",
        },
        {
            fr: "Collaboration technique",
            en: "Technical collaboration",
        },
        {
            fr: "Projets Data Engineering",
            en: "Data Engineering projects",
        },
        {
            fr: "Cloud & Big Data",
            en: "Cloud & Big Data",
        },
        {
            fr: "Systèmes d’information",
            en: "Information systems",
        },
        {
            fr: "Développement web",
            en: "Web development",
        },
    ];

    const profileDetails = [
        {
            icon: Clock3,
            label:
                locale === "fr"
                    ? "Temps de réponse"
                    : "Response time",
            value:
                locale === "fr"
                    ? "Généralement sous 24 heures"
                    : "Usually within 24 hours",
        },
        {
            icon: MapPin,
            label:
                locale === "fr"
                    ? "Localisation"
                    : "Location",
            value:
                locale === "fr"
                    ? "Khouribga, Maroc"
                    : "Khouribga, Morocco",
        },
        {
            icon: MonitorSmartphone,
            label:
                locale === "fr"
                    ? "Modalités"
                    : "Work preferences",
            value:
                locale === "fr"
                    ? "Présentiel, hybride ou à distance"
                    : "On-site, hybrid or remote",
        },
        {
            icon: Languages,
            label:
                locale === "fr"
                    ? "Langues"
                    : "Languages",
            value:
                locale === "fr"
                    ? "Français • Anglais"
                    : "French • English",
        },
    ];

    return (
        <section
            id="contact"
            className="relative scroll-mt-24 overflow-hidden border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-20 -z-10 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-[150px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-secondary/5 blur-[130px]"
            />

            <Container>
                <SectionHeading
                    eyebrow="Contact"
                    title={
                        locale === "fr"
                            ? "Transformons une idée en solution concrète"
                            : "Let’s turn an idea into a real solution"
                    }
                    description={
                        locale === "fr"
                            ? "Vous avez une opportunité, un projet, une collaboration ou simplement une question ? N’hésitez pas à me contacter."
                            : "Have an opportunity, project, collaboration or simply a question? Feel free to contact me."
                    }
                />

                <div className="mt-14 grid items-start gap-7 lg:grid-cols-[0.92fr_1.08fr] xl:gap-9">
                    {/* Colonne gauche : profil et disponibilité */}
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
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/50 p-5 backdrop-blur-xl sm:p-7"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-secondary/10 blur-3xl"
                        />

                        <div className="relative">
                            <div className="relative overflow-hidden rounded-[1.6rem] border border-primary/20 bg-background">
                                <div className="relative aspect-[4/3.9] sm:aspect-[4/3.8] lg:aspect-[4/4.1]">
                                    <Image
                                        src="/images/profile/chaimae-profile.jpeg"
                                        alt={
                                            locale === "fr"
                                                ? "Portrait professionnel de Chaimae El Widadi"
                                                : "Professional portrait of Chaimae El Widadi"
                                        }
                                        fill
                                        className="object-cover object-[center_15%]"
                                        sizes="(max-width: 1024px) 100vw, 40vw"
                                    />

                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

                                    <div className="absolute left-4 top-4">
                                        <div className="inline-flex items-center gap-2 rounded-full border border-success/25 bg-background/80 px-3.5 py-2 text-xs font-semibold text-success shadow-lg backdrop-blur-xl">
                                            <span className="relative flex h-2.5 w-2.5">
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />

                                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                                            </span>

                                            {locale === "fr"
                                                ? "Ouverte aux opportunités"
                                                : "Open to opportunities"}
                                        </div>
                                    </div>
                                </div>

                                <div className="relative -mt-20 bg-gradient-to-t from-background via-background/95 to-transparent px-5 pb-6 pt-24 sm:px-6">
                                    <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                        Chaimae El Widadi
                                    </p>

                                    <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-primary">
                                        <GraduationCap className="h-4 w-4" />

                                        <span>
                                            {locale === "fr"
                                                ? "Étudiante ingénieure MGSI"
                                                : "MGSI Engineering Student"}
                                        </span>
                                    </div>

                                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                        {locale === "fr"
                                            ? "Data Engineering • Cloud • Systèmes d’information"
                                            : "Data Engineering • Cloud • Information Systems"}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6">
                                <div className="flex items-center gap-3">
                                    <Sparkles className="h-5 w-5 text-primary" />

                                    <h3 className="text-lg font-semibold text-foreground">
                                        {locale === "fr"
                                            ? "Disponible pour"
                                            : "Available for"}
                                    </h3>
                                </div>

                                <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                                    {availability.map((item) => (
                                        <div
                                            key={item.fr}
                                            className="flex items-center gap-3 rounded-xl border border-border bg-background/50 px-3.5 py-3 transition hover:border-primary/35 hover:bg-primary/5"
                                        >
                                            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />

                                            <span className="text-sm font-medium text-foreground/85">
                                                {item[locale]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-3">
                                {profileDetails.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className="rounded-2xl border border-border bg-background/45 p-4"
                                        >
                                            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                                                <Icon className="h-4 w-4" />
                                            </div>

                                            <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                                                {item.label}
                                            </p>

                                            <p className="mt-1 text-sm font-semibold leading-6 text-foreground">
                                                {item.value}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.article>

                    {/* Colonne droite : coordonnées et réseaux */}
                    <motion.article
                        initial={{
                            opacity: 0,
                            x: 24,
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
                            delay: 0.08,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative overflow-hidden rounded-[2rem] border border-border bg-surface/50 p-6 backdrop-blur-xl sm:p-8 lg:p-9"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl"
                        />

                        <div className="relative">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                                    <MessageCircleMore className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                                        {locale === "fr"
                                            ? "Échangeons"
                                            : "Let’s connect"}
                                    </p>

                                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                                        {locale === "fr"
                                            ? "Construisons quelque chose d’utile ensemble"
                                            : "Let’s build something meaningful together"}
                                    </h3>

                                    <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
                                        {locale === "fr"
                                            ? "Je suis disponible pour échanger autour d’une opportunité, d’un projet ou d’une collaboration dans les domaines du Data Engineering, du Cloud et des systèmes d’information."
                                            : "I am available to discuss opportunities, projects and collaborations related to Data Engineering, Cloud and information systems."}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-8 space-y-3">
                                <a
                                    href={`mailto:${contactInformation.email}`}
                                    className="group flex items-center gap-4 rounded-2xl border border-border bg-background/55 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Mail className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                            Email
                                        </p>

                                        <p className="mt-1 break-all text-sm font-semibold text-foreground transition group-hover:text-primary">
                                            {contactInformation.email}
                                        </p>
                                    </div>

                                    <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                                </a>

                                <a
                                    href={`tel:${contactInformation.phone.replace(
                                        /\s/g,
                                        "",
                                    )}`}
                                    className="group flex items-center gap-4 rounded-2xl border border-border bg-background/55 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/5"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <Phone className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                            {locale === "fr"
                                                ? "Téléphone"
                                                : "Phone"}
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-foreground transition group-hover:text-primary">
                                            {contactInformation.phone}
                                        </p>
                                    </div>

                                    <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:text-primary" />
                                </a>

                                <div className="flex items-center gap-4 rounded-2xl border border-border bg-background/55 p-4">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                        <MapPin className="h-5 w-5" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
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

                            <div className="mt-6 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                                <div className="flex items-start gap-3">
                                    <BriefcaseBusiness className="mt-0.5 h-5 w-5 shrink-0 text-primary" />

                                    <div>
                                        <p className="text-sm font-semibold text-foreground">
                                            {locale === "fr"
                                                ? "Profil orienté ingénierie"
                                                : "Engineering-focused profile"}
                                        </p>

                                        <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                            {locale === "fr"
                                                ? "Formation MGSI, spécialisation progressive en Data Engineering et intérêt pour le Cloud, la gouvernance et les systèmes d’information."
                                                : "MGSI background with a growing specialization in Data Engineering and a strong interest in Cloud, governance and information systems."}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <a
                                href="/resume/Chaimae-El-Widadi-CV.pdf"
                                download
                                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-semibold text-primary-foreground transition duration-300 hover:-translate-y-0.5 hover:opacity-90 hover:shadow-xl"
                            >
                                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />

                                {locale === "fr"
                                    ? "Télécharger mon CV"
                                    : "Download my resume"}
                            </a>

                            <div className="mt-8 border-t border-border pt-7">
                                <div className="flex items-center gap-3">
                                    <Globe2 className="h-4 w-4 text-primary" />

                                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                                        {locale === "fr"
                                            ? "Me retrouver en ligne"
                                            : "Find me online"}
                                    </p>
                                </div>

                                <div className="mt-5">
                                    <SocialLinks />
                                </div>
                            </div>
                        </div>
                    </motion.article>
                </div>
            </Container>
        </section>
    );
}