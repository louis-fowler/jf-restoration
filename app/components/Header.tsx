"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/items", label: "Items for sale" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link href="/" className="site-header__logo">
            <span className="site-header__logo-name">
              John <em>Fowler</em>
            </span>
            <span className="site-header__logo-est">Restoration · est 1999</span>
          </Link>

          <nav className="site-header__nav-desktop" aria-label="Main navigation">
            <ul className="site-header__nav">
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className={[
                      "site-header__nav-link",
                      pathname === href ? "site-header__nav-link--active" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <Link href="/items" className="site-header__cta">
              Items for sale →
            </Link>
            <button
              className="site-header__hamburger"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-nav${open ? " mobile-nav--open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mobile-nav__overlay" onClick={() => setOpen(false)} />
        <div className="mobile-nav__drawer">
          <div className="mobile-nav__top">
            <Link
              href="/"
              className="site-header__logo"
              onClick={() => setOpen(false)}
            >
              <span className="site-header__logo-name">
                John <em>Fowler</em>
              </span>
            </Link>
            <button
              className="mobile-nav__close"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <ul className="mobile-nav__links">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="mobile-nav__link"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mobile-nav__bottom">
            <Link
              href="/items"
              className="mobile-nav__btn"
              onClick={() => setOpen(false)}
            >
              Items for sale →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

Header.displayName = "Header";
