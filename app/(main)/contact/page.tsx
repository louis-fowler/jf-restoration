import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with John Fowler Restoration. Visit the workshop at 5 Tuarangi Road, Grey Lynn, Auckland, or call (09) 360 9945. Open Monday to Friday.",
  openGraph: {
    title: "Contact | John Fowler Restoration",
    description:
      "5 Tuarangi Road, Grey Lynn, Auckland. Open Monday to Friday. Call (09) 360 9945 or email johngrey.fowler@gmail.com.",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* ── PLP-style header ──────────────────────── */}
      <section className="plp-hdr">
        <div className="plp-hdr__inner">
          <div className="eyebrow">Get in touch</div>
          <h1>
            Get in <em>contact.</em>
          </h1>
          <p>
            For repairs, restoration enquiries or to arrange a viewing of items
            for sale - drop a line or pay us a visit. The workshop is open
            Monday to Friday, with weekends by appointment.
          </p>
        </div>
      </section>

      {/* ── Details + form ────────────────────────── */}
      <section className="contact-section">
        <div className="contact-section__inner">
          <div className="contact-details">
            <div className="contact-block">
              <div className="contact-block__label">Visit</div>
              <div className="contact-block__value">
                5 Tuarangi Road
                <br />
                Grey Lynn, Auckland 1021
              </div>
            </div>
            <div className="contact-block">
              <div className="contact-block__label">Hours</div>
              <div className="contact-block__value">
                Mon–Fri · 8am – 8pm
                <br />
                Weekends by appointment
              </div>
            </div>
            <div className="contact-block">
              <div className="contact-block__label">Phone</div>
              <div className="contact-block__value">
                <a href="tel:+6493609945">(09) 360 9945</a>
                <br />
                <a href="tel:+642102769947">(021) 0278 9967</a>
              </div>
            </div>
            <div className="contact-block">
              <div className="contact-block__label">Email</div>
              <div className="contact-block__value">
                <a href="mailto:johngrey.fowler@gmail.com">
                  johngrey.fowler@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-block">
              <div className="contact-block__label">Elsewhere</div>
              <div className="contact-block__value">
                <a
                  href="https://www.instagram.com/johnfowlerrestoration"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @johnfowlerrestoration
                </a>
              </div>
            </div>
          </div>

            {/* Leave out for now until for is set up */}
          {/* <ContactForm /> */}
        </div>
      </section>
    </>
  );
}
