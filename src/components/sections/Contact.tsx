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
            className="relative scroll-mt-24 overflow-hidden border-t border-border py-24 sm:py-28 lg:py-32"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[140px]"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-primary/5 blur-[120px]"
            />

            <Container>
                <SectionHeading
                    eyebrow={
                        locale === "fr"
                            ? "Contact"
                            : "Contact"
                    }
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

                <div className="mt-14 grid items-start gap-7 lg:grid-cols-[0.85fr_1.15fr]">
                    <ContactInformation locale={locale} />

                    <ContactForm locale={locale} />
                </div>
            </Container>
        </section>
    );
}