"use client";

import Container from "@/components/common/Container";
import ContactForm from "@/components/contact/ContactForm";
import ContactInformation from "@/components/contact/ContactInformation";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
    const { locale } = useLanguage();

    return (
        <section
            id="contact"
            className="relative scroll-mt-20 overflow-hidden border-t border-border py-20 sm:scroll-mt-24 sm:py-24 lg:py-28 xl:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-48 top-16 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[110px] sm:h-[28rem] sm:w-[28rem] sm:blur-[140px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-64 w-64 rounded-full bg-primary/5 blur-[100px] sm:h-80 sm:w-80 sm:blur-[120px]"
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

                <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-7 xl:grid-cols-[0.85fr_1.15fr]">
                    <ContactInformation locale={locale} />

                    <ContactForm locale={locale} />
                </div>
            </Container>
        </section>
    );
}