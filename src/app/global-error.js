"use client";

import { useEffect } from "react";

/**
 * Catches errors in the root layout. Must define its own html/body, so the
 * brand palette is inlined here rather than imported.
 */
export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#050608",
          color: "#f8fafc",
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "32px 24px",
            maxWidth: 520,
            margin: "0 auto",
          }}
        >
          <p
            style={{
              margin: 0,
              fontFamily: "'JetBrains Mono', ui-monospace, monospace",
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#e7be55",
            }}
          >
            {"// Error"}
          </p>
          <h1
            style={{
              margin: "14px 0 0",
              fontFamily: "'Chakra Petch', system-ui, sans-serif",
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "0.02em",
              lineHeight: 1,
            }}
          >
            APPLICATION ERROR
          </h1>
          <p
            style={{
              margin: "16px 0 0",
              fontSize: 15,
              lineHeight: 1.65,
              color: "#c2c7d0",
            }}
          >
            A critical error occurred. Please try reloading the page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              marginTop: 28,
              border: "1px solid #e7be55",
              background: "#e7be55",
              color: "#0b0d12",
              padding: "13px 22px",
              fontFamily: "'JetBrains Mono', ui-monospace, monospace",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
