import React, { useMemo } from 'react';
import { Copy } from 'lucide-react';
import { FanoosLantern, SectionDivider, WaxSealBadge } from './IslamicMotifs';

export default function ClosingFooter({ config, onCopy }) {
  const lanterns = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => ({
        id: i,
        left: `${6 + i * 14}%`,
        size: 32 + (i % 3) * 10,
        dur: `${16 + (i % 4) * 3.5}s`,
        delay: `${-(i * 2.8)}s`,
        sway: `${i % 2 === 0 ? 22 : -22}px`,
      })),
    []
  );

  return (
    <footer id="closing" className="closing-section islamic-lattice-bg">
      <div className="rising-lanterns" aria-hidden="true">
        {lanterns.map((l) => (
          <div
            key={`rl-${l.id}`}
            className="rising-lantern"
            style={{
              left: l.left,
              '--dur': l.dur,
              '--delay': l.delay,
              '--sway': l.sway,
            }}
          >
            <FanoosLantern size={l.size} />
          </div>
        ))}
      </div>

      <div className="closing-card reveal">
        <p className="sec-eyebrow sec-eyebrow--light">{config.closing.eyebrow}</p>
        <h2 className="closing-heading foil-text--light">{config.closing.heading}</h2>
        <p className="closing-text">{config.closing.subText}</p>

        <SectionDivider light variant="crescent" />

        <p className="closing-signoff">{config.closing.signOff}</p>

        <div className="closing-seal">
          <WaxSealBadge initials={config.couple.sealInitials} size={86} />
        </div>

        <button
          type="button"
          className="hashtag-pill"
          onClick={() => onCopy(config.couple.hashtag, `Copied ${config.couple.hashtag}`)}
        >
          <span>{config.couple.hashtag}</span>
          <Copy size={12} />
        </button>

        <p className="creator-credit">{config.closing.credit}</p>
      </div>
    </footer>
  );
}
