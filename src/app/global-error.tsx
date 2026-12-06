"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#f6f4ef",
          fontFamily:
            "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
          color: "#08080a",
        }}
      >
        <div
          style={{
            display: "flex",
            minHeight: "100vh",
            alignItems: "center",
            justifyContent: "center",
            padding: "48px 20px",
          }}
        >
          <div style={{ maxWidth: 560, textAlign: "center" }}>
            <div
              style={{
                height: 4,
                width: 160,
                margin: "0 auto 40px",
                borderRadius: 999,
                background: "linear-gradient(90deg,#d94e0c,#c99766,#ffb347)",
              }}
            />
            <h1 style={{ fontSize: 32, margin: "0 0 12px", fontWeight: 700 }}>
              Something broke on our side.
            </h1>
            <p
              style={{
                fontSize: 16,
                lineHeight: 1.6,
                color: "#2b2b30",
                margin: "0 0 28px",
              }}
            >
              The site hit an error we did not expect. Your booking requests
              and data are safe. Try again, or come back in a few minutes.
            </p>
            <button
              onClick={reset}
              style={{
                height: 48,
                padding: "0 24px",
                border: "none",
                borderRadius: 999,
                background: "#08080a",
                color: "#f6f4ef",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <p style={{ marginTop: 32, fontSize: 14, color: "#5a5a63" }}>
              <a href="/" style={{ color: "#b03a04" }}>
                Back to the home page
              </a>
            </p>
          </div>
        </div>
      </body>
    </html>
  );
}
