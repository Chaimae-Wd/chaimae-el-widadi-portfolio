export const navigationItems = [
    {
        key: "home",
        href: "#home",
    },
    {
        key: "about",
        href: "#about",
    },
    {
        key: "expertise",
        href: "#expertise",
    },
    {
        key: "projects",
        href: "#projects",
    },
    {
        key: "experience",
        href: "#experience",
    },
    {
        key: "certifications",
        href: "#certifications",
    },
] as const;

export type NavigationKey =
    (typeof navigationItems)[number]["key"];