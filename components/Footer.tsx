'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import { Icon } from './Icons';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  function subscribe(e: React.FormEvent) {
    e.preventDefault();
    const to = site.email;
    const subject = encodeURIComponent('Newsletter subscription - Excel Constructions');
    const body = encodeURIComponent(`Please add this email address to the Excel Constructions newsletter list:\n\n${email}`);
    setSent(true);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  }

  return (
    <footer className="site-footer">
      <div className="foot-news">
        <div className="foot-news__inner">
          <form className="subscribe" onSubmit={subscribe} aria-label="Newsletter subscription">
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
            {sent && <span className="subscribe__note" role="status">Opening your email app…</span>}
          </form>
          <div className="foot-social">
            <h5>Get in touch with us</h5>
            <ul>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <Icon name="instagram" size={18} />
                </a>
              </li>
              <li>
                <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <Icon name="youtube" size={18} />
                </a>
              </li>
              <li>
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <Icon name="whatsapp" size={18} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="foot-dark">
        <div className="container">
          <div className="foot-cols">
            <div className="foot-col foot-col--location">
              <Icon name="map-pin" size={30} />
              <h4>Location</h4>
              <p>
                <a href={site.mapLink} target="_blank" rel="noopener noreferrer">
                  {site.addressLines[0]}<br />{site.addressLines[1]}
                </a>
              </p>
            </div>
            <div className="foot-col foot-col--phone">
              <Icon name="phone" size={30} />
              <h4>Phone</h4>
              <p><a href={site.phoneHref}>{site.phoneLabel}</a></p>
            </div>
            <div className="foot-col foot-col--email">
              <Icon name="mail" size={30} />
              <h4>Email</h4>
              <p>
                <a href={site.emailHref}>{site.email.split('@')[0]}@<wbr />{site.email.split('@')[1]}</a><br />
                <a href={site.websiteUrl} target="_blank" rel="noopener noreferrer">{site.website}</a>
              </p>
            </div>
          </div>
          <p className="copyright">
            © {new Date().getFullYear()} All Rights Reserved | {site.fullName.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
