import React, { useState } from 'react';
import { Car, Clock, Copy, Home, Navigation, Plus } from 'lucide-react';

function renderTravelIcon(name) {
  switch (name) {
    case 'car':
      return <Car size={18} strokeWidth={1.5} />;
    case 'home':
      return <Home size={18} strokeWidth={1.5} />;
    default:
      return <Clock size={18} strokeWidth={1.5} />;
  }
}

export default function VenuesAndTravel({ config, onCopy }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* 11. VENUE DETAILS & ILLUSTRATED ROUTE CARDS */}
      <section id="venues" className="section">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">Location &amp; Directions</p>
            <h2 className="sec-title">How to Reach</h2>
            <p className="sec-subtitle">
              Venue details and direct Google Maps links for both wedding celebrations
            </p>
          </div>

          <div className="venue-grid">
            {config.events.map((ev, idx) => (
              <article key={`venue-${ev.id}`} className="route-card reveal">
                <div className="route-card__map">
                  <svg
                    className="route-svg"
                    viewBox="0 0 420 130"
                    fill="none"
                    aria-hidden="true"
                  >
                    {/* Faint architectural grid lines */}
                    <path
                      d="M0 35H420M0 78H420M70 0V130M180 0V130M310 0V130"
                      stroke="#B88E44"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                    />
                    {/* Animated curved route */}
                    <path
                      d={
                        idx === 0
                          ? 'M52 96 C125 96, 155 40, 235 50 C295 58, 315 88, 354 64'
                          : 'M52 88 C115 40, 195 98, 265 54 C305 32, 332 48, 354 64'
                      }
                      stroke="#0A3628"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="route-dash"
                    />
                    {/* Origin dot */}
                    <circle cx="52" cy={idx === 0 ? 96 : 88} r="7" fill="#B88E44" />
                    <circle cx="52" cy={idx === 0 ? 96 : 88} r="3" fill="#FFFDF8" />
                    <text
                      x="52"
                      y="118"
                      textAnchor="middle"
                      fill="#5C4115"
                      fontFamily="Cinzel, serif"
                      fontSize="9"
                      letterSpacing="1.4"
                    >
                      {ev.routeOriginLabel.toUpperCase()}
                    </text>

                    {/* Destination pulsing pin */}
                    <circle cx="354" cy="64" r="10" fill="#0A3628" className="pin-pulse" />
                    <circle cx="354" cy="64" r="10" fill="#0A3628" stroke="#F4E4B4" strokeWidth="2" />
                    <circle cx="354" cy="64" r="3.5" fill="#F4E4B4" />
                    <text
                      x="354"
                      y="98"
                      textAnchor="middle"
                      fill="#06241B"
                      fontFamily="Cinzel, serif"
                      fontWeight="700"
                      fontSize="9"
                      letterSpacing="1.2"
                    >
                      {ev.id === 'nikah' ? 'KEREBILCHI' : 'HOSUR'}
                    </text>
                  </svg>
                </div>

                <div className="route-card__body">
                  <p className="route-card__tag">
                    {ev.title} · {ev.dateDisplay}
                  </p>
                  <h3 className="route-card__title">{ev.venueName}</h3>
                  <p className="route-card__addr">{ev.fullAddress}</p>

                  <div className="btn-row">
                    <a
                      href={ev.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-royal"
                    >
                      <Navigation size={14} />
                      <span>Open in Google Maps</span>
                    </a>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => onCopy(ev.fullAddress, `${ev.title} address copied`)}
                    >
                      <Copy size={14} />
                      <span>Copy Address</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. TRAVEL INFORMATION & FAQs */}
      <section id="details" className="section section--parchment islamic-lattice-bg--subtle">
        <div className="wrap">
          <div className="sec-head reveal">
            <p className="sec-eyebrow">Helpful Notes</p>
            <h2 className="sec-title">Travel &amp; FAQs</h2>
            <p className="sec-subtitle">
              Placeholder details ready to be updated with your final guest information
            </p>
          </div>

          <div className="travel-list reveal">
            {config.travelInfo.map((info) => (
              <div key={info.title} className="travel-card">
                <span className="travel-card__icon" aria-hidden="true">
                  {renderTravelIcon(info.icon)}
                </span>
                <div>
                  <h3 className="travel-card__title">{info.title}</h3>
                  <p className="travel-card__text">{info.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="sec-head reveal" style={{ marginBottom: 18 }}>
            <p className="sec-eyebrow">Good to Know</p>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                color: 'var(--emerald-900)',
                margin: 0,
              }}
            >
              Frequently Asked Questions
            </h3>
          </div>

          <div className="faq-list reveal">
            {config.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <Plus size={18} className="faq-icon" />
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel__inner">{faq.answer}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
