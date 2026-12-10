import { useState } from "react";
import { Navigation } from "../../src/components/Navigation";
import { Button } from "../../src/components/Button";

export default function BookingPage() {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff", color: "#222222" }}>
      <div style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "0 40px" }}>
        <Navigation
          logoHref="/"
          logoAlt="Airbnb"
          location="Seoul"
          dates="Oct 23 – 28"
          guests="2 guests"
          hostHref="/"
          languageLabel="Choose a language"
          menuLabel="Account menu"
          onSearchClick={() => {
            window.location.href = "/";
          }}
        />
      </div>

      <main style={{ maxWidth: 1040, width: "100%", margin: "0 auto", padding: "32px 40px 64px", flex: 1 }}>
        <div style={{ marginBottom: 16 }}>
          <a href="/listing-detail" style={{ fontSize: 14, color: "#4b5563", textDecoration: "none" }}>
            ← Back to listing
          </a>
        </div>

        <h1 style={{ fontSize: 30, fontWeight: 600, margin: "0 0 32px" }}>
          {confirmed ? "Reservation confirmed!" : "Confirm and pay"}
        </h1>

        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48, alignItems: "start" }}>
          <div>
            {confirmed ? (
              <div style={{ border: "1px solid #bbf7d0", background: "#f0fdf4", borderRadius: 16, padding: 24 }}>
                <p style={{ fontSize: 18, fontWeight: 600, color: "#166534", margin: "0 0 8px" }}>
                  You’re going to Seoul!
                </p>
                <p style={{ fontSize: 15, color: "#15803d", margin: "0 0 20px" }}>
                  Confirmation code: <strong>HM9K2L8P</strong> · Check-in Oct 23, 2026 at 3:00 PM.
                </p>
                <Button
                  onClick={() => {
                    window.location.href = "/";
                  }}
                >
                  Return to Home
                </Button>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 16px" }}>Your trip</h2>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                  <div>
                    <p style={{ fontWeight: 600, margin: "0 0 4px" }}>Dates</p>
                    <p style={{ fontSize: 14, color: "#4b5563", margin: 0 }}>Oct 23 – 28, 2026</p>
                  </div>
                  <a href="/listing-detail" style={{ fontSize: 14, fontWeight: 600, color: "#222222" }}>Edit</a>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 24 }}>
                  <div>
                    <p style={{ fontWeight: 600, margin: "0 0 4px" }}>Guests</p>
                    <p style={{ fontSize: 14, color: "#4b5563", margin: 0 }}>2 adults</p>
                  </div>
                  <a href="/listing-detail" style={{ fontSize: 14, fontWeight: 600, color: "#222222" }}>Edit</a>
                </div>

                <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "24px 0" }} />

                <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 16px" }}>Pay with</h2>
                <div style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 14, marginBottom: 24, fontSize: 14 }}>
                  Credit or debit card · •••• 4242
                </div>

                <Button onClick={() => setConfirmed(true)}>
                  Confirm and pay
                </Button>
              </>
            )}
          </div>

          <aside style={{ border: "1px solid #e5e7eb", borderRadius: 16, padding: 24 }}>
            <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 4px" }}>Entire hanok loft</p>
            <h3 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 8px" }}>
              Modern Hanok Courtyard Loft in Bukchon
            </h3>
            <p style={{ fontSize: 14, color: "#4b5563", margin: "0 0 20px" }}>★ 4.96 (128 reviews)</p>
            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "16px 0" }} />
            <h4 style={{ fontSize: 16, fontWeight: 600, margin: "0 0 12px" }}>Price details</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>$245 × 5 nights</span>
                <span>$1,225</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Cleaning fee</span>
                <span>$45</span>
              </div>
              <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "8px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16 }}>
                <span>Total (USD)</span>
                <span>$1,270</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
