import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Copy,
  MapPin,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Share2,
  X,
} from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import OpeningEnvelopeGate from './components/OpeningEnvelopeGate';
import AmbientEffects from './components/AmbientEffects';
import SaveDateCountdown, { buildGoogleCalendarUrl } from './components/SaveDateCountdown';
import EventsAndTimeline from './components/EventsAndTimeline';
import GallerySection from './components/GallerySection';
import VenuesAndTravel from './components/VenuesAndTravel';
import RsvpSection from './components/RsvpSection';
import ClosingFooter from './components/ClosingFooter';
import {
  CornerArabesque,
  CrescentFinial,
  PhotoFrame,
  SectionDivider,
} from './components/IslamicMotifs';

const SECTION_CHAPTERS = [
  { id: 'hero', label: 'Invitation' },
  { id: 'quran', label: 'Quran Verse' },
  { id: 'couple', label: 'Saniya & Sufiyan' },
  { id: 'family', label: 'MK Family' },
  { id: 'countdown', label: 'Save The Date' },
  { id: 'nikah', label: 'Nikah · 16 Jan' },
  { id: 'walima', label: 'Walima · 17 Jan' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venues', label: 'Venues' },
  { id: 'details', label: 'Travel & FAQs' },
  { id: 'rsvp', label: 'RSVP' },
  { id: 'closing', label: 'Blessings' },
];

export default function App() {
  const [gateOpen, setGateOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [toast, setToast] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [storyMode, setStoryMode] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);

  const audioRef = useRef(null);
  const toastTimer = useRef(null);
  const storyRaf = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2800);
  }, []);

  const handleCopy = useCallback(
    async (text, successLabel) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(successLabel);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = text;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        helper.remove();
        showToast(successLabel);
      }
    },
    [showToast]
  );

  // Lock body scroll while the royal envelope gate is active
  useEffect(() => {
    if (gateOpen) {
      document.body.classList.add('gate-locked');
    } else {
      document.body.classList.remove('gate-locked');
    }
    return () => document.body.classList.remove('gate-locked');
  }, [gateOpen]);

  // IntersectionObserver for smooth scroll reveals & active chapter tracking
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -50% 0px', threshold: 0.05 }
    );

    SECTION_CHAPTERS.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) chapterObserver.observe(node);
    });

    return () => {
      revealObserver.disconnect();
      chapterObserver.disconnect();
    };
  }, []);

  // Optional Story Mode (auto-scroll tour — pauses cleanly if user interacts)
  useEffect(() => {
    if (!storyMode) {
      if (storyRaf.current) window.cancelAnimationFrame(storyRaf.current);
      return;
    }

    let lastTime = performance.now();
    const step = (now) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 2) {
        setStoryMode(false);
        return;
      }
      window.scrollBy({ top: dt * 0.075, behavior: 'instant' });
      storyRaf.current = window.requestAnimationFrame(step);
    };

    const stopOnUserInput = () => setStoryMode(false);
    storyRaf.current = window.requestAnimationFrame(step);
    window.addEventListener('wheel', stopOnUserInput, { passive: true });
    window.addEventListener('touchstart', stopOnUserInput, { passive: true });

    return () => {
      if (storyRaf.current) window.cancelAnimationFrame(storyRaf.current);
      window.removeEventListener('wheel', stopOnUserInput);
      window.removeEventListener('touchstart', stopOnUserInput);
    };
  }, [storyMode]);

  // Automatically try to play background nasheed on load (or on first click/tap)
  useEffect(() => {
    if (!weddingConfig.audio.src) return;
    const audioEl = audioRef.current;
    if (!audioEl) return;

    const tryPlay = () => {
      audioEl
        .play()
        .then(() => {
          setAudioPlaying(true);
          document.removeEventListener('click', tryPlay);
          document.removeEventListener('touchstart', tryPlay);
        })
        .catch(() => {
          // Browser blocked autoplay until first user interaction
        });
    };

    tryPlay();
    document.addEventListener('click', tryPlay);
    document.addEventListener('touchstart', tryPlay);

    return () => {
      document.removeEventListener('click', tryPlay);
      document.removeEventListener('touchstart', tryPlay);
    };
  }, []);

  // Optional background nasheed audio toggle
  const handleToggleAudio = () => {
    if (!weddingConfig.audio.src) {
      showToast('Add your nasheed MP3 at public/audio/nasheed.mp3 and set audio.src');
      return;
    }
    const audioEl = audioRef.current;
    if (!audioEl) return;
    if (audioPlaying) {
      audioEl.pause();
      setAudioPlaying(false);
    } else {
      audioEl
        .play()
        .then(() => setAudioPlaying(true))
        .catch(() => showToast('Tap again or check audio file path in weddingConfig.js'));
    }
  };

  const handleShare = () => {
    const shareText = `You are cordially invited to the wedding of ${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName} (${weddingConfig.couple.displayDateRange}, ${weddingConfig.couple.locationTag}). With love from MK Family!`;
    if (navigator.share) {
      navigator
        .share({
          title: `${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName} — Wedding Invitation`,
          text: shareText,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      handleCopy(`${shareText}\n${window.location.href}`, 'Invitation link copied to share');
    }
  };

  const handleReplayInvite = () => {
    setStoryMode(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setGateOpen(true);
  };

  const activeChapterObj =
    SECTION_CHAPTERS.find((c) => c.id === activeSection) || SECTION_CHAPTERS[0];
  const coupleLabel = `${weddingConfig.couple.bride.firstName} & ${weddingConfig.couple.groom.firstName}`;

  return (
    <div className="app-shell">
      {/* Hidden configurable optional audio element */}
      {weddingConfig.audio.src ? (
        <audio ref={audioRef} src={weddingConfig.audio.src} loop preload="auto" />
      ) : null}

      {/* Opening Interactive Envelope, Ribbon & Golden Wax Seal */}
      <OpeningEnvelopeGate
        config={weddingConfig}
        isOpen={gateOpen}
        onComplete={() => setGateOpen(false)}
      />

      {/* Ambient Floating Fireflies & Petals */}
      {!gateOpen ? <AmbientEffects /> : null}

      {/* Desktop Pinned Left Royal Stage Panel (inspired by reference split layout) */}
      <aside className="stage-panel" aria-label="Invitation overview">
        <div className="stage-panel__lattice islamic-lattice-bg" aria-hidden="true" />
        <div className="stage-panel__inner">
          <CrescentFinial size={36} />
          <div className="stage-panel__frame">
            <PhotoFrame
              src={weddingConfig.couple.togetherPhoto.src}
              alt={weddingConfig.couple.togetherPhoto.alt}
              label={weddingConfig.couple.togetherPhoto.label}
              hint={weddingConfig.couple.togetherPhoto.hint}
              aspect="portrait"
              variant="arch"
              dark
              onClick={() =>
                setLightboxItem({
                  src: weddingConfig.couple.togetherPhoto.src,
                  title: coupleLabel,
                  caption: weddingConfig.couple.togetherPhoto.label,
                  placeholderLabel: weddingConfig.couple.togetherPhoto.label,
                  placeholderHint: weddingConfig.couple.togetherPhoto.hint,
                })
              }
            />
          </div>
          <h2 className="stage-panel__names foil-text--light">{coupleLabel}</h2>
          <p className="stage-panel__date">
            {weddingConfig.couple.displayDateRange} · {weddingConfig.couple.locationTag}
          </p>
          <div className="stage-panel__chapter">
            <span>{activeChapterObj.label}</span>
          </div>
          <nav className="stage-panel__nav" aria-label="Invitation sections">
            {SECTION_CHAPTERS.slice(0, 12).map((ch) => (
              <a
                key={`nav-${ch.id}`}
                href={`#${ch.id}`}
                className={activeSection === ch.id ? 'is-active' : ''}
              >
                {ch.label}
              </a>
            ))}
          </nav>
        </div>
      </aside>

      {/* Scrollable Invitation Column */}
      <main className="invitation-column">
        {/* 2. HERO SECTION */}
        <section id="hero" className="hero-section islamic-lattice-bg--subtle">
          <div className="hero-arch-card">
            <CornerArabesque position="tl" />
            <CornerArabesque position="tr" />
            <CornerArabesque position="bl" />
            <CornerArabesque position="br" />

            <div className="hero-finial">
              <CrescentFinial size={42} />
            </div>

            <p className="hero-bismillah">{weddingConfig.quranVerse.bismillah}</p>
            <p className="hero-eyebrow">Together With The Blessings Of MK Family</p>

            <h1 className="hero-name foil-text--light">
              {weddingConfig.couple.bride.firstName}
            </h1>
            <div className="hero-amp">&amp;</div>
            <h1 className="hero-name foil-text--light">
              {weddingConfig.couple.groom.firstName}
            </h1>

            {/* Prominent Bride & Groom Photo Frames */}
            <div className="hero-portraits">
              <div className="hero-portrait-col">
                <PhotoFrame
                  src={weddingConfig.couple.bride.photo.src}
                  alt={weddingConfig.couple.bride.photo.alt}
                  label={weddingConfig.couple.bride.firstName}
                  hint="Bride photo placeholder"
                  aspect="portrait"
                  variant="arch"
                  dark
                  onClick={() =>
                    setLightboxItem({
                      src: weddingConfig.couple.bride.photo.src,
                      title: weddingConfig.couple.bride.firstName,
                      caption: 'The Bride',
                      placeholderLabel: weddingConfig.couple.bride.photo.label,
                      placeholderHint: weddingConfig.couple.bride.photo.hint,
                    })
                  }
                />
                <span className="hero-portrait-tag">Bride · Saniya</span>
              </div>

              <div className="hero-portrait-col">
                <PhotoFrame
                  src={weddingConfig.couple.groom.photo.src}
                  alt={weddingConfig.couple.groom.photo.alt}
                  label={weddingConfig.couple.groom.firstName}
                  hint="Groom photo placeholder"
                  aspect="portrait"
                  variant="arch"
                  dark
                  onClick={() =>
                    setLightboxItem({
                      src: weddingConfig.couple.groom.photo.src,
                      title: weddingConfig.couple.groom.firstName,
                      caption: 'The Groom',
                      placeholderLabel: weddingConfig.couple.groom.photo.label,
                      placeholderHint: weddingConfig.couple.groom.photo.hint,
                    })
                  }
                />
                <span className="hero-portrait-tag">Groom · Sufiyan</span>
              </div>
            </div>

            <p className="hero-date-pill">
              {weddingConfig.couple.displayDateRange} · {weddingConfig.couple.locationTag}
            </p>
            <div>
              <button
                type="button"
                className="hashtag-pill"
                onClick={() =>
                  handleCopy(weddingConfig.couple.hashtag, `Copied ${weddingConfig.couple.hashtag}`)
                }
              >
                <span>{weddingConfig.couple.hashtag}</span>
                <Copy size={12} />
              </button>
            </div>
            <p className="hero-family-line">With love from {weddingConfig.family.name}</p>
          </div>

          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll</span>
            <span className="scroll-cue__line" />
          </div>
        </section>

        <SectionDivider variant="star" />

        {/* 3. QURAN VERSE */}
        <section id="quran" className="section section--compact">
          <div className="wrap">
            <div className="quran-card reveal">
              <CornerArabesque position="tl" />
              <CornerArabesque position="tr" />
              <CornerArabesque position="bl" />
              <CornerArabesque position="br" />
              <p className="sec-eyebrow">A Verse of Mercy &amp; Love</p>
              <p className="quran-bismillah">{weddingConfig.quranVerse.bismillah}</p>
              <p className="quran-arabic">{weddingConfig.quranVerse.arabic}</p>
              <SectionDivider variant="crescent" />
              <p className="quran-english" style={{ marginTop: 18 }}>
                {weddingConfig.quranVerse.english}
              </p>
              <p className="quran-ref">{weddingConfig.quranVerse.reference}</p>
            </div>
          </div>
        </section>

        {/* 4. BRIDE & GROOM INTRODUCTION */}
        <section id="couple" className="section">
          <div className="wrap">
            <div className="sec-head reveal">
              <p className="sec-eyebrow">The Couple</p>
              <h2 className="sec-title">Bride &amp; Groom</h2>
              <p className="sec-subtitle">
                Replace the labelled portrait frames with your cherished photographs
              </p>
            </div>

            <div className="couple-intro-grid reveal">
              {[weddingConfig.couple.bride, weddingConfig.couple.groom].map((person) => (
                <article key={person.firstName} className="person-card">
                  <div className="person-card__frame">
                    <PhotoFrame
                      src={person.photo.src}
                      alt={person.photo.alt}
                      label={person.photo.label}
                      hint={person.photo.hint}
                      aspect="portrait"
                      variant="arch"
                      onClick={() =>
                        setLightboxItem({
                          src: person.photo.src,
                          title: person.firstName,
                          caption: person.role,
                          placeholderLabel: person.photo.label,
                          placeholderHint: person.photo.hint,
                        })
                      }
                    />
                  </div>
                  <p className="person-card__role">{person.role}</p>
                  <h3 className="person-card__name">{person.fullName}</h3>
                  <p className="person-card__meta">{person.parentLine}</p>
                  <p className="person-card__bio">{person.bio}</p>
                </article>
              ))}
            </div>

            <div className="couple-together-block reveal">
              <PhotoFrame
                src={weddingConfig.couple.togetherPhoto.src}
                alt={weddingConfig.couple.togetherPhoto.alt}
                label={weddingConfig.couple.togetherPhoto.label}
                hint={weddingConfig.couple.togetherPhoto.hint}
                aspect="landscape"
                variant="rounded"
                onClick={() =>
                  setLightboxItem({
                    src: weddingConfig.couple.togetherPhoto.src,
                    title: coupleLabel,
                    caption: 'Together Forever',
                    placeholderLabel: weddingConfig.couple.togetherPhoto.label,
                    placeholderHint: weddingConfig.couple.togetherPhoto.hint,
                  })
                }
              />
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '2.1rem',
                  color: 'var(--emerald-800)',
                  margin: '8px 0 0',
                }}
              >
                {coupleLabel}
              </p>
              <p style={{ fontStyle: 'italic', color: 'var(--ink-muted)', margin: 0 }}>
                Two hearts united in faith, affection, and mercy
              </p>
            </div>
          </div>
        </section>

        {/* 5. WITH LOVE FROM MK FAMILY */}
        <section id="family" className="section section--compact">
          <div className="wrap">
            <div className="family-card islamic-lattice-bg reveal">
              <CornerArabesque position="tl" />
              <CornerArabesque position="tr" />
              <CornerArabesque position="bl" />
              <CornerArabesque position="br" />
              <p className="sec-eyebrow sec-eyebrow--light">{weddingConfig.family.title}</p>
              <h2 className="sec-title foil-text--light">{weddingConfig.family.name}</h2>

              <div className="family-card__photo">
                <PhotoFrame
                  src={weddingConfig.family.photo.src}
                  alt={weddingConfig.family.photo.alt}
                  label={weddingConfig.family.photo.label}
                  hint={weddingConfig.family.photo.hint}
                  aspect="landscape"
                  variant="rounded"
                  dark
                  onClick={() =>
                    setLightboxItem({
                      src: weddingConfig.family.photo.src,
                      title: weddingConfig.family.name,
                      caption: 'With love and prayers',
                      placeholderLabel: weddingConfig.family.photo.label,
                      placeholderHint: weddingConfig.family.photo.hint,
                    })
                  }
                />
              </div>

              <p className="family-card__message">{weddingConfig.family.message}</p>
            </div>
          </div>
        </section>

        {/* 6. PULL-TO-REVEAL SAVE THE DATE & LIVE COUNTDOWN */}
        <SaveDateCountdown config={weddingConfig} />

        {/* 7, 8, 9. NIKAH, GRAND RECEPTION / WALIMA & TIMELINE */}
        <EventsAndTimeline config={weddingConfig} />

        {/* 10. PHOTO GALLERY (3D Polaroid Carousel + Grid + Lightbox) */}
        <GallerySection
          items={weddingConfig.gallery}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />

        {/* 11, 12. VENUE DETAILS, MAPS, TRAVEL & FAQS */}
        <VenuesAndTravel config={weddingConfig} onCopy={handleCopy} />

        {/* 13. WHATSAPP RSVP */}
        <RsvpSection config={weddingConfig} onCopy={handleCopy} />

        {/* 14. CLOSING MESSAGE & FOOTER */}
        <ClosingFooter config={weddingConfig} onCopy={handleCopy} />
      </main>

      {/* Top Floating Controls (post-open) */}
      {!gateOpen ? (
        <div className="top-controls">
          <button
            type="button"
            className={`chrome-pill ${storyMode ? 'is-active' : ''}`}
            onClick={() => setStoryMode((prev) => !prev)}
            aria-label={storyMode ? 'Pause Story Mode auto-scroll' : 'Play Story Mode auto-scroll'}
          >
            {storyMode ? <Pause size={12} /> : <Play size={12} />}
            <span>{storyMode ? 'Pause' : 'Story Mode'}</span>
          </button>
          <button
            type="button"
            className="chrome-pill"
            onClick={handleReplayInvite}
            aria-label="Replay envelope opening animation"
          >
            <RotateCcw size={12} />
            <span>Replay</span>
          </button>
        </div>
      ) : null}

      {/* Bottom Floating Quick-Actions Dock */}
      {!gateOpen ? (
        <nav className="action-dock" aria-label="Quick actions">
          <a href="#venues" className="dock-item">
            <MapPin size={16} />
            <span>Venues</span>
          </a>
          <a
            href={buildGoogleCalendarUrl(weddingConfig.events[0], coupleLabel)}
            target="_blank"
            rel="noopener noreferrer"
            className="dock-item"
          >
            <Calendar size={16} />
            <span>Calendar</span>
          </a>
          <a href="#rsvp" className="dock-item">
            <MessageCircle size={16} />
            <span>RSVP</span>
          </a>
          <button type="button" className="dock-item" onClick={handleShare}>
            <Share2 size={16} />
            <span>Share</span>
          </button>
        </nav>
      ) : null}

      {/* Bottom-Right Optional Nasheed Audio Play/Pause Toggle */}
      {!gateOpen ? (
        <button
          type="button"
          className={`audio-fab ${audioPlaying ? 'is-playing' : ''}`}
          onClick={handleToggleAudio}
          aria-label={audioPlaying ? 'Pause background nasheed' : 'Play background nasheed'}
          title={weddingConfig.audio.src ? 'Toggle background nasheed' : weddingConfig.audio.hint}
        >
          <span className="eq-bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      ) : null}

      {/* Lightbox Modal for Gallery & Portraits */}
      {lightboxItem ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close photo preview"
            >
              <X size={18} />
            </button>
            <PhotoFrame
              src={lightboxItem.src}
              alt={lightboxItem.title}
              label={lightboxItem.placeholderLabel || lightboxItem.title}
              hint={lightboxItem.placeholderHint}
              aspect="portrait"
              variant="rounded"
            />
            <p className="lightbox-title">{lightboxItem.title}</p>
            <p className="lightbox-caption">{lightboxItem.caption}</p>
          </div>
        </div>
      ) : null}

      {/* Subtle Toast Feedback */}
      <div className={`toast-msg ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}