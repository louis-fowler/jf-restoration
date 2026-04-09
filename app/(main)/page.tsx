import Link from "next/link";

const SERVICES: { title: string; image: string; alt: string; href?: string }[] =
  [
    {
      title: "Repairs",
      image: "https://placehold.co/600x800/796554/ffffff?text=Repairs",
      alt: "Furniture repairs",
    },
    {
      title: "Shellac & Finishing",
      image: "https://placehold.co/600x800/567872/ffffff?text=Finishing",
      alt: "Shellac and finishing",
    },
    {
      title: "Items for Sale",
      image:
        "https://placehold.co/600x800/6b4c3b/ffffff?text=Items+for+Sale",
      alt: "Items for sale",
      href: "/items",
    },
  ];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────── */}
      <section className="hero">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__content">
              <h1 className="hero__heading">About Us</h1>
              <p className="hero__body">
                At John Fowler Restoration we have over 25 years of experience
                working with different types of furniture.
              </p>
              <p className="hero__body">
                Specialising in repairs and traditional shellac/polish/wax
                finishing. John has extensive experience working with antique,
                vintage and bespoke furniture. See more of{" "}
                <Link href="/about" className="hero__text-link">
                  what we do
                </Link>
                .
              </p>
              <p className="hero__body">
                Along with restoration, we also have a small selection of items
                for sale. 95% of items we have sourced from around New Zealand,
                then carefully and professionally restored. These items can be
                seen on our{" "}
                <Link href="/items" className="hero__text-link">
                  items for sale
                </Link>{" "}
                page.
              </p>
              <ul className="hero__ctas">
                <li>
                  <Link href="/about" className="hero__cta hero__cta--outline">
                    What we do
                  </Link>
                </li>
                <li>
                  <Link href="/items" className="hero__cta hero__cta--primary">
                    Items for sale
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hero__cta hero__cta--outline"
                  >
                    Contact us
                  </Link>
                </li>
              </ul>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hero__instagram"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
                <span>Check us out on Instagram</span>
              </a>
            </div>
            <img
              src="https://placehold.co/600x450/c8b89a/796554?text=John+Fowler+Restoration"
              alt="John Fowler Restoration shop sign"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────── */}
      <section className="services">
        <div className="container">
          <h2 className="services__heading">Expert repairs done right</h2>
          <div className="services__grid">
            {SERVICES.map(({ title, image, alt, href }) =>
              href ? (
                <Link key={title} href={href} className="service-card">
                  <img
                    src={image}
                    alt={alt}
                    className="service-card__image"
                  />
                  <div className="service-card__overlay">
                    <span className="service-card__title">{title}</span>
                  </div>
                </Link>
              ) : (
                <div key={title} className="service-card">
                  <img
                    src={image}
                    alt={alt}
                    className="service-card__image"
                  />
                  <div className="service-card__overlay">
                    <span className="service-card__title">{title}</span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ── Stats ────────────────────────── */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            <div className="stat">
              <span className="stat__value">25+</span>
              <span className="stat__label">Years of experience</span>
            </div>
            <div className="stat">
              <span className="stat__value">95%</span>
              <span className="stat__label">NZ-sourced items</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────── */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div className="cta-banner__content">
            <h2 className="cta-banner__heading">
              Ready to restore or find something new
            </h2>
            <Link href="/items" className="cta-banner__btn">
              Browse items for sale
            </Link>
          </div>
          <img
            src="https://placehold.co/480x320/2a6f6e/ffffff?text=Workshop"
            alt="John Fowler workshop"
            className="cta-banner__image"
          />
        </div>
      </section>
    </>
  );
}
