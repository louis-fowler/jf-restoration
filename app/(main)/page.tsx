import Link from "next/link";

export default function HomePage() {
  return (
    <div className="page">
      <div className="container">
        <div className="home__grid">
          <img
            src="https://placehold.co/600x450/c8b89a/796554?text=John+Fowler+Restoration"
            alt="John Fowler Restoration shop sign"
            className="home__photo"
          />
          <div>
            <h1 className="home__heading">About Us</h1>
            <p className="home__body">
              At John Fowler Restoration we have over 25 years of experience
              working with different types of furniture.
            </p>
            <p className="home__body">
              Specialising in repairs and traditional shellac/polish/wax
              finishing. John has extensive experience working with antique,
              vintage and bespoke furniture. See more of{" "}
              <Link href="/about" className="home__text-link">
                what we do
              </Link>
              .
            </p>
            <p className="home__body">
              Along with restoration, we also have a small selection of items
              for sale. 95% of items we have sourced from around New Zealand,
              then carefully and professionally restored. These items can be
              seen on our{" "}
              <Link href="/items" className="home__text-link">
                items for sale
              </Link>{" "}
              page.
            </p>
            <ul className="home__cta-list">
              <li>
                <Link href="/about" className="home__cta-link">
                  What we do
                </Link>
              </li>
              <li>
                <Link href="/items" className="home__cta-link">
                  Items for sale
                </Link>
              </li>
              <li>
                <Link href="/contact" className="home__cta-link">
                  Contact us
                </Link>
              </li>
            </ul>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="home__instagram"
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
                className="home__instagram-icon"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
              <span className="home__instagram-label">
                Check us out on Instagram
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
