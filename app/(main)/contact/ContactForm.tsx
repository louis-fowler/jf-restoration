"use client";

export default function ContactForm() {
  return (
    <form
      className="contact-form"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="contact-form__head">
        <div className="eyebrow">Send a message</div>
        <h2>
          Tell us about the <em>piece.</em>
        </h2>
      </div>

      <label>
        Your name
        <input type="text" placeholder="Jane Cooper" />
      </label>

      <div className="contact-form__row">
        <label>
          Email
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>
          Phone
          <input type="tel" placeholder="021 …" />
        </label>
      </div>

      <label>
        What can we help with?
        <select>
          <option>Small restoration</option>
          <option>Complete overhaul</option>
          <option>French polish &amp; shellac</option>
          <option>Item for sale enquiry</option>
          <option>General question</option>
        </select>
      </label>

      <label>
        Describe the piece
        <textarea
          rows={5}
          placeholder="Age, timber, what needs attention…"
        />
      </label>

      <button className="btn btn-primary" type="submit">
        Send enquiry <span className="arrow">→</span>
      </button>

      <p className="contact-form__note">
        We try to reply within two working days. For urgent questions, the
        phone is quickest.
      </p>
    </form>
  );
}

ContactForm.displayName = "ContactForm";
