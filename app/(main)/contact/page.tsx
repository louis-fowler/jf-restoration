export default function ContactPage() {
  return (
    <div className="page">
      <div className="container">
        <div className="contact__grid">
          <div>
            <h2 className="contact__heading">Hours:</h2>
            <p className="contact__text">Monday – Friday: 8am – 8pm</p>
            <p className="contact__text">Weekends: by appointment</p>
          </div>

          <div>
            <h2 className="contact__heading">Contact:</h2>
            <p className="contact__text">
              Ph:{" "}
              <a href="tel:+6493609945" className="contact__link">
                (09) 360 9945
              </a>
            </p>
            <p className="contact__text">
              Mobile:{" "}
              <a href="tel:+64210276994" className="contact__link">
                (021) 0276 9947
              </a>
            </p>
            <p className="contact__text">
              Email:{" "}
              <a
                href="mailto:johngfowler@gmail.com"
                className="contact__link"
              >
                johngfowler@gmail.com
              </a>
            </p>
            <a
              href="https://www.instagram.com/johnfowlerrestoration"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__instagram"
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
              <span>Instagram</span>
            </a>
          </div>

          <div>
            <h2 className="contact__heading">Address:</h2>
            <p className="contact__text">5 Tuarangi Rd, Grey Lynn</p>
            <p className="contact__text">Auckland 1021</p>
            <p className="contact__text">New Zealand</p>
          </div>
        </div>

        <iframe
          src="https://maps.google.com/maps?q=5+Tuarangi+Rd,+Grey+Lynn,+Auckland+1021,+New+Zealand&output=embed"
          className="contact__map"
          loading="lazy"
          title="John Fowler Restoration location"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}
