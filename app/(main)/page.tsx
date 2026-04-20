import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────── */}
      <section className="hero">
        <div className="hero__grid">
          <div>
            <div className="eyebrow">Antique Restoration · Auckland</div>
            <h1>
              Hands that remember{" "}
              <em>how things were made.</em>
            </h1>
            <p className="hero__body">
              A quiet workshop in Grey Lynn, run by John Fowler. Twenty-five
              years of repairs, traditional shellac and french polish — and a
              small shelf of NZ-sourced pieces, carefully brought back to life.
            </p>
            <div className="hero__ctas">
              <Link href="/items" className="btn btn-primary">
                Browse items for sale <span className="arrow">→</span>
              </Link>
              <Link href="/about" className="btn btn-ghost">
                What we do
              </Link>
            </div>
          </div>
          <div>
            <img
              src="/images/bannerajusted.webp"
              alt="John Fowler Restoration workshop"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      {/* ── Strip ────────────────────────────────── */}
      <section className="strip">
        <div className="strip__inner">
          <div className="strip__item">
            <span className="strip__key">25</span>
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

      {/* ── Craft ────────────────────────────────── */}
      <section className="craft">
        <div className="craft__inner">
          <div className="craft__fig">
            <img src="/images/grain.webp" alt="Grain detail" />
            <img src="/images/banda2.webp" alt="Bandsaw and clamps" />
          </div>
          <div className="craft__copy">
            <div className="eyebrow">About the workshop</div>
            <h2>
              Small repairs. <em>Complete overhauls.</em> And the patient art
              of french polish.
            </h2>
            <p>
              John works with antique, vintage and bespoke furniture — from
              wobbly drawers and loose joints to full restorations. Where a
              piece calls for it, finishes are built up by hand in traditional
              shellac, polish and wax.
            </p>
            <p>
              The aim is always the same: return the piece as close to its
              original state as the timber will allow, without losing the patina
              of the life it has already lived.
            </p>
            <div className="craft__sig">
              John Fowler
              <small>Proprietor · Grey Lynn</small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
