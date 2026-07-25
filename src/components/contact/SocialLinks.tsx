"use client";

import {
    ExternalLink,
    Mail,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

import { contactSocials } from "@/data/contact";

const socialIcons = {
    LinkedIn: FaLinkedin,
    GitHub: FaGithub,
    Email: Mail,
};

export default function SocialLinks() {
    return (
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {contactSocials.map((social, index) => {
                const Icon =
                    socialIcons[
                    social.name as keyof typeof socialIcons
                    ];

                return (
                    <motion.a
                        key={social.name}
                        href={social.href}
                        target={
                            social.name === "Email"
                                ? undefined
                                : "_blank"
                        }
                        rel={
                            social.name === "Email"
                                ? undefined
                                : "noreferrer"
                        }
                        initial={{
                            opacity: 0,
                            x: -18,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.3,
                        }}
                        transition={{
                            duration: 0.45,
                            delay: index * 0.08,
                        }}
                        className="group flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                    >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-foreground">
                                {social.name}
                            </p>

                            <p className="mt-1 truncate text-xs text-muted-foreground">
                                {social.username}
                            </p>
                        </div>

                        <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </motion.a>
                );
            })}
        </div>
    );
}