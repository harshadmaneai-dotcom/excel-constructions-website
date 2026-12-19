'use client';

import { useState } from 'react';
import { galleryCategories, galleryItems } from '@/lib/site';

export default function PortfolioGallery() {
  const [active, setActive] = useState<string>(galleryCategories[0].key);
  const items = galleryItems.filter((item) => item.category === active);

  return (
    <div className="portfolio">
      <div className="pf-filters" role="tablist" aria-label="Project categories">
        {galleryCategories.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={active === c.key}
            aria-controls="pf-grid"
            id={`pf-tab-${c.key}`}
            className={active === c.key ? 'is-active' : undefined}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="pf-grid" id="pf-grid" role="tabpanel" aria-labelledby={`pf-tab-${active}`}>
        {items.map((item) => (
          <figure key={item.src} className="pf-item">
            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" width={900} height={675} />
          </figure>
        ))}
      </div>
    </div>
  );
}
