import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';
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
      draggable={false}
      onError={() => setAttempt((value) => value + 1)}
    />
  );
}

export function Gallery() {
  const { t } = useI18n();
  const s = t.screens;
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLOListElement | null>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [edges, setEdges] = useState({ left: false, right: true });
  const [dragging, setDragging] = useState(false);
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
    const measure = () => {
      const max = track.scrollWidth - track.clientWidth;
      setProgress(max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0);
      setEdges({ left: track.scrollLeft > 4, right: track.scrollLeft < max - 4 });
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
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToIndex(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToIndex(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      scrollToIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      scrollToIndex(total - 1);
    }
  };

  /* Drag-to-scroll for mouse/pen. Touch keeps native swipe + snap:
     pointer capture only starts for non-touch pointers so the browser
     never fights the user's finger. */
  const onPointerDown = (event: PointerEvent<HTMLOListElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLOListElement>) => {
    const drag = dragRef.current;
    const track = trackRef.current;
    if (!drag || !track || event.pointerId !== drag.pointerId) return;
    track.scrollLeft = drag.startScroll - (event.clientX - drag.startX);
  };

  const endDrag = (event: PointerEvent<HTMLOListElement>) => {
    const drag = dragRef.current;
    if (!drag || event.pointerId !== drag.pointerId) return;
    dragRef.current = null;
    setDragging(false);
    /* Snap to the nearest card after a drag, same as native swipe. */
    scrollToIndex(index);
  };

  const stageClass =
    'gallery__stage' +
    (edges.left ? ' is-scrollable-left' : '') +
    (edges.right ? ' is-scrollable-right' : '');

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

        <div className={stageClass}>
          <ol
            className={'gallery__track' + (dragging ? ' is-dragging' : '')}
            ref={trackRef}
            tabIndex={0}
            aria-label={s.regionLabel}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            {s.items.map((item, i) => (
              <li
                className="shot"
                key={item.name}
                aria-label={s.slideLabel.replace('{n}', String(i + 1)).replace('{total}', String(total))}
              >
                <Card className="shot__card">
                  <CardHeader className="shot__head">
                    <span className="shot__index num" aria-hidden="true">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <CardTitle>{item.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="shot__content">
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
                    </figure>
                  </CardContent>
                  <CardFooter className="shot__foot">
                    <CardDescription>{item.caption}</CardDescription>
                  </CardFooter>
                </Card>
              </li>
            ))}
          </ol>

          <div className="gallery__progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
          <div className="gallery__dots">
            {s.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className={'gallery__dot' + (i === index ? ' is-active' : '')}
                onClick={() => scrollToIndex(i)}
                aria-label={s.slideLabel.replace('{n}', String(i + 1)).replace('{total}', String(total))}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
