"use client";

import TimelineItem from "@/components/experience/TimelineItem";
import type {
    Locale,
    TimelineEntry,
} from "@/data/experience";

type JourneyTimelineProps = {
    entries: TimelineEntry[];
    locale: Locale;
};

export default function JourneyTimeline({
    entries,
    locale,
}: JourneyTimelineProps) {
    return (
        <div className="mt-12">
            {entries.map((item, index) => (
                <TimelineItem
                    key={`${item.year}-${item.title.en}`}
                    item={item}
                    locale={locale}
                    index={index}
                    isLast={index === entries.length - 1}
                />
            ))}
        </div>
    );
}