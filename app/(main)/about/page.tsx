import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "John Fowler has run his Grey Lynn workshop since the 1990s — over 25 years of antique furniture restoration, traditional shellac, and french polish in Auckland.",
  openGraph: {
    title: "About | John Fowler Restoration",
    description:
      "Over 25 years at the same bench in Grey Lynn, Auckland. Antique furniture restoration, french polish, and traditional shellac finishes.",
    images: [{ url: "/images/banda_stacked.jpeg", alt: "John at the bandsaw" }],
  },
};

const SERVICES = [
  {
    no: "01",
    name: "Small Restorations",
    desc: "Loose drawers, wobbly tables, filling and patching. The kind of quiet repairs a good piece wants before it starts its next chapter.",
  },
  {
    no: "02",
    name: "Complete Overhaul",
    desc: "When a piece needs more than a touch-up. Structural work, careful disassembly, and a new lease of life - leaving it as good as the day it was made.",
  },
  {
    no: "03",
    name: "French Polish & Shellac",
    desc: "Many fine pieces of the 20th century wear a french polish finish. It takes skilled hands to repair its unique nature without losing years of patina.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PLP-style header ──────────────────────── */}
      <section className="plp-hdr">
        <div className="plp-hdr__inner">
          <div className="eyebrow">About the workshop</div>
          <h1>
            Over <em>Twenty-five years</em> of experience
          </h1>
          <p>
            John Fowler opened the doors of his Grey Lynn workshop in the 90's -
            and has spent the intervening quarter-century at the same bench,
            quietly repairing, re-finishing and rescuing antique furniture
            brought to him from around Aotearoa.
          </p>
        </div>
      </section>

      {/* ── Craft block ───────────────────────────── */}
      <section className="craft">
        <div className="craft__inner">
          <div className="craft__fig">
            <img src="/images/banda_stacked.jpeg" alt="John at the bandsaw" />
            <img src="/images/grain.webp" alt="French polish grain" />
          </div>
          <div className="craft__copy">
            <div className="eyebrow">The practice</div>
            <h2>
              Crafted with <em>care.</em>
            </h2>
            <p>
              Most pieces passing through the workshop were already well-made.
              The job, more often than not, is to listen - to understand how a
              thing was joined, what it wants to become again, and where to
              leave well alone.
            </p>
            <p>
              John works across antique, vintage and bespoke furniture: small
              repairs, full structural overhauls, veneer and polish work.
              Finishes are traditional - shellac and french polish, built up by
              hand over days, not hours.
            </p>
          </div>
        </div>
      </section>

      {/* ── Services list ─────────────────────────── */}
      <section className="services">
        <div className="services__inner">
          <div className="services__head">
            <div className="services__title">
              What we <em>do</em>
            </div>
            <div className="services__meta">Three services · one bench</div>
          </div>
          <div className="services__list">
            {SERVICES.map((svc) => (
              <div className="svc" key={svc.no}>
                <div className="svc__no">{svc.no}</div>
                <div className="svc__name">{svc.name}</div>
                <p className="svc__desc">{svc.desc}</p>
                <Link href="/contact" className="svc__link">
                  Enquire <span className="arrow">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Strip ─────────────────────────────────── */}
      <section className="strip">
        <div className="strip__inner">
          <div className="strip__item">
            <span className="strip__key">25+</span>
            <span className="strip__val">Years at the bench</span>
          </div>
          <div className="strip__item">
            <span className="strip__key">95%</span>
            <span className="strip__val">Sourced in NZ</span>
          </div>
          <div className="strip__item">
            <span className="strip__key">Shellac</span>
            <span className="strip__val">Traditional finishes</span>
          </div>
          <div className="strip__item">
            <span className="strip__key">Rimu · Kauri</span>
            <span className="strip__val">Native timbers</span>
          </div>
        </div>
      </section>
    </>
  );
}
