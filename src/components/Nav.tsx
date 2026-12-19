import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useI18n } from '../i18n';
import { useActiveSection } from '../hooks/useActiveSection';
import { assetPath, brandAssets, links, sections } from '../data/links';
import type { Theme } from '../hooks/useTheme';

interface NavProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Nav({ theme, onToggleTheme }: NavProps) {
  const { t, lang, toggleLang } = useI18n();
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sections);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const navItems = [
    { id: 'features', label: t.nav.features },
    { id: 'how', label: t.nav.how },
    { id: 'screens', label: t.nav.screens },
    { id: 'faq', label: t.nav.faq },
  ] as const;

  const themeLabel = theme === 'dark' ? t.nav.themeToLight : t.nav.themeToDark;
  const closeMenu = () => setOpen(false);

  return (
    <header className="nav-wrap" ref={headerRef}>
      <div className="nav on-dark">
        <a className="nav__brand" href="#top" aria-label={t.nav.home} onClick={closeMenu}>
          <img
            src={assetPath(brandAssets.logoSmall)}
            alt=""
            width={34}
            height={34}
            decoding="async"
          />
          <span>Ramzy</span>
        </a>

        <nav className="nav__links" aria-label={t.nav.label}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? 'location' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="icon-btn nav__tool nav__lang"
            onClick={toggleLang}
            aria-label={t.nav.langSwitch}
            lang={lang === 'id' ? 'en' : 'id'}
          >
            <Icon name="globe" size={18} />
            <span aria-hidden="true">{t.nav.langCurrent}</span>
          </button>
          <button
            type="button"
            className="icon-btn nav__tool"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            aria-pressed={theme === 'dark'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
          </button>
          <a
            className="nav__github"
            href={links.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="branch" size={18} />
            <span>{t.nav.github}</span>
          </a>
          <a className="nav__download" href={links.download} target="_blank" rel="noopener noreferrer">
            <Icon name="download" size={18} />
            <span className="nav__download-long">{t.nav.download}</span>
            <span className="nav__download-short">{t.nav.downloadShort}</span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="icon-btn nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu on-dark" id="mobile-menu">
          <nav aria-label={t.nav.mobileLabel}>
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={closeMenu}
                    aria-current={active === item.id ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={links.repo} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                  {t.nav.github}
                </a>
              </li>
            </ul>
          </nav>
          <div className="mobile-menu__tools">
            <button
              type="button"
              className="mobile-menu__tool"
              onClick={toggleLang}
              aria-label={t.nav.langSwitch}
              lang={lang === 'id' ? 'en' : 'id'}
            >
              <Icon name="globe" size={20} />
              <span aria-hidden="true">{lang === 'id' ? 'English' : 'Indonesia'}</span>
            </button>
            <button
              type="button"
              className="mobile-menu__tool"
              onClick={onToggleTheme}
              aria-label={themeLabel}
              aria-pressed={theme === 'dark'}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
              <span aria-hidden="true">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
