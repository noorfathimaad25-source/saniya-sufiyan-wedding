import React, { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PhotoFrame } from './IslamicMotifs';

const CATEGORIES = ['All', 'Bride', 'Groom', 'Couple', 'Family'];

export default function GallerySection({ items, onOpenLightbox }) {
  const [activeIndex, setActiveIndex] = useState(1);
  const [filter, setFilter] = useState('All');
  const touchStartX = useRef(0);

  const filteredItems = useMemo(() => {
    if (filter === 'All') return items;
    return items.filter((item) => item.category === filter);
  }, [items, filter]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) handlePrev();
    else if (delta < -45) handleNext();
  };

  return (
    <section id="gallery" className="section section--parchment islamic-lattice-bg--subtle">
      <div className="wrap wrap--wide">
        <div className="sec-head reveal">
          <p className="sec-eyebrow">Memories &amp; Portraits</p>
          <h2 className="sec-title">Photo Gallery</h2>
          <p className="sec-subtitle">
            Dedicated royal frames ready for Saniya, Sufiyan, couple portraits, and MK Family photographs
          </p>
        </div>

        {/* 3D Arch Polaroid Carousel (Inspired by Reference #story) */}
        <div
          className="carousel-stage reveal"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {items.map((item, idx) => {
            let offset = idx - activeIndex;
            if (offset > items.length / 2) offset -= items.length;
            if (offset < -items.length / 2) offset += items.length;

            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const translateX = offset * 140;
            const translateZ = -abs * 120;
            const rotateY = offset * -18;
            const scale = offset === 0 ? 1 : abs === 1 ? 0.84 : 0.7;

            return (
              <div
                key={item.id}
                className="polaroid-card"
                style={{
                  opacity: visible ? (offset === 0 ? 1 : abs === 1 ? 0.76 : 0.35) : 0,
                  zIndex: 10 - abs,
                  pointerEvents: visible ? 'auto' : 'none',
                  transform: `translate3d(${translateX}px, ${abs * 10}px, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                }}
                onClick={() => {
                  if (offset === 0) onOpenLightbox(item);
                  else setActiveIndex(idx);
                }}
              >
                <PhotoFrame
                  src={item.src}
                  alt={item.title}
                  label={item.placeholderLabel}
                  hint={item.placeholderHint}
                  aspect="portrait"
                  variant="arch"
                />
                <p className="polaroid-card__caption">{item.title}</p>
                <p className="polaroid-card__sub">{item.caption}</p>
              </div>
            );
          })}
        </div>

        <div className="carousel-controls reveal">
          <button
            type="button"
            className="carousel-arrow"
            onClick={handlePrev}
            aria-label="Previous photo"
          >
            <ChevronLeft size={16} />
          </button>
          <div className="carousel-dots">
            {items.map((item, idx) => (
              <button
                key={`dot-${item.id}`}
                type="button"
                className={`carousel-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${item.title}`}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-arrow"
            onClick={handleNext}
            aria-label="Next photo"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Category Filter Grid */}
        <div className="gallery-filters reveal" role="tablist" aria-label="Filter photo gallery">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              className={`filter-chip ${filter === cat ? 'is-active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid reveal">
          {filteredItems.map((item) => (
            <div key={`grid-${item.id}`} className="gallery-grid-item">
              <PhotoFrame
                src={item.src}
                alt={item.title}
                label={item.placeholderLabel}
                hint={item.placeholderHint}
                aspect="portrait"
                variant="rounded"
                onClick={() => onOpenLightbox(item)}
              />
              <p className="gallery-grid-item__title">{item.title}</p>
              <p className="gallery-grid-item__cat">{item.category}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
