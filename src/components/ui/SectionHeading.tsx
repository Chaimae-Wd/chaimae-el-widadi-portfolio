import { cn } from "@/lib/utils";

type SectionHeadingProps = {
    eyebrow: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
};

export default function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    className,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "max-w-3xl",
                align === "center" && "mx-auto text-center",
                className,
            )}
        >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-primary sm:text-sm">
                {eyebrow}
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl lg:text-6xl">
                {title}
            </h2>

            {description && (
                <p className="mt-6 text-base leading-8 text-muted-foreground sm:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}