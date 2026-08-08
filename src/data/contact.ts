export type ContactSocial = {
    name: string;
    href: string;
    username: string;
};

export const contactInformation = {
    email: "chaimaeelwidadi@gmail.com",

    phone: "+212 7 12 16 82 18",

    location: {
        fr: "Khouribga, Maroc",
        en: "Khouribga, Morocco",
    },

    availability: {
        fr: "Disponible pour des opportunités en Data Engineering, Cloud, Big Data et systèmes d’information.",
        en: "Available for opportunities in Data Engineering, Cloud, Big Data and information systems.",
    },
};

export const contactSocials: ContactSocial[] = [
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/chaimae-el-widadi-ab8b01309?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
        username: "chaimae-el-widadi",
    },
    {
        name: "GitHub",
        href: "https://github.com/Chaimae-Wd",
        username: "Chaimae-Wd",
    },
    {
        name: "Email",
        href: "mailto:chaimaeelwidadi@gmail.com",
        username: "chaimaeelwidadi@gmail.com",
    },
];