"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{
        margin: 0,
        minHeight: "100vh",
        background: "#1a1a2e",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        fontFamily: "'DM Sans', system-ui, sans-serif",
      }}>
        <p style={{ fontSize: "12px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5DCAA5", marginBottom: "16px" }}>
          Critical error
        </p>
        <h1 style={{ fontSize: "clamp(36px,6vw,72px)", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 700, color: "#EAE8F5", lineHeight: 1.1, marginBottom: "16px" }}>
          Something broke <span style={{ color: "#FAC775" }}>badly.</span>
        </h1>
        <p style={{ fontSize: "16px", color: "rgba(234,232,245,0.6)", maxWidth: "420px", lineHeight: 1.6, marginBottom: "12px" }}>
          The app hit an unexpected error. Refreshing usually fixes it.
        </p>
        {error.digest && (
          <p style={{ fontSize: "11px", color: "rgba(234,232,245,0.25)", marginBottom: "36px", fontFamily: "monospace" }}>
            Error ID: {error.digest}
          </p>
        )}
        <button
          onClick={unstable_retry}
          style={{
            background: "#FAC775",
            color: "#0D0B1A",
            fontWeight: 600,
            fontSize: "15px",
            padding: "12px 28px",
            borderRadius: "12px",
            border: "none",
            cursor: "pointer",
            fontFamily: "'DM Sans', system-ui, sans-serif",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
