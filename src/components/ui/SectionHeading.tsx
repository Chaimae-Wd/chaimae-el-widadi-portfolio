type SectionHeadingProps = {
    eyebrow?: string;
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
    className = "",
}: SectionHeadingProps) {
    const alignmentClasses =
        align === "center"
            ? "mx-auto items-center text-center"
            : "items-start text-left";

    return (
        <div
            className={`flex max-w-4xl flex-col ${alignmentClasses} ${className}`}
        >
            {eyebrow && (
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary sm:text-xs sm:tracking-[0.22em]">
                    {eyebrow}
                </p>
            )}

            <h2 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 max-w-3xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8 lg:text-lg">
                    {description}
                </p>
            )}
        </div>
    );
}