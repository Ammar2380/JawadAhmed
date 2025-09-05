"use client";

import * as motion from "motion/react-client";
import { useState } from "react";

export default function LayoutAnimation() {
    const [isOn, setIsOn] = useState(false);

    const toggleSwitch = () => setIsOn(!isOn);

    return (
        <div style={{ display: "flex", justifyContent: "center", padding: "40px" }}>
            <motion.button
                className="toggle-container"
                style={{
                    ...container,
                    background: isOn
                        ? "linear-gradient(135deg, #2563eb, #60a5fa)" // Blue gradient
                        : "linear-gradient(135deg, #9333ea, #a855f7)", // Purple gradient
                    justifyContent: isOn ? "flex-end" : "flex-start",
                }}
                onClick={toggleSwitch}
                layout
                transition={{ duration: 0.5, ease: "easeInOut" }}
            >
                {/* Left Label */}
                <span
                    style={{
                        position: "absolute",
                        left: 20,
                        color: isOn ? "rgba(255,255,255,0.5)" : "white",
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.5px",
                        transition: "0.3s",
                    }}
                >
                    AI Projects
                </span>

                {/* Right Label */}
                <span
                    style={{
                        position: "absolute",
                        right: 20,
                        color: isOn ? "white" : "rgba(255,255,255,0.5)",
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.5px",
                        transition: "0.3s",
                    }}
                >
                    Data Analysis
                </span>

                {/* Handle */}
                <motion.div
                    className="toggle-handle"
                    style={{
                        ...handle,
                        boxShadow: "0 4px 15px rgba(0,0,0,0.25)",
                        background: "white",
                    }}
                    layout
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                    }}
                />
            </motion.button>
        </div>
    );
}

/**
 * ==============   Styles   ================
 */
const container = {
    position: "relative",
    width: 260,
    height: 64,
    borderRadius: 60,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    padding: 7,
    backdropFilter: "blur(12px)",
    border: "2px solid rgba(255,255,255,0.2)",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    overflow: "hidden",
};

const handle = {
    width: 50,
    height: 50,
    borderRadius: "50%",
};
