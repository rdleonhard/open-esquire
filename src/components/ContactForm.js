"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/b1cd22c342928e9dffbcf98f9ecb7ee7",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        },
      );
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message ?? `Request failed: ${response.status}`);
      }
      form.reset();
      setStatus("Thank you — your message has been sent.");
    } catch {
      setStatus(
        "Something went wrong sending your message. Please try again in a moment.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="oe-form">
      <input
        type="hidden"
        name="_subject"
        value="New consult request from openesquire.com"
      />
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="oe-honey"
      />
      <div className="oe-form-row">
        <label className="oe-field">
          <span>Name</span>
          <input name="name" autoComplete="name" required />
        </label>
        <label className="oe-field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label className="oe-field">
        <span>What are you building—and your timeline?</span>
        <textarea name="message" rows={5} required />
      </label>
      <div className="oe-actions" style={{ marginTop: 0 }}>
        <button type="submit" disabled={sending} className="oe-btn">
          {sending ? "Sending…" : "Request a consult"}
        </button>
      </div>
      <p role="status" aria-live="polite" className="oe-status">
        {status}
      </p>
      <p className="oe-note">
        Please do not send confidential, sensitive, or time-sensitive
        information through this form. Submitting a message does not create an
        attorney-client relationship.
      </p>
    </form>
  );
}
