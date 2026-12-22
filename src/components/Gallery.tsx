import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ComponentType, KeyboardEvent, PointerEvent } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';
import { useI18n } from '../i18n';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { assetPath, screenBases, screenExtensions } from '../data/links';
import type { FlexCarouselApi, FlexCarouselItem, FlexCarouselProps } from './FlexCarousel';

/*
 * "Begini tampilan aslinya." gallery.
 * Primary: ReactBits FlexCarousel (WebGL lens/bend effect), lazy-loaded only
 * when the section approaches the viewport so ogl stays out of the initial
 * bundle. It is SCROLL-DRIVEN (Hilmi's direction): a tall wrapper with a
 * sticky stage maps page-scroll progress across the 4 screenshots — no manual
 * card dragging. Fallback: the accessible DOM Card gallery below — used
 * before the chunk loads, when WebGL2/ogl is unavailable, and for
 * prefers-reduced-motion (normal height, no pinning).
 */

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

type ScreensCopy = ReturnType<typeof useI18n>['t']['screens'];

interface DomGalleryProps {
  s: ScreensCopy;
  index: number;
  onIndex: (index: number) => void;
  registerScroll: (fn: ((next: number) => void) | null) => void;
}

/** Accessible horizontal-scroll Card gallery (fallback presentation). */
function DomGallery({ s, index, onIndex, registerScroll }: DomGalleryProps) {
  const reduced = useReducedMotion();
  const trackRef = useRef<HTMLOListElement | null>(null);
  const dragRef = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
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
    registerScroll(scrollToIndex);
    return () => registerScroll(null);
  }, [registerScroll, scrollToIndex]);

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
      onIndex(nearest);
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
  }, [onIndex]);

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

  /* Drag-to-scroll for mouse/pen. Touch keeps native swipe + snap. */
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
    scrollToIndex(index);
  };

  const stageClass =
    'gallery__stage' +
    (edges.left ? ' is-scrollable-left' : '') +
    (edges.right ? ' is-scrollable-right' : '');

  return (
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
    </div>
  );
}

