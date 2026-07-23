import type { SkillLevel } from "@/data/skills";
import { cn } from "@/lib/utils";

type SkillBadgeProps = {
    name: string;
    level: SkillLevel;
    levelLabel: string;
};

export default function SkillBadge({
    name,
    level,
    levelLabel,
}: SkillBadgeProps) {
    return (
        <div
            className={cn(
                "group flex items-center justify-between gap-3 rounded-xl",
                "border border-border bg-background/45 px-3.5 py-3",
                "transition duration-300 hover:-translate-y-0.5",
                "hover:border-primary/35 hover:bg-surface-elevated",
            )}
        >
            <span className="text-sm font-medium text-foreground">
                {name}
            </span>

            <span
                title={levelLabel}
                aria-label={`${name} — ${levelLabel}`}
                className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full",
                    level === "practice" && "bg-success",
                    level === "learning" && "bg-primary",
                    level === "foundation" && "bg-secondary",
                )}
            />
        </div>
    );
}