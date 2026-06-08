"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Small restoration");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, subject, message }),
    });

    setStatus(res.ok ? "success" : "error");
  }

  if (status === "success") {
    return (
      <div className="contact-form contact-form--success">
        <div className="contact-form__head">
          <div className="eyebrow">Message sent</div>
          <h2>
            We&rsquo;ll be in <em>touch.</em>
          </h2>
        </div>
        <p>Thanks for reaching out — we aim to reply within two working days.</p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__head">
        <div className="eyebrow">Send a message</div>
        <h2>
          Tell us about the <em>piece.</em>
        </h2>
      </div>

      <label>
        Your name
        <input
          type="text"
          placeholder="Jane Cooper"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <div className="contact-form__row">
        <label>
          Email
          <input
            type="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label>
          Phone
          <input
            type="tel"
            placeholder="021 …"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </label>
      </div>

      <label>
        What can we help with?
        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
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
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </label>

      {status === "error" && (
        <p className="contact-form__error">
          Something went wrong — please try again or email us directly.
        </p>
      )}

      <button
        className="btn btn-primary"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}{" "}
        <span className="arrow">→</span>
      </button>

      <p className="contact-form__note">
        We try to reply within two working days. For urgent questions, the phone
        is quickest.
      </p>
    </form>
  );
}

ContactForm.displayName = "ContactForm";
