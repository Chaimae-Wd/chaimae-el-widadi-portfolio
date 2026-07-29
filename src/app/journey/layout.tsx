import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    title: "Parcours, formation et certifications",

    description:
        "Découvrez le parcours académique et professionnel de Chaimae El Widadi, étudiante ingénieure en systèmes d’information orientée Data Engineering, Cloud, Big Data et intelligence artificielle.",

    alternates: {
        canonical: "/journey",
    },

    openGraph: {
        type: "profile",
        url: `${siteConfig.url}/journey`,
        title: `Parcours et expérience | ${siteConfig.name}`,
        description:
            "Formation en ingénierie des systèmes d’information, projets Data Engineering, expérience professionnelle, certifications et compétences linguistiques.",
        siteName: `${siteConfig.name} Portfolio`,
        locale: "fr_FR",
    },

    twitter: {
        card: "summary_large_image",
        title: `Parcours et expérience | ${siteConfig.name}`,
        description:
            "Découvrez mon parcours en ingénierie des systèmes d’information, Data Engineering, Cloud, Big Data et IA.",
    },

    keywords: [
        "Chaimae El Widadi",
        "parcours ingénieur",
        "ENSA Khouribga",
        "Management et Gouvernance des Systèmes d’Information",
        "Data Engineering",
        "Cloud",
        "Big Data",
        "intelligence artificielle",
        "certifications",
        "stage Data Engineering",
    ],

    robots: {
        index: true,
        follow: true,
    },
};

type JourneyLayoutProps = Readonly<{
    children: React.ReactNode;
}>;

export default function JourneyLayout({
    children,
}: JourneyLayoutProps) {
    return children;
}