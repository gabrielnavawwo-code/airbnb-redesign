import { Navigation } from "../../src/components/Navigation";
import { Card } from "../../src/components/Card";
import { Button } from "../../src/components/Button";

const STAYS = [
  {
    id: "bukchon",
    title: "Bukchon Hanok Village, Seoul",
    subtitle: "Private architectural courtyard loft",
    dates: "Oct 23 – 28",
    price: "$245",
    rating: "4.96",
  },
  {
    id: "hongdae",
    title: "Yeonnam-dong, Seoul",
    subtitle: "Sunlit studio near Gyeongui Line Forest",
    dates: "Nov 2 – 7",
    price: "$168",
    rating: "4.89",
  },
  {
    id: "seongsu",
    title: "Seongsu-dong, Seoul",
    subtitle: "Industrial loft near Seoul Forest",
    dates: "Nov 10 – 15",
    price: "$210",
    rating: "4.93",
  },
  {
    id: "itaewon",
    title: "Hannam-dong, Seoul",
    subtitle: "Namsan skyline terrace apartment",
    dates: "Nov 18 – 23",
    price: "$290",
    rating: "4.98",
  },
  {
    id: "gangnam",
    title: "Sinsa-dong, Seoul",
    subtitle: "Minimalist designer suite on Garosu-gil",
    dates: "Dec 1 – 6",
    price: "$195",
    rating: "4.87",
  },
  {
    id: "euljiro",
    title: "Euljiro, Seoul",
    subtitle: "Retro-modern studio in central Seoul",
    dates: "Dec 8 – 13",
    price: "$154",
    rating: "4.91",
  },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#ffffff", color: "#222222" }}>
      <div style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "0 40px" }}>
        <Navigation
          logoHref="/"
          logoAlt="Airbnb"
          location="Seoul"
          dates="Oct 23 – 28"
          guests="2 guests"
          hostHref="/listing-detail"
          languageLabel="Choose a language"
          menuLabel="Account menu"
          onSearchClick={() => {
            window.location.href = "/listing-detail";
          }}
        />
      </div>

      <main style={{ maxWidth: 1280, width: "100%", margin: "0 auto", padding: "32px 40px 64px", flex: 1 }}>
        <section
          style={{
            borderRadius: 20,
            padding: "48px 40px",
            marginBottom: 40,
            background: "linear-gradient(135deg, #fff1f2 0%, #ffe4e6 50%, #f8fafc 100%)",
            border: "1px solid #fecdd3",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 600, color: "#e11d48", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Curated Stays
          </span>
          <h1 style={{ fontSize: 36, fontWeight: 700, margin: 0, lineHeight: 1.2 }}>
            Start Your Trip with Airbnb
          </h1>
          <p style={{ fontSize: 16, color: "#4b5563", maxWidth: 560, margin: 0 }}>
            Discover architect-designed hanoks, sunlit lofts, and neighborhood stays across Seoul.
          </p>
          <div style={{ marginTop: 8 }}>
            <Button
              onClick={() => {
                window.location.href = "/listing-detail";
              }}
            >
              Explore Featured Stay
            </Button>
          </div>
        </section>

        <section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
            <h2 style={{ fontSize: 24, fontWeight: 600, margin: 0 }}>Stay in Seoul</h2>
            <a href="/listing-detail" style={{ fontSize: 14, fontWeight: 600, color: "#222222" }}>
              View featured listing →
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 24,
            }}
          >
            {STAYS.map((stay) => (
              <a
                key={stay.id}
                href={`/listing-detail?stay=${stay.id}`}
                style={{ textDecoration: "none", color: "inherit", display: "block" }}
              >
                <Card
                  title={stay.title}
                  subtitle={stay.subtitle}
                  dates={stay.dates}
                  price={stay.price}
                  priceUnit=" night"
                  rating={stay.rating}
                />
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer style={{ borderTop: "1px solid #e5e7eb", background: "#f9fafb", padding: "24px 40px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "space-between", fontSize: 14, color: "#6b7280" }}>
          <span>© 2026 Airbnb Redesign · Design Systems</span>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="/" style={{ color: "#374151", textDecoration: "none" }}>Home</a>
            <a href="/listing-detail" style={{ color: "#374151", textDecoration: "none" }}>Listing Detail</a>
            <a href="/booking" style={{ color: "#374151", textDecoration: "none" }}>Booking</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
