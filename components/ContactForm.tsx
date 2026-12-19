'use client';

import { useState } from 'react';
import { site } from '@/lib/site';

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const phone = String(data.get('phone') || '');
    const subject = String(data.get('subject') || 'Website enquiry');
    const message = String(data.get('message') || '');
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`;
    setSent(true);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form">
      <div className="contact-form__grid">
        <div className="field">
          <label htmlFor="cf-name">Name<span aria-hidden="true">*</span></label>
          <input id="cf-name" name="name" type="text" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email<span aria-hidden="true">*</span></label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="cf-phone">Phone<span aria-hidden="true">*</span></label>
          <input id="cf-phone" name="phone" type="tel" required autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="cf-subject">Subject<span aria-hidden="true">*</span></label>
          <input id="cf-subject" name="subject" type="text" required />
        </div>
        <div className="field field--full">
          <label htmlFor="cf-message">Message<span aria-hidden="true">*</span></label>
          <textarea id="cf-message" name="message" rows={4} required />
        </div>
      </div>
      <div className="contact-form__actions">
        {sent && <span className="contact-form__note" role="status">Opening your email app…</span>}
        <button type="submit">Submit</button>
      </div>
    </form>
  );
}
