import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt =
    "Chaimae El Widadi — Data Engineering, Cloud, Big Data and AI Portfolio";

export const size = {
    width: 1200,
    height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    position: "relative",
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    overflow: "hidden",
                    background:
                        "linear-gradient(135deg, #020617 0%, #0f172a 48%, #111827 100%)",
                    color: "#f8fafc",
                    fontFamily: "Arial, sans-serif",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "-170px",
                        right: "-130px",
                        display: "flex",
                        width: "520px",
                        height: "520px",
                        borderRadius: "9999px",
                        background:
                            "radial-gradient(circle, rgba(124, 58, 237, 0.48) 0%, rgba(124, 58, 237, 0) 70%)",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        bottom: "-220px",
                        left: "-170px",
                        display: "flex",
                        width: "520px",
                        height: "520px",
                        borderRadius: "9999px",
                        background:
                            "radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, rgba(59, 130, 246, 0) 70%)",
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        inset: "0",
                        display: "flex",
                        opacity: 0.18,
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
                        backgroundSize: "44px 44px",
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        width: "100%",
                        padding: "64px 72px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "18px",
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "64px",
                                    height: "64px",
                                    border: "1px solid rgba(167, 139, 250, 0.45)",
                                    borderRadius: "18px",
                                    background: "rgba(124, 58, 237, 0.16)",
                                    color: "#c4b5fd",
                                    fontSize: "25px",
                                    fontWeight: 800,
                                }}
                            >
                                CW
                            </div>

                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <span
                                    style={{
                                        color: "#ffffff",
                                        fontSize: "24px",
                                        fontWeight: 700,
                                    }}
                                >
                                    {siteConfig.name}
                                </span>

                                <span
                                    style={{
                                        marginTop: "5px",
                                        color: "#94a3b8",
                                        fontSize: "16px",
                                    }}
                                >
                                    Engineering Portfolio
                                </span>
                            </div>
                        </div>

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                border: "1px solid rgba(148, 163, 184, 0.25)",
                                borderRadius: "9999px",
                                background: "rgba(15, 23, 42, 0.72)",
                                padding: "12px 20px",
                                color: "#cbd5e1",
                                fontSize: "15px",
                            }}
                        >
                            <span
                                style={{
                                    display: "flex",
                                    width: "10px",
                                    height: "10px",
                                    borderRadius: "9999px",
                                    background: "#a78bfa",
                                }}
                            />

                            Available for opportunities
                        </div>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            maxWidth: "970px",
                        }}
                    >
                        <span
                            style={{
                                color: "#a78bfa",
                                fontSize: "18px",
                                fontWeight: 700,
                                letterSpacing: "0.18em",
                                textTransform: "uppercase",
                            }}
                        >
                            Information Systems Engineering Student
                        </span>

                        <h1
                            style={{
                                maxWidth: "1050px",
                                margin: "24px 0 0",
                                color: "#ffffff",
                                fontSize: "64px",
                                fontWeight: 800,
                                lineHeight: 1.05,
                                letterSpacing: "-0.04em",
                            }}
                        >
                            Data Engineering, Cloud, Big Data &amp; AI
                        </h1>

                        <p
                            style={{
                                maxWidth: "890px",
                                margin: "26px 0 0",
                                color: "#cbd5e1",
                                fontSize: "24px",
                                lineHeight: 1.5,
                            }}
                        >
                            Designing reliable data platforms, modern pipelines and
                            decision-oriented digital solutions.
                        </p>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
                            paddingTop: "26px",
                        }}
                    >
                        <div
                            style={{
                                display: "flex",
                                gap: "12px",
                            }}
                        >
                            {["Data Engineering", "Cloud", "Big Data", "AI"].map(
                                (technology) => (
                                    <span
                                        key={technology}
                                        style={{
                                            display: "flex",
                                            border: "1px solid rgba(167, 139, 250, 0.25)",
                                            borderRadius: "9999px",
                                            background: "rgba(124, 58, 237, 0.08)",
                                            padding: "9px 15px",
                                            color: "#ddd6fe",
                                            fontSize: "14px",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {technology}
                                    </span>
                                ),
                            )}
                        </div>

                        <span
                            style={{
                                color: "#94a3b8",
                                fontSize: "15px",
                            }}
                        >
                            {siteConfig.url.replace(/^https?:\/\//, "")}
                        </span>
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        },
    );
}