import { useI18n } from '../i18n';
import { assetPath, brandAssets, links } from '../data/links';

export function Footer() {
  const { t } = useI18n();
  const f = t.footer;

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a className="footer__logo" href="#top" aria-label={t.nav.home}>
            <img src={assetPath(brandAssets.logoSmall)} alt="" width={40} height={40} loading="lazy" decoding="async" />
            <span>Ramzy</span>
          </a>
          <p>{f.desc}</p>
        </div>

        <nav className="footer__links" aria-label={f.navLabel}>
          <a href={links.repo} target="_blank" rel="noopener noreferrer">
            {f.github}
          </a>
          <a href={links.releases} target="_blank" rel="noopener noreferrer">
            {f.releases}
          </a>
          <a href={links.donate} target="_blank" rel="noopener noreferrer">
            {f.saweria}
          </a>
        </nav>
      </div>

      <div className="container footer__meta">
        <p>{f.dev}</p>
        <ul>
          <li>{f.license}</li>
          <li>{f.android}</li>
          <li>{f.free}</li>
        </ul>
      </div>
    </footer>
  );
}
