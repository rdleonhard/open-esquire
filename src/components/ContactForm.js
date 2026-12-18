"use client";

import { useState } from "react";

const topics = [
  "An offering or fundraise",
  "A fund or investment vehicle",
  "A token, protocol, or DAO",
  "Stablecoins and the GENIUS Act",
  "A compliance program",
  "A regulator or enforcement question",
  "A commercial or product contract",
  "Something else",
];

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
    <form
      onSubmit={handleSubmit}
      action="https://formsubmit.co/b1cd22c342928e9dffbcf98f9ecb7ee7"
      method="POST"
      className="form"
    >
      <input type="hidden" name="_subject" value="New consult request from openesquire.com" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="honey" />
      <div className="form-row">
        <label className="field">
          <span>Name</span>
          <input id="c-name" name="name" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input id="c-email" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label className="field">
        <span>What is this about?</span>
        <select id="c-topic" name="topic" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>What are you building—and your timeline?</span>
        <textarea id="c-message" name="message" rows={5} required />
      </label>
      <div className="form-foot">
        <button type="submit" disabled={sending} className="btn">
          {sending ? "Sending…" : "Request a consult"}
        </button>
        <p role="status" aria-live="polite" className="form-status" data-nohash>
          {status}
        </p>
      </div>
      <p className="fine">
        Please do not send confidential, sensitive, or time-sensitive information through this
        form. Submitting a message does not create an attorney-client relationship.
      </p>
    </form>
  );
}
