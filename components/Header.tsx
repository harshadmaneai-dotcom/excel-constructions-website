'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/lib/site';
import { Icon } from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="site-logo" aria-label={`${site.fullName} - Home`}>
          <img src="/images/excel-logo.png" alt="Excel Constructions logo" width={150} height={150} />
        </Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} size={28} strokeWidth={2} />
        </button>
      </div>

      <div className={`menu-overlay${open ? ' is-open' : ''}`} id="site-menu" aria-hidden={!open}>
        <nav className="menu-panel" aria-label="Main menu">
          <button type="button" className="menu-panel__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <Icon name="close" size={26} strokeWidth={2} />
          </button>
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={pathname === item.href ? 'is-active' : undefined}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-panel__contact">
            <a href={site.phoneHref} tabIndex={open ? 0 : -1}>{site.phoneLabel}</a>
            <a href={site.emailHref} tabIndex={open ? 0 : -1}>{site.email}</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
