export const navigationItems = [
    {
        key: "home",
        href: "/#home",
    },
    {
        key: "about",
        href: "/#about",
    },
    {
        key: "expertise",
        href: "/#expertise",
    },
    {
        key: "projects",
        href: "/#projects",
    },
    {
        key: "experience",
        href: "/#experience",
    },
    {
        key: "certifications",
        href: "/journey#certifications",
    },
    {
        key: "contact",
        href: "/#contact",
    },
] as const;

export type NavigationItem =
    (typeof navigationItems)[number];

export type NavigationKey =
    NavigationItem["key"];



