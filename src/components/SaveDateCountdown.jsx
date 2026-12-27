import React, { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { spawnPetalBurst } from './OpeningEnvelopeGate';

function getTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  return { days, hours, mins, secs, reached: diff === 0 };
}

export function buildGoogleCalendarUrl(event, coupleLabel) {
  const text = encodeURIComponent(`${event.title} — ${coupleLabel}`);
  const details = encodeURIComponent(`${event.note}\n\nTiming: ${event.time}`);
  const location = encodeURIComponent(event.fullAddress);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${event.calendarStart}/${event.calendarEnd}&details=${details}&location=${location}`;
}

export default function SaveDateCountdown({ config }) {
  const [scrollOpen, setScrollOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(config.countdown.targetIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(config.countdown.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.countdown.targetIso]);

  const handleToggleScroll = (e) => {
    if (!scrollOpen) {
      const rect = e.currentTarget.getBoundingClientRect();
      spawnPetalBurst(rect.left + rect.width / 2, rect.top, 16);
    }
    setScrollOpen((prev) => !prev);
  };

  const nikahEvent = config.events[0];
  const coupleLabel = `${config.couple.bride.firstName} & ${config.couple.groom.firstName}`;
  const headline = config.countdown.dateHeadline;

  return (
    <section id="countdown" className="section section--parchment islamic-lattice-bg--subtle">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="sec-eyebrow">Save The Date</p>
          <h2 className="sec-title">Pull to Reveal</h2>
          <p className="sec-subtitle">
            Tap the emerald-gold tassel to unroll the royal wedding date scroll
          </p>
        </div>

        <div className="reveal">
          <div className={`scroll-reveal-widget ${scrollOpen ? 'is-open' : ''}`}>
            <div className="scroll-rod" aria-hidden="true" />
            <div className="scroll-paper">
              <div className="scroll-paper__inner">
                <p className="scroll-day">{headline.dayName}</p>
                <p className="scroll-num foil-text">{headline.dayNumber}</p>
                <p className="scroll-month">{headline.month}</p>
                <p className="scroll-year">{headline.year}</p>
                <p className="scroll-sub">{headline.subline}</p>
              </div>
            </div>
            <div className="scroll-rod" aria-hidden="true" />

            <button
              type="button"
              className="scroll-tassel-btn"
              onClick={handleToggleScroll}
              aria-expanded={scrollOpen}
              aria-label={scrollOpen ? 'Fold Save the Date scroll' : 'Pull tassel to reveal the wedding date'}
            >
              <span className="scroll-tassel-cord" aria-hidden="true" />
              <span className="scroll-tassel-knot" aria-hidden="true" />
              <span className="scroll-tassel-fringe" aria-hidden="true" />
              <span className="scroll-tassel-hint">
                {scrollOpen ? 'Tap to Fold Scroll' : 'Tap Tassel to Unroll'}
              </span>
            </button>
          </div>
        </div>

        <div className="countdown-wrap reveal">
          <p className="countdown-label">
            {timeLeft.reached
              ? 'The blessed Nikah day has arrived — Barakallahu Lakuma'
              : config.countdown.label}
          </p>

          <div className="countdown-grid" aria-live="polite">
            <div className="countdown-box">
              <div className="countdown-box__num">{String(timeLeft.days).padStart(2, '0')}</div>
              <div className="countdown-box__unit">Days</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-box__num">{String(timeLeft.hours).padStart(2, '0')}</div>
              <div className="countdown-box__unit">Hours</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-box__num">{String(timeLeft.mins).padStart(2, '0')}</div>
              <div className="countdown-box__unit">Mins</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-box__num">{String(timeLeft.secs).padStart(2, '0')}</div>
              <div className="countdown-box__unit">Secs</div>
            </div>
          </div>

          <a
            href={buildGoogleCalendarUrl(nikahEvent, coupleLabel)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal"
          >
            <CalendarPlus size={15} />
            <span>Add Nikah to Calendar</span>
          </a>
        </div>
      </div>
    </section>
  );
}
