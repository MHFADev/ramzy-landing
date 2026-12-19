import { Icon } from './Icon';
import type { IconName } from './Icon';
import { Reveal } from './Reveal';
import { MiniRing } from './features/MiniRing';
import { PointList } from './features/PointList';
import { useI18n } from '../i18n';

const moreIcons: IconName[] = ['trash', 'shield', 'network', 'thermo', 'tile'];
const taskBars = [82, 58, 41, 24];

export function Features() {
  const { t } = useI18n();
  const f = t.features;

  return (
    <section className="section features" id="features" aria-labelledby="features-title">
      <div className="container">
        <Reveal className="features__head">
          <div>
            <p className="eyebrow">{f.eyebrow}</p>
            <h2 className="h-section" id="features-title">
              {f.title}
            </h2>
          </div>
          <p className="lede">{f.intro}</p>
        </Reveal>

        <Reveal className="feature-dash">
          <div className="feature-dash__copy">
            <p className="feature-tag">
              <Icon name="gauge" size={18} />
              {f.dashboard.name}
            </p>
            <h3 className="feature-title">{f.dashboard.title}</h3>
            <p className="feature-body">{f.dashboard.body}</p>
            <PointList points={f.dashboard.points} />
          </div>
          <div className="feature-dash__demo">
            <MiniRing label={f.dashboard.ringLabel} ariaLabel={f.dashboard.ringAria} />
            <div className="feature-dash__boost" aria-hidden="true">
              <Icon name="bolt" size={20} />
              <span>Boost</span>
            </div>
            <p className="demo-note">{f.dashboard.ringNote}</p>
          </div>
        </Reveal>

        <div className="feature-duo">
          <Reveal className="panel panel--dark feature-task">
            <p className="feature-tag">
              <Icon name="list" size={18} />
              {f.task.name}
            </p>
            <h3 className="feature-title">{f.task.title}</h3>
            <p className="feature-body">{f.task.body}</p>

            <div className="mini-list" role="img" aria-label={f.task.listLabel}>
              <ul aria-hidden="true">
                {f.task.rows.map((row, index) => (
                  <li key={row}>
                    <span className="mini-list__name">{row}</span>
                    <span className="mini-list__track">
                      <span className="mini-list__bar" style={{ width: `${taskBars[index]}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mini-list__actions" aria-hidden="true">
                {f.task.actions.map((action) => (
                  <span key={action}>{action}</span>
                ))}
                <span className="mini-list__all">{f.task.endAll}</span>
              </div>
            </div>
            <p className="demo-note">{t.common.illustration}</p>
            <PointList points={f.task.points} />
          </Reveal>

          <Reveal className="panel panel--yellow feature-focus" delay={120}>
            <p className="feature-tag">
              <Icon name="target" size={18} />
              {f.focus.name}
            </p>
            <h3 className="feature-title">{f.focus.title}</h3>
            <p className="feature-body">{f.focus.body}</p>

            <dl className="mini-focus" aria-hidden="true">
              <div>
                <dt>{f.focus.stateLabel}</dt>
                <dd>
                  <span className="mini-focus__on">{f.focus.stateOn}</span>
                </dd>
              </div>
              <div>
                <dt>{f.focus.appLabel}</dt>
                <dd>{f.focus.appValue}</dd>
              </div>
              <div>
                <dt>{f.focus.cleanLabel}</dt>
                <dd>{f.focus.cleanValue}</dd>
              </div>
              <div>
                <dt>{f.focus.overlayLabel}</dt>
                <dd>{f.focus.overlayValue}</dd>
              </div>
            </dl>
            <p className="demo-note">{t.common.illustration}</p>
            <PointList points={f.focus.points} />
          </Reveal>
        </div>

        <div className="feature-more">
          <Reveal className="feature-more__head">
            <h3 className="feature-more__title">{f.more.title}</h3>
          </Reveal>
          <ul className="feature-more__list">
            {f.more.items.map((item, index) => (
              <Reveal as="li" key={item.name} delay={index * 60}>
                <span className="feature-more__icon">
                  <Icon name={moreIcons[index]} size={24} />
                </span>
                <h4>{item.name}</h4>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
