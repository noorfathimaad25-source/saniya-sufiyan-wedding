import React, { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus } from 'lucide-react';

export default function RsvpSection({ config, onCopy }) {
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [selectedEvents, setSelectedEvents] = useState(['nikah', 'walima']);
  const [note, setNote] = useState('');

  const cleanedPhone = (config.contact.whatsappNumber || '').replace(/[^\d]/g, '');

  const toggleEvent = (id) => {
    setSelectedEvents((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const whatsappMessage = useMemo(() => {
    const nameLine = guestName.trim() || '[Your Name]';
    if (attending === 'no') {
      return [
        `Assalamu Alaikum!`,
        `RSVP for ${config.couple.bride.firstName} & ${config.couple.groom.firstName}'s Wedding`,
        `Name: ${nameLine}`,
        `Attending: Sadly unable to attend`,
        note.trim() ? `Message / Duas: ${note.trim()}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    const eventNames = config.events
      .filter((e) => selectedEvents.includes(e.id))
      .map((e) => `${e.title} (${e.dateDisplay})`)
      .join(', ');

    return [
      `Assalamu Alaikum!`,
      `RSVP for ${config.couple.bride.firstName} & ${config.couple.groom.firstName}'s Wedding`,
      `Name: ${nameLine}`,
      `Attending: Joyfully yes (In Sha Allah)`,
      `Guests: ${guestCount}`,
      eventNames ? `Events: ${eventNames}` : '',
      note.trim() ? `Message / Duas: ${note.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  }, [attending, config, guestCount, guestName, note, selectedEvents]);

  const whatsappUrl = `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="rsvp" className="section">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="sec-eyebrow">Kindly Respond</p>
          <h2 className="sec-title">Will You Join Us?</h2>
          <p className="sec-subtitle">{config.contact.rsvpDeadline}</p>
        </div>

        <form
          className="rsvp-card reveal"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
          }}
        >
          <div className="form-field">
            <label htmlFor="rsvp-name" className="form-label">
              Your Full Name
            </label>
            <input
              id="rsvp-name"
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </div>

          <div className="form-field">
            <span className="form-label">Attendance</span>
            <div className="segmented-toggle" role="group" aria-label="Attendance selection">
              <button
                type="button"
                className={`segmented-btn ${attending === 'yes' ? 'is-active' : ''}`}
                onClick={() => setAttending('yes')}
              >
                Joyfully Yes
              </button>
              <button
                type="button"
                className={`segmented-btn ${attending === 'no' ? 'is-active' : ''}`}
                onClick={() => setAttending('no')}
              >
                Sadly No
              </button>
            </div>
          </div>

          {attending === 'yes' ? (
            <>
              <div className="form-field">
                <span className="form-label">Events Attending</span>
                <div className="event-checks">
                  {config.events.map((ev) => {
                    const checked = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={`check-${ev.id}`}
                        type="button"
                        className={`event-check-pill ${checked ? 'is-checked' : ''}`}
                        onClick={() => toggleEvent(ev.id)}
                        aria-pressed={checked}
                      >
                        <Check size={14} opacity={checked ? 1 : 0.25} />
                        <span>{ev.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-field">
                <span className="form-label">Number of Guests</span>
                <div className="stepper-row">
                  <span style={{ fontSize: '1.04rem', color: 'var(--ink)' }}>
                    Total attending (including you)
                  </span>
                  <div className="stepper-controls">
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      aria-label="Decrease guests"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="stepper-count">{guestCount}</span>
                    <button
                      type="button"
                      className="stepper-btn"
                      onClick={() => setGuestCount((c) => Math.min(20, c + 1))}
                      aria-label="Increase guests"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : null}

          <div className="form-field">
            <label htmlFor="rsvp-note" className="form-label">
              A Note or Dua for the Couple (Optional)
            </label>
            <textarea
              id="rsvp-note"
              rows={3}
              className="form-textarea"
              placeholder="Write your wishes or prayers for Saniya & Sufiyan..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="btn-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal"
              style={{ width: '100%' }}
            >
              <MessageCircle size={15} />
              <span>Send RSVP on WhatsApp</span>
            </a>
            <button
              type="button"
              className="btn-outline"
              onClick={() => onCopy(whatsappMessage, 'RSVP message copied to clipboard')}
              style={{ width: '100%' }}
            >
              <Copy size={14} />
              <span>Copy RSVP Message</span>
            </button>
          </div>

          <p className="rsvp-note">
            {cleanedPhone
              ? `Opens WhatsApp addressed to +${cleanedPhone}.`
              : `Note: WhatsApp number placeholder — set contact.whatsappNumber in src/config/weddingConfig.js to direct messages automatically.`}
          </p>
        </form>
      </div>
    </section>
  );
}
