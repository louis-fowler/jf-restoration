import Link from "next/link";
import Header from "../components/Header";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link href="/" className="site-footer__logo">
                John Fowler Restoration
              </Link>
              <p className="site-footer__tagline">
                Antique and vintage furniture restoration in Auckland, New
                Zealand. Over 25 years of experience.
              </p>
            </div>
            <div>
              <p className="site-footer__col-heading">Navigation</p>
              <ul className="site-footer__links">
                <li>
                  <Link href="/" className="site-footer__link">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="site-footer__link">
                    What we do
                  </Link>
                </li>
                <li>
                  <Link href="/items" className="site-footer__link">
                    Items for Sale
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="site-footer__link">
                    Contact / Hours
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className="site-footer__col-heading">Find us</p>
              <p className="site-footer__contact-text">Auckland, New Zealand</p>
            </div>
          </div>
          <div className="site-footer__bottom">
            © {new Date().getFullYear()} John Fowler Restoration · Auckland,
            New Zealand
          </div>
        </div>
      </footer>
    </>
  );
}
