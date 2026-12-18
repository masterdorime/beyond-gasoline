import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SLIDES } from './data/slides.js';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion.js';
import { BottomBar, EdgeNav, TopBar } from './components/Chrome.jsx';
import { Overview } from './components/Overview.jsx';
import { NotesDrawer } from './components/NotesDrawer.jsx';
import { CarGallery } from './components/CarGallery.jsx';
import { Slide01 } from './components/slides/Slide01.jsx';
import { Slide02 } from './components/slides/Slide02.jsx';
import { Slide03 } from './components/slides/Slide03.jsx';
import { Slide04 } from './components/slides/Slide04.jsx';
import { Slide05 } from './components/slides/Slide05.jsx';
import { Slide06 } from './components/slides/Slide06.jsx';
import { Slide07 } from './components/slides/Slide07.jsx';
import { Slide08 } from './components/slides/Slide08.jsx';
import { Slide09 } from './components/slides/Slide09.jsx';
import { Slide10 } from './components/slides/Slide10.jsx';
import { Slide11 } from './components/slides/Slide11.jsx';
import { SlideTeam } from './components/slides/SlideTeam.jsx';
import { Slide12 } from './components/slides/Slide12.jsx';

const SLIDE_COMPONENTS = [
  Slide01,
  SlideTeam,
  Slide02,
  Slide03,
  Slide04,
  Slide05,
  Slide06,
  Slide07,
  Slide08,
  Slide09,
  Slide10,
  Slide11,
  Slide12,
];

const OPENING_COUNT = 5;