export function Gallery() {
  const { t } = useI18n();
  const s = t.screens;
  const reduced = useReducedMotion();
  const total = s.items.length;
  const [index, setIndex] = useState(0);
  const [Flex, setFlex] = useState<ComponentType<FlexCarouselProps> | null>(null);
  const [flexFailed, setFlexFailed] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const apiRef = useRef<FlexCarouselApi | null>(null);
  const domScrollRef = useRef<((next: number) => void) | null>(null);

  const useFlex = Flex !== null && !flexFailed && !reduced;
  /* Tall scroll wrapper unless we know the fallback is permanent. */
  const scrollMode = !reduced && !flexFailed;

  /* Lazy-load the WebGL carousel chunk as the section nears the viewport. */
  useEffect(() => {
    if (reduced || Flex || flexFailed) return;
    const stage = stageRef.current;
    if (!stage) return;
    let cancelled = false;
    const load = () => {
      import('./FlexCarousel')
        .then((mod) => {
          if (!cancelled) setFlex(() => mod.default);
        })
        .catch(() => {
          if (!cancelled) setFlexFailed(true);
        });
    };
    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => {
        cancelled = true;
      };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(stage);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [reduced, Flex, flexFailed]);

  /* Page scroll -> carousel progress (0 first screen, 1 last screen). */
  useEffect(() => {
    if (!scrollMode) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      const p = travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
      progressRef.current = p;
      setScrollProgress(p);
      apiRef.current?.setProgress(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [scrollMode]);

  /* Apply the current scroll progress as soon as the carousel mounts. */
  useEffect(() => {
    if (useFlex) apiRef.current?.setProgress(progressRef.current);
  }, [useFlex]);

  const flexItems = useMemo<FlexCarouselItem[]>(
    () =>
      s.items.map((item, i) => ({
        /* dashboard has a webp twin; the rest are jpg only */
        src: assetPath(`${screenBases[i]}.${i === 0 ? 'webp' : 'jpg'}`),
        alt: item.alt,
        title: item.name,
        subtitle: item.caption,
        aspect: 720 / 1612,
      })),
    [s.items],
  );

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (scrollMode) {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const travel = wrap.offsetHeight - window.innerHeight;
      const top = wrap.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top + (total > 1 ? clamped / (total - 1) : 0) * travel,
        behavior: reduced ? 'auto' : 'smooth',
      });
    } else {
      domScrollRef.current?.(clamped);
    }
  };
  const goPrev = () => goTo(index - 1);
  const goNext = () => goTo(index + 1);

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
                onClick={goPrev}
                disabled={index === 0}
                aria-label={s.prev}
              >
                <Icon name="arrowLeft" size={22} />
              </button>
              <button
                type="button"
                className="round-btn"
                onClick={goNext}
                disabled={index === total - 1}
                aria-label={s.next}
              >
                <Icon name="arrowRight" size={22} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={wrapRef}
        className={'gallery__scrollwrap' + (scrollMode ? '' : ' is-fallback')}
      >
        <div className="gallery__sticky" ref={stageRef}>
          {scrollMode && (
            <>
              {/* Hero-motif banana block + ghost word: the stage is Ramzy's,
                  not a generic black void. */}
              <div className="gallery__block" aria-hidden="true" />
              <p className="gallery__ghost" aria-hidden="true">
                RAMZY
              </p>
              <p
                className="gallery__scrollhint"
                aria-hidden="true"
                style={{ opacity: scrollProgress > 0.03 ? 0 : 1 }}
              >
                {s.scrollHint}
                <Icon name="chevronDown" size={16} />
              </p>
            </>
          )}
          {useFlex && Flex ? (
            <>
              <div className="gallery__flex">
                <Flex
                  items={flexItems}
                  preset="liquid"
                  intro="rise"
                  fit="natural"
                  cardHeight={0.64}
                  gap={22}
                  radius={34}
                  /* Ramzy signature: calmer than the stock liquid preset
                     (bend .34 / dispersion .45 / tilt 62) so screenshot UI
                     text stays readable; identity comes from the ink phone
                     frame + hard sticker shadow drawn in the shader. */
                  bend={0.17}
                  dispersion={0.16}
                  tilt={28}
                  lensWidth={0.84}
                  lensHeight={1.06}
                  reach={0.34}
                  squeeze={0.12}
                  captions
                  focusOnClick={false}
                  interactive={false}
                  autoplay={false}
                  captureWheel={false}
                  ariaLabel={s.regionLabel}
                  formatLive={(label, active, count) =>
                    `${label}, ${s.slideLabel.replace('{n}', String(active)).replace('{total}', String(count))}`
                  }
                  onChange={(next) => setIndex(next)}
                  onUnavailable={() => setFlexFailed(true)}
                  apiRef={apiRef}
                />
              </div>
              {/* Real DOM images stay for SEO / screen readers; the canvas is decorative. */}
              <ul className="sr-only">
                {s.items.map((item, i) => (
                  <li key={item.name}>
                    <img
                      src={assetPath(`${screenBases[i]}.${i === 0 ? 'webp' : 'jpg'}`)}
                      alt={item.alt}
                      width={720}
                      height={1612}
                      loading="lazy"
                      decoding="async"
                    />
                    <span>
                      {item.name} — {item.caption}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="container">
              <DomGallery
                s={s}
                index={index}
                onIndex={setIndex}
                registerScroll={(fn) => {
                  domScrollRef.current = fn;
                }}
              />
            </div>
          )}

          {!scrollMode && (
          <div className="gallery__dots container">
            {s.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                className={'gallery__dot' + (i === index ? ' is-active' : '')}
                onClick={() => goTo(i)}
                aria-label={s.slideLabel.replace('{n}', String(i + 1)).replace('{total}', String(total))}
                aria-current={i === index ? 'true' : undefined}
              />
            ))}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
