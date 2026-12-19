import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { useI18n } from '../i18n';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { assetPath, screenBases, screenExtensions } from '../data/links';

interface ShotImageProps {
  base: string;
  alt: string;
  eager: boolean;
  emptyTitle: string;
  emptyHint: string;
}

function ShotImage({ base, alt, eager, emptyTitle, emptyHint }: ShotImageProps) {
  const [attempt, setAttempt] = useState(0);
  const missing = attempt >= screenExtensions.length;
  const file = `${base}.${screenExtensions[Math.min(attempt, screenExtensions.length - 1)]}`;

  if (missing) {
    return (
      <div className="shot__empty">
        <Icon name="download" size={28} />
        <strong>{emptyTitle}</strong>
        <span>{emptyHint}</span>
        <code>{`${base}.jpg`}</code>
      </div>
    );
  }

  return (
    <img
      src={assetPath(file)}
      alt={alt}
      width={720}
      height={1612}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setAttempt((value) => value + 1)}
    />
  );
}

export function Gallery() {
  const { t } = useI18n();
  const s = t.screens;
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLOListElement | null>(null);
  const [index, setIndex] = useState(0);
  const total = s.items.length;

  const scrollToIndex = useCallback(
    (next: number) => {
      const track = trackRef.current;
      if (!track) return;
      const slides = track.querySelectorAll<HTMLElement>('.shot');
      const target = slides[Math.max(0, Math.min(next, slides.length - 1))];
      if (!target) return;
      track.scrollTo({
        left: target.offsetLeft - track.offsetLeft,
        behavior: reduced ? 'auto' : 'smooth',
      });
    },
    [reduced],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const slides = Array.from(track.querySelectorAll<HTMLElement>('.shot'));
        let nearest = 0;
        let best = Number.POSITIVE_INFINITY;
        slides.forEach((slide, i) => {
          const distance = Math.abs(slide.offsetLeft - track.offsetLeft - track.scrollLeft);
          if (distance < best) {
            best = distance;
            nearest = i;
          }
        });
        setIndex(nearest);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(index - 1);
    }
  };

  return (
    <section className="section gallery" id="screens" aria-labelledby="screens-title">
      <div className="container gallery__grid">
        <Reveal className="gallery__info">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2 className="h-section" id="screens-title">
            {s.title}
          </h2>
          <p className="lede">{s.intro}</p>

          <div className="gallery__controls">
            <p className="gallery__counter num" aria-hidden="true">
              <strong>{String(index + 1).padStart(2, '0')}</strong>
              <span> / {String(total).padStart(2, '0')}</span>
            </p>
            <div className="gallery__buttons">
              <button
                type="button"
                className="round-btn"
                onClick={() => scrollToIndex(index - 1)}
                disabled={index === 0}
                aria-label={s.prev}
              >
                <Icon name="arrowLeft" size={22} />
              </button>
              <button
                type="button"
                className="round-btn"
                onClick={() => scrollToIndex(index + 1)}
                disabled={index === total - 1}
                aria-label={s.next}
              >
                <Icon name="arrowRight" size={22} />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="gallery__stage">
          <ol
            className="gallery__track"
            ref={trackRef}
            tabIndex={0}
            aria-label={s.regionLabel}
            onKeyDown={onKeyDown}
          >
            {s.items.map((item, i) => (
              <li
                className="shot"
                key={item.name}
                aria-label={s.slideLabel.replace('{n}', String(i + 1)).replace('{total}', String(total))}
              >
                <figure>
                  <div className="shot__frame">
                    <ShotImage
                      base={screenBases[i]}
                      alt={item.alt}
                      eager={i === 0}
                      emptyTitle={s.emptyTitle}
                      emptyHint={s.emptyHint}
                    />
                  </div>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.caption}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
