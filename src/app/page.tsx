import dynamic from "next/dynamic";

import PageTransition from "@/components/animations/PageTransition";
import Hero from "@/components/sections/Hero";

const About = dynamic(
  () => import("@/components/sections/About"),
  {
    loading: () => <SectionPlaceholder />,
  },
);

const Expertise = dynamic(
  () => import("@/components/sections/Expertise"),
  {
    loading: () => <SectionPlaceholder />,
  },
);

const Projects = dynamic(
  () => import("@/components/sections/Projects"),
  {
    loading: () => <SectionPlaceholder large />,
  },
);

const Experience = dynamic(
  () => import("@/components/sections/Experience"),
  {
    loading: () => <SectionPlaceholder large />,
  },
);

const Contact = dynamic(
  () => import("@/components/sections/Contact"),
  {
    loading: () => <SectionPlaceholder large />,
  },
);

type SectionPlaceholderProps = {
  large?: boolean;
};

function SectionPlaceholder({
  large = false,
}: SectionPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className={
        large
          ? "min-h-[520px] border-t border-border"
          : "min-h-[360px] border-t border-border"
      }
    />
  );
}

export default function HomePage() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </PageTransition>
  );
}