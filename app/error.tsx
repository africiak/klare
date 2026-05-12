"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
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
    <div style={{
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
        Something went wrong
      </p>
      <h1 style={{ fontSize: "clamp(36px,6vw,72px)", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 700, color: "#EAE8F5", lineHeight: 1.1, marginBottom: "16px" }}>
        An error <span style={{ color: "#FAC775" }}>occurred.</span>
      </h1>
      <p style={{ fontSize: "16px", color: "rgba(234,232,245,0.6)", maxWidth: "420px", lineHeight: 1.6, marginBottom: "12px" }}>
        Something unexpected happened on our end. You can try again or head back home.
      </p>
      {error.digest && (
        <p style={{ fontSize: "11px", color: "rgba(234,232,245,0.25)", marginBottom: "36px", fontFamily: "monospace" }}>
          Error ID: {error.digest}
        </p>
      )}
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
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
        <Link href="/" style={{
          display: "inline-flex",
          alignItems: "center",
          fontSize: "15px",
          padding: "12px 28px",
          borderRadius: "12px",
          border: "1px solid rgba(234,232,245,0.15)",
          color: "rgba(234,232,245,0.7)",
          textDecoration: "none",
        }}>
          Back to home
        </Link>
      </div>
    </div>
  );
}
