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
            <div>
              <Link href="/" className="site-footer__logo">
                <em>John Fowler</em>
              </Link>
              <p className="site-footer__tagline">
                Antique and vintage furniture restoration in Auckland, New
                Zealand. A small workshop with 25+ years of practised hands and
                a respect for the grain.
              </p>
            </div>
            <div>
              <p className="site-footer__col-heading">Visit</p>
              <ul className="site-footer__links">
                <li className="site-footer__contact-text">5 Tuarangi Road</li>
                <li className="site-footer__contact-text">Grey Lynn, Auckland 1021</li>
                <li className="site-footer__contact-text">Mon-Fri · 8am-8pm</li>
                <li className="site-footer__contact-text">Weekends by appointment</li>
              </ul>
            </div>
            <div>
              <p className="site-footer__col-heading">Contact</p>
              <ul className="site-footer__links">
                <li className="site-footer__contact-text">(09) 360 9945</li>
                <li className="site-footer__contact-text">(021) 0276 9947</li>
                <li className="site-footer__contact-text">johngrey.fowler@gmail.com</li>
              </ul>
            </div>
            <div>
              <p className="site-footer__col-heading">Elsewhere</p>
              <ul className="site-footer__links">
                <li>
                  <a
                    href="https://www.instagram.com/johnfowlerrestoration"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__link"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <Link href="/items" className="site-footer__link">
                    Browse items
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="site-footer__link">
                    Enquire
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} John Fowler Restoration</span>
          <span>Grey Lynn · Aotearoa</span>
        </div>
      </footer>
    </>
  );
}
