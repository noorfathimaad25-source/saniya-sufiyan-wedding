import React, { useState, useEffect, useCallback } from 'react';
import { FanoosLantern, WaxSealBadge } from './IslamicMotifs';

export function spawnPetalBurst(originX, originY, count = 20) {
  for (let i = 0; i < count; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'burst-petal';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance = 90 + Math.random() * 190;
    petal.style.left = `${originX}px`;
    petal.style.top = `${originY}px`;
    petal.style.setProperty('--tx', `${Math.cos(angle) * distance}px`);
    petal.style.setProperty('--ty', `${Math.sin(angle) * distance - 40}px`);
    petal.style.setProperty('--rot', `${(Math.random() - 0.5) * 520}deg`);
    document.body.appendChild(petal);
    window.setTimeout(() => petal.remove(), 1450);
  }
}

export default function OpeningEnvelopeGate({ config, isOpen, onComplete }) {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'untying' | 'opening' | 'hidden'

  useEffect(() => {
    if (!isOpen) {
      setStage('hidden');
    } else {
      setStage('sealed');
    }
  }, [isOpen]);

  const handleBreakSeal = useCallback(
    (e) => {
      if (stage !== 'sealed') return;
      const rect = e.currentTarget.getBoundingClientRect();
      spawnPetalBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
      setStage('untying');

      window.setTimeout(() => {
        setStage('opening');
      }, 950);

      window.setTimeout(() => {
        setStage('hidden');
        onComplete();
      }, 2150);
    },
    [stage, onComplete]
  );

  const stageClass =
    stage === 'untying'
      ? 'is-untying'
      : stage === 'opening'
        ? 'is-untying is-opening'
        : stage === 'hidden'
          ? 'is-hidden'
          : '';

  return (
    <div
      className={`gate-overlay ${stageClass}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open Saniya and Sufiyan wedding invitation"
      aria-hidden={stage === 'hidden'}
    >
      <div className="gate-valance" aria-hidden="true" />
      <FanoosLantern className="gate-lantern gate-lantern--left" size={44} />
      <FanoosLantern className="gate-lantern gate-lantern--right" size={44} />

      <div className="gate-door gate-door--left" aria-hidden="true" />
      <div className="gate-door gate-door--right" aria-hidden="true" />

      <div className="gate-center">
        <div className="gate-top-caption">
          <p className="gate-eyebrow">Royal Wedding Invitation</p>
          <h2 className="gate-names foil-text--light">
            {config.couple.bride.firstName} &amp; {config.couple.groom.firstName}
          </h2>
          <p className="gate-date">
            {config.couple.displayDateRange} · {config.couple.locationTag}
          </p>
        </div>

        <div className="gate-envelope" onClick={handleBreakSeal}>
          {/* Inner letter peeking up as the ribbon unties */}
          <div className="gate-envelope__letter" aria-hidden="true">
            <span className="gate-envelope__letter-bismillah">
              {config.quranVerse.bismillah}
            </span>
            <span className="gate-envelope__letter-names">
              {config.couple.bride.firstName} &amp; {config.couple.groom.firstName}
            </span>
          </div>

          {/* 4 Envelope Flaps */}
          <div className="gate-envelope__flap gate-envelope__flap--left" aria-hidden="true" />
          <div className="gate-envelope__flap gate-envelope__flap--right" aria-hidden="true" />
          <div className="gate-envelope__flap gate-envelope__flap--bottom" aria-hidden="true" />
          <div className="gate-envelope__flap gate-envelope__flap--top" aria-hidden="true" />

          {/* Satin Gold Ribbons */}
          <div className="gate-ribbon-v" aria-hidden="true" />
          <div className="gate-ribbon-h" aria-hidden="true">
            <span className="gate-ribbon-half gate-ribbon-half--left" />
            <span className="gate-ribbon-half gate-ribbon-half--right" />
          </div>

          {/* Tied Bow */}
          <div className="gate-bow" aria-hidden="true">
            <span className="gate-bow__loop gate-bow__loop--left" />
            <span className="gate-bow__loop gate-bow__loop--right" />
            <span className="gate-bow__tail gate-bow__tail--left" />
            <span className="gate-bow__tail gate-bow__tail--right" />
          </div>

          {/* Rotating delicate gold halo around wax seal */}
          <svg
            className="gate-seal-halo"
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="90"
              cy="90"
              r="76"
              stroke="#DFC076"
              strokeWidth="0.9"
              strokeDasharray="4 6"
            />
            <circle cx="90" cy="90" r="66" stroke="#F4E4B4" strokeWidth="0.6" opacity="0.55" />
            <circle cx="90" cy="14" r="3" fill="#F4E4B4" />
            <circle cx="166" cy="90" r="2.2" fill="#DFC076" />
            <circle cx="90" cy="166" r="3" fill="#F4E4B4" />
            <circle cx="14" cy="90" r="2.2" fill="#DFC076" />
          </svg>

          <button
            type="button"
            className="gate-seal-btn"
            onClick={(e) => {
              e.stopPropagation();
              handleBreakSeal(e);
            }}
            aria-label="Break the golden wax seal to open the wedding invitation"
          >
            <WaxSealBadge initials={config.couple.sealInitials} size={102} />
          </button>
        </div>

        <button type="button" className="gate-prompt" onClick={handleBreakSeal}>
          <span>Tap the Golden Seal to Untie &amp; Open</span>
        </button>
      </div>
    </div>
  );
}