export default function App() {
  const [index, setIndex] = useState(0);
  const [replayToken, setReplayToken] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const reducedMotion = usePrefersReducedMotion();
  const indexRef = useRef(0);
  const transitioningRef = useRef(false);
  const wipeRef = useRef(null);
  const wipeLabelRef = useRef(null);

  const total = SLIDES.length;

  const goTo = useCallback(
    (target) => {
      if (transitioningRef.current) return;
      const next = ((target % total) + total) % total;
      const current = indexRef.current;
      if (next === current) {
        setOverviewOpen(false);
        return;
      }

      setOverviewOpen(false);

      if (reducedMotion) {
        indexRef.current = next;
        setIndex(next);
        setReplayToken((value) => value + 1);
        return;
      }

      const nextSlide = SLIDES[next];
      const wipe = wipeRef.current;
      const label = wipeLabelRef.current;

      if (!wipe) {
        indexRef.current = next;
        setIndex(next);
        setReplayToken((value) => value + 1);
        return;
      }

      transitioningRef.current = true;
      setTransitioning(true);
      if (label) {
        label.textContent = `${nextSlide.number} / ${String(total).padStart(2, '0')} — ${nextSlide.navLabel.toUpperCase()}`;
      }

      gsap.killTweensOf([wipe, label]);
      gsap.set(wipe, { display: 'block', xPercent: 100, autoAlpha: 1 });
      if (label) gsap.set(label, { autoAlpha: 0, y: 10 });

      const tl = gsap.timeline({
        onComplete: () => {
          transitioningRef.current = false;
          setTransitioning(false);
          gsap.set(wipe, { display: 'none' });
        },
      });

      tl.to(wipe, { xPercent: 0, duration: 0.44, ease: 'power4.inOut' }, 0)
        .to(label, { autoAlpha: 1, y: 0, duration: 0.24, ease: 'power2.out' }, 0.2)
        .add(() => {
          indexRef.current = next;
          setIndex(next);
          setReplayToken((value) => value + 1);
        }, 0.44)
        .to(label, { autoAlpha: 0, duration: 0.16 }, 0.47)
        .to(wipe, { xPercent: -100, duration: 0.62, ease: 'power4.inOut' }, 0.63);
    },
    [reducedMotion, total],
  );

  const replay = useCallback(() => {
    if (transitioningRef.current) return;
    setReplayToken((value) => value + 1);
  }, []);

  const openGallery = useCallback(() => {
    setOverviewOpen(false);
    setNotesOpen(false);
    setGalleryOpen(true);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen?.();
      } else {
        await document.exitFullscreen?.();
      }
    } catch {
      // Fullscreen may be blocked; the presentation works without it.
    }
  }, []);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented) return;
      const key = event.key;
      const target = event.target;
      const tag = target?.tagName;
      const interactive =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        tag === 'BUTTON' ||
        tag === 'A' ||
        target?.isContentEditable;

      if (key === 'Escape') {
        if (galleryOpen) {
          event.preventDefault();
          setGalleryOpen(false);
        } else if (overviewOpen) {
          event.preventDefault();
          setOverviewOpen(false);
        } else if (notesOpen) {
          event.preventDefault();
          setNotesOpen(false);
        }
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (galleryOpen) {
        if (key === 'c' || key === 'C') {
          event.preventDefault();
          setGalleryOpen(false);
        }
        return;
      }

      if (overviewOpen) {
        if (key === 'o' || key === 'O') {
          event.preventDefault();
          setOverviewOpen(false);
        }
        return;
      }

      if (
        key === 'ArrowRight' ||
        key === 'ArrowDown' ||
        key === 'PageDown' ||
        (key === ' ' && !event.shiftKey && !interactive)
      ) {
        event.preventDefault();
        goTo(indexRef.current + 1);
        return;
      }

      if (
        key === 'ArrowLeft' ||
        key === 'ArrowUp' ||
        key === 'PageUp' ||
        (key === ' ' && event.shiftKey && !interactive)
      ) {
        event.preventDefault();
        goTo(indexRef.current - 1);
        return;
      }

      if (key === 'Home') {
        event.preventDefault();
        goTo(0);
        return;
      }

      if (key === 'End') {
        event.preventDefault();
        goTo(total - 1);
        return;
      }

      if (key === 'c' || key === 'C') {
        event.preventDefault();
        openGallery();
        return;
      }

      if (key === 'o' || key === 'O') {
        event.preventDefault();
        setOverviewOpen((value) => !value);
        return;
      }

      if (key === 'n' || key === 'N') {
        event.preventDefault();
        setNotesOpen((value) => !value);
        return;
      }

      if (key === 'r' || key === 'R') {
        event.preventDefault();
        replay();
        return;
      }

      if (key === 'f' || key === 'F') {
        event.preventDefault();
        toggleFullscreen();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [galleryOpen, goTo, notesOpen, openGallery, overviewOpen, replay, toggleFullscreen, total]);

  const handleOverviewSelect = (target) => {
    setOverviewOpen(false);
    if (target === indexRef.current) return;
    goTo(target);
  };

  const SlideComponent = SLIDE_COMPONENTS[index];

  return (
    <div className="app">
      <div className="stage-shell">
        <div className={`stage ${transitioning ? 'is-transitioning' : ''}`}>
          <div className="slide-layer" key={`${index}-${replayToken}`}>
            <SlideComponent reducedMotion={reducedMotion} />
          </div>

          <div className="grain" aria-hidden="true" />

          <TopBar
            index={index}
            total={total}
            label={index < OPENING_COUNT ? 'OPENING SEQUENCE' : 'MEMAHAMI ELEKTROKIMIA'}
            onGallery={openGallery}
          />

          <EdgeNav
            onPrev={() => goTo(indexRef.current - 1)}
            onNext={() => goTo(indexRef.current + 1)}
          />

          <BottomBar
            index={index}
            slides={SLIDES}
            onSelect={goTo}
            onOverview={() => setOverviewOpen(true)}
            onNotes={() => setNotesOpen((value) => !value)}
            onReplay={replay}
            onFullscreen={toggleFullscreen}
            isFullscreen={isFullscreen}
            notesOpen={notesOpen}
          />

          {notesOpen && (
            <NotesDrawer
              slide={SLIDES[index]}
              index={index}
              total={total}
              onClose={() => setNotesOpen(false)}
            />
          )}

          {overviewOpen && (
            <Overview
              slides={SLIDES}
              currentIndex={index}
              onSelect={handleOverviewSelect}
              onClose={() => setOverviewOpen(false)}
            />
          )}

          {galleryOpen && <CarGallery onClose={() => setGalleryOpen(false)} />}

          <div className="wipe" ref={wipeRef} aria-hidden="true">
            <span className="wipe-label" ref={wipeLabelRef} />
          </div>

          <div className="sr-only" aria-live="polite">
            Slide {index + 1} dari {total}: {SLIDES[index].cardTitle}
          </div>
        </div>
      </div>

      <div className="orientation-hint">Putar perangkat ke mode landscape untuk pengalaman 16:9.</div>
    </div>
  );
}
