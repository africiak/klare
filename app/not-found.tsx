import Link from "next/link";

export default function NotFound() {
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
        404
      </p>
      <h1 style={{ fontSize: "clamp(36px,6vw,72px)", fontFamily: "'DM Serif Display', Georgia, serif", fontWeight: 700, color: "#EAE8F5", lineHeight: 1.1, marginBottom: "16px" }}>
        Page not <span style={{ color: "#FAC775" }}>found.</span>
      </h1>
      <p style={{ fontSize: "16px", color: "rgba(234,232,245,0.6)", maxWidth: "400px", lineHeight: 1.6, marginBottom: "36px" }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link href="/" style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        background: "#FAC775",
        color: "#0D0B1A",
        fontWeight: 600,
        fontSize: "15px",
        padding: "12px 28px",
        borderRadius: "12px",
        textDecoration: "none",
      }}>
        Back to home
      </Link>
    </div>
  );
}
