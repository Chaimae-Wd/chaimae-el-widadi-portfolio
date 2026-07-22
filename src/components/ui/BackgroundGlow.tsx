export default function BackgroundGlow() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
            <div className="absolute left-[-10rem] top-[8rem] h-[24rem] w-[24rem] rounded-full bg-primary/15 blur-[120px]" />

            <div className="absolute right-[-8rem] top-[5rem] h-[28rem] w-[28rem] rounded-full bg-secondary/15 blur-[140px]" />

            <div className="absolute bottom-[-12rem] left-1/2 h-[22rem] w-[35rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px]" />

            <div className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10 opacity-60" />

            <div className="absolute left-1/2 top-1/2 h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-secondary/10 opacity-50" />
        </div>
    );
}