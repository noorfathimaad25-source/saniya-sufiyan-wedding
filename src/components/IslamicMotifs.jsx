import React from 'react';
import { Camera } from 'lucide-react';

export function CrescentFinial({ className = '', size = 44 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" opacity="0.55" />
      <path
        d="M36 16a16 16 0 1 0 12.2 26.3A13.5 13.5 0 1 1 36 16Z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M42.5 19.5l1.3 3.1 3.4.3-2.6 2.2.8 3.3-2.9-1.8-2.9 1.8.8-3.3-2.6-2.2 3.4-.3 1.3-3.1Z"
        fill="currentColor"
      />
      <circle cx="32" cy="6" r="1.5" fill="currentColor" />
      <circle cx="32" cy="58" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function RubElHizb({ className = '', size = 28 }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="22" height="22" stroke="currentColor" strokeWidth="1.2" />
      <rect
        x="9"
        y="9"
        width="22"
        height="22"
        transform="rotate(45 20 20)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="20" cy="20" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function SectionDivider({ light = false, variant = 'star' }) {
  return (
    <div className={`orn-divider ${light ? 'orn-divider--light' : ''}`} aria-hidden="true">
      <span className="orn-divider__line orn-divider__line--left" />
      <span className="orn-divider__center">
        {variant === 'crescent' ? (
          <CrescentFinial size={30} />
        ) : (
          <RubElHizb size={26} />
        )}
      </span>
      <span className="orn-divider__line orn-divider__line--right" />
    </div>
  );
}

export function CornerArabesque({ position = 'tl', className = '' }) {
  return (
    <svg
      className={`corner-arabesque corner-arabesque--${position} ${className}`}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 78V20C2 10.1 10.1 2 20 2H78"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M9 72V22C9 14.8 14.8 9 22 9H72"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      <path
        d="M9 40C20 40 24 29 24 24C29 24 40 20 40 9"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.75"
      />
      <path
        d="M17 17L24 24M17 17L21 12M17 17L12 21"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.8"
      />
      <circle cx="17" cy="17" r="2.2" fill="currentColor" />
      <circle cx="40" cy="9" r="1.4" fill="currentColor" opacity="0.75" />
      <circle cx="9" cy="40" r="1.4" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

export function FanoosLantern({ className = '', size = 48 }) {
  return (
    <svg
      className={className}
      width={size}
      height={Math.round(size * 1.9)}
      viewBox="0 0 60 114"
      fill="none"
      aria-hidden="true"
    >
      <line x1="30" y1="0" x2="30" y2="18" stroke="currentColor" strokeWidth="1.4" opacity="0.85" />
      <circle cx="30" cy="19" r="3" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M22 30C22 25 26 22 30 22C34 22 38 25 38 30H22Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(217,184,108,0.14)"
      />
      <path
        d="M16 36L22 30H38L44 36L40 42H20L16 36Z"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="rgba(217,184,108,0.18)"
      />
      <path
        d="M20 42L14 68L22 86H38L46 68L40 42H20Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="url(#fanoosGlow)"
      />
      <path d="M30 42V86M22 42L19 68L25 86M38 42L41 68L35 86" stroke="currentColor" strokeWidth="0.9" opacity="0.75" />
      <path d="M24 58C24 53 30 49 30 49C30 49 36 53 36 58V72H24V58Z" stroke="currentColor" strokeWidth="0.9" opacity="0.8" />
      <circle cx="30" cy="63" r="4.5" fill="#FFF3C4" opacity="0.9" />
      <path d="M22 86L19 92H41L38 86H22Z" stroke="currentColor" strokeWidth="1.2" fill="rgba(217,184,108,0.18)" />
      <path d="M25 92L30 100L35 92" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="30" cy="106" r="2.2" fill="currentColor" />
      <defs>
        <radialGradient id="fanoosGlow" cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#FFE89C" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#C99E4E" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0A3628" stopOpacity="0.35" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function WaxSealBadge({ initials = 'SS', size = 104, className = '' }) {
  return (
    <div
      className={`wax-seal-badge ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="wax-seal-badge__svg">
        <defs>
          <radialGradient id="goldSealGrad" cx="34%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#F5E3AF" />
            <stop offset="38%" stopColor="#D4AF5F" />
            <stop offset="76%" stopColor="#9E762F" />
            <stop offset="100%" stopColor="#6E4E1B" />
          </radialGradient>
        </defs>
        {/* Organic scalloped wax edge */}
        <path
          d="M60 4C67 4 72 8 78 10C84 12 91 12 95 17C100 22 100 29 104 35C108 41 115 45 116 52C117 59 113 65 112 72C111 79 113 86 108 92C103 98 96 99 90 104C84 109 80 115 72 116C65 117 59 113 52 113C45 113 39 116 32 112C25 108 23 101 18 96C12 90 6 86 5 79C4 72 8 66 8 59C8 52 4 46 6 39C8 32 14 29 18 23C23 17 26 11 33 8C40 5 46 8 52 6C55 5 57 4 60 4Z"
          fill="url(#goldSealGrad)"
          stroke="#593E14"
          strokeWidth="1.2"
        />
        <circle cx="60" cy="60" r="42" fill="none" stroke="#F8E8BA" strokeWidth="1" opacity="0.7" />
        <circle
          cx="60"
          cy="60"
          r="37"
          fill="rgba(90,62,18,0.18)"
          stroke="#6A4A17"
          strokeWidth="1.3"
          strokeDasharray="2.5 2.5"
        />
        {/* Tiny crescent above initials */}
        <path
          d="M61.8 31a6.2 6.2 0 1 0 4.6 10.2 5.2 5.2 0 1 1-4.6-10.2Z"
          fill="#4E350F"
          opacity="0.88"
        />
        <text
          x="60"
          y="71"
          textAnchor="middle"
          fill="#402A09"
          fontFamily="Cinzel, serif"
          fontWeight="700"
          fontSize="28"
          letterSpacing="3"
        >
          {initials}
        </text>
        <circle cx="60" cy="86" r="2" fill="#4E350F" opacity="0.7" />
      </svg>
    </div>
  );
}

export function PhotoFrame({
  src,
  alt,
  label,
  hint,
  aspect = 'portrait',
  variant = 'arch',
  onClick,
  dark = false,
}) {
  const aspectClass = `photo-frame--${aspect}`;
  const variantClass = `photo-frame--${variant}`;

  return (
    <button
      type="button"
      className={`photo-frame ${aspectClass} ${variantClass} ${dark ? 'photo-frame--dark' : ''}`}
      onClick={onClick}
      aria-label={src ? alt : `Photo placeholder: ${label}`}
    >
      <span className="photo-frame__inner-border" aria-hidden="true" />
      {src ? (
        <img src={src} alt={alt} className="photo-frame__img" loading="lazy" />
      ) : (
        <span className="photo-frame__placeholder">
          <span className="photo-frame__pattern" aria-hidden="true" />
          <span className="photo-frame__icon-ring">
            <Camera size={22} strokeWidth={1.4} />
          </span>
          <span className="photo-frame__eyebrow">PHOTO PLACEHOLDER</span>
          <span className="photo-frame__label">{label}</span>
          {hint ? <span className="photo-frame__hint">{hint}</span> : null}
        </span>
      )}
    </button>
  );
}
