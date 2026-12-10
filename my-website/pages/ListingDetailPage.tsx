import { Navigation } from "../../src/components/Navigation";
import { Button } from "../../src/components/Button";

export default function ListingDetailPage() {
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

      <main style={{ maxWidth: 1120, width: "100%", margin: "0 auto", padding: "32px 40px 64px", flex: 1 }}>
        <div style={{ marginBottom: 16 }}>
          <a href="/" style={{ fontSize: 14, color: "#4b5563", textDecoration: "none" }}>
            ← Back to stays in Seoul
          </a>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 600, margin: "0 0 8px" }}>
          Modern Hanok Courtyard Loft in Bukchon
        </h1>
        <p style={{ fontSize: 14, color: "#4b5563", margin: "0 0 24px" }}>
          ★ 4.96 (128 reviews) · Superhost · Jongno-gu, Seoul, South Korea
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: 12,
            height: 360,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 36,
          }}
        >
          <div style={{ background: "linear-gradient(135deg, #fecdd3, #fda4af)", display: "flex", alignItems: "flex-end", padding: 20, fontWeight: 600 }}>
            Main Courtyard & Timber Living Room
          </div>
          <div style={{ display: "grid", gridTemplateRows: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "#f3f4f6", display: "flex", alignItems: "flex-end", padding: 16, fontSize: 14 }}>
              Tatami Tea Alcove
            </div>
            <div style={{ background: "#e5e7eb", display: "flex", alignItems: "flex-end", padding: 16, fontSize: 14 }}>
              Private Cedar Soaking Bath
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 48, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: "0 0 8px" }}>
              Entire architectural loft hosted by Ji-hoon
            </h2>
            <p style={{ fontSize: 15, color: "#4b5563", margin: "0 0 24px" }}>
              2 guests · 1 bedroom · 1 king bed · 1 private bath
            </p>
            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "24px 0" }} />
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "#374151" }}>
              Restored 1930s wooden hanok blended with warm minimalist concrete and glass. Steps away from Bukchon galleries, artisan tea houses, and Gyeongbokgung Palace.
            </p>
            <hr style={{ border: "none", borderTop: "1px solid #e5e7eb", margin: "24px 0" }} />
            <h3 style={{ fontSize: 18, fontWeight: 600, margin: "0 0 12px" }}>Where you’ll sleep</h3>
            <div style={{ border: "1px solid #e5e7eb", borderRadius: 12, padding: 20, maxWidth: 260 }}>
              <p style={{ fontWeight: 600, margin: "0 0 4px" }}>Bedroom 1</p>
              <p style={{ fontSize: 14, color: "#6b7280", margin: 0 }}>1 king bed · Garden view</p>
            </div>
          </div>

          <aside
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: 16,
              padding: 24,
              boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 20 }}>
              <div>
                <span style={{ fontSize: 22, fontWeight: 700 }}>$245</span>
                <span style={{ fontSize: 15, color: "#4b5563" }}> night</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 500 }}>★ 4.96</span>
            </div>

            <div style={{ border: "1px solid #d1d5db", borderRadius: 10, padding: 12, marginBottom: 16, fontSize: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span>Check-in: <strong>Oct 23, 2026</strong></span>
                <span>Checkout: <strong>Oct 28, 2026</strong></span>
              </div>
              <div>Guests: <strong>2 adults</strong></div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <Button
                style={{ width: "100%" }}
                onClick={() => {
                  window.location.href = "/booking";
                }}
              >
                Reserve
              </Button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#374151" }}>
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
                <span>Total</span>
                <span>$1,270</span>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
