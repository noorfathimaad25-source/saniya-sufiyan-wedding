import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CalendarPlus, Clock, MapPin, Navigation } from 'lucide-react';
import { CornerArabesque, CrescentFinial, RubElHizb, SectionDivider } from './IslamicMotifs';
import { buildGoogleCalendarUrl } from './SaveDateCountdown';

export default function EventsAndTimeline({ config }) {
  const [nikah, walima] = config.events;
  const coupleLabel = `${config.couple.bride.firstName} & ${config.couple.groom.firstName}`;
  const timelineRef = useRef(null);
  const [riderTop, setRiderTop] = useState(0);

  useEffect(() => {
    const updateRider = () => {
      if (!timelineRef.current) return;
      const rect = timelineRef.current.getBoundingClientRect();
      const viewMid = window.innerHeight * 0.52;
      const progress = Math.min(1, Math.max(0, (viewMid - rect.top) / Math.max(1, rect.height)));
      const maxTravel = Math.max(0, rect.height - 32);
      setRiderTop(progress * maxTravel);
    };
    updateRider();
    window.addEventListener('scroll', updateRider, { passive: true });
    window.addEventListener('resize', updateRider);
    return () => {
      window.removeEventListener('scroll', updateRider);
      window.removeEventListener('resize', updateRider);
    };
  }, []);

  return (
    <>
      {/* 7. NIKAH CEREMONY */}
      <section id="nikah" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">The Sacred Union</p>
            <h2 className="sec-title">Nikah Ceremony</h2>
            <p className="sec-subtitle">
              We warmly invite your presence and heartfelt duas as two souls unite in faith
            </p>
          </div>

          <article className="nikah-card reveal">
            <div className="nikah-card__art islamic-lattice-bg">
              <CornerArabesque position="tl" />
              <CornerArabesque position="tr" />
              <CrescentFinial size={36} />
              <p className="nikah-card__arabic">{nikah.arabicTag}</p>
              <h3 className="sec-title sec-title--light" style={{ fontSize: '2.5rem' }}>
                {nikah.title}
              </h3>
              <span className="nikah-card__date-pill">{nikah.shortDate}</span>
            </div>

            <div className="nikah-card__body">
              <p style={{ margin: '0 auto', maxWidth: 420, fontSize: '1.1rem', color: 'var(--ink-muted)' }}>
                {nikah.note}
              </p>

              <div className="event-detail-list">
                <div className="event-detail-row">
                  <Calendar size={16} />
                  <span>
                    <strong>{nikah.weekday}, {nikah.dateDisplay}</strong>
                  </span>
                </div>
                <div className="event-detail-row">
                  <Clock size={16} />
                  <span>{nikah.time}</span>
                </div>
                <div className="event-detail-row">
                  <MapPin size={16} />
                  <span>
                    <strong>{nikah.venueName}</strong>, {nikah.venueArea}
                  </span>
                </div>
              </div>

              <div className="btn-row">
                <a
                  href={nikah.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal"
                >
                  <Navigation size={14} />
                  <span>Google Maps Directions</span>
                </a>
                <a
                  href={buildGoogleCalendarUrl(nikah, coupleLabel)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  <CalendarPlus size={14} />
                  <span>Save Date</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 8. GRAND RECEPTION / WALIMA (Theatrical Emerald Spotlight Stage) */}
      <section id="walima" className="walima-stage islamic-lattice-bg">
        <div className="walima-stage__valance" aria-hidden="true" />
        <div className="wrap">
          <div className="walima-card reveal">
            <CornerArabesque position="tl" />
            <CornerArabesque position="tr" />
            <CornerArabesque position="bl" />
            <CornerArabesque position="br" />

            <p className="sec-eyebrow sec-eyebrow--light">You Are Cordially Invited To The</p>
            <p className="nikah-card__arabic" style={{ fontSize: '1.9rem', margin: '4px 0 0' }}>
              {walima.arabicTag}
            </p>
            <h2 className="sec-title foil-text--light" style={{ fontSize: 'clamp(2.4rem, 7vw, 3.3rem)' }}>
              {walima.title}
            </h2>

            <div style={{ margin: '18px 0' }}>
              <SectionDivider light variant="star" />
            </div>

            <p style={{ margin: '0 auto 18px', maxWidth: 380, fontSize: '1.08rem', color: 'rgba(250,246,238,0.88)' }}>
              {walima.note}
            </p>

            <p style={{ fontFamily: 'var(--font-display)', fontSize: '0.88rem', letterSpacing: '0.18em', color: 'var(--gold-light)', margin: '0 0 6px' }}>
              {walima.weekday.toUpperCase()}, {walima.dateDisplay.toUpperCase()}
            </p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.82rem', color: 'rgba(244,228,180,0.8)', margin: '0 0 10px' }}>
              Timing: {walima.time}
            </p>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--ivory)', margin: 0 }}>
              <strong>{walima.venueName}</strong>, {walima.venueArea}
            </p>

            <div className="walima-card__tag">
              <RubElHizb size={14} />
              <span>{walima.attireLabel}</span>
            </div>

            <div className="btn-row" style={{ marginTop: 24 }}>
              <a
                href={walima.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                <Navigation size={14} />
                <span>Get Directions</span>
              </a>
              <a
                href={buildGoogleCalendarUrl(walima, coupleLabel)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline btn-outline--light"
              >
                <CalendarPlus size={14} />
                <span>Add to Calendar</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. WEDDING EVENT TIMELINE (Parchment / Patrika Style) */}
      <section id="timeline" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">The Celebrations</p>
            <h2 className="sec-title">Wedding Timeline</h2>
            <p className="sec-subtitle">
              Two blessed days of prayer, family, and joyous celebration
            </p>
          </div>

          <div className="timeline" ref={timelineRef}>
            <div className="timeline__track" aria-hidden="true" />
            <div
              className="timeline__rider"
              style={{ top: `${riderTop}px` }}
              aria-hidden="true"
            >
              <CrescentFinial size={18} />
            </div>

            {config.events.map((ev) => (
              <div key={`tl-${ev.id}`} className="timeline-item reveal">
                <span className="timeline-day-pill">
                  {ev.dayLabel} · {ev.weekday}, {ev.dateDisplay}
                </span>

                <div className="patrika-card">
                  <div className="patrika-card__top">
                    <h3 className="patrika-card__title">{ev.title}</h3>
                    <span className="patrika-card__ar">{ev.arabicTag}</span>
                  </div>
                  <p className="patrika-card__time">{ev.time}</p>
                  <p className="patrika-card__venue">
                    {ev.venueName}, {ev.venueArea}
                  </p>
                  <div className="patrika-card__links">
                    <a
                      href={buildGoogleCalendarUrl(ev, coupleLabel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="patrika-link"
                    >
                      <CalendarPlus size={13} />
                      <span>Add to Calendar</span>
                    </a>
                    <a
                      href={ev.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="patrika-link"
                    >
                      <Navigation size={13} />
                      <span>Directions</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
