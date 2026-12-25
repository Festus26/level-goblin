import { Art } from '../components/Art.tsx';
import { LanguagePicker } from '../components/LanguagePicker.tsx';
import { SITE_NAME, TIP_URL } from '../config.ts';
import { useI18n } from '../i18n/i18n.tsx';

export function Support() {
  const { t } = useI18n();
  const site = SITE_NAME;

  return (
    <main className="page support">
      <a className="button small" href="/">
        {t('back')}
      </a>
      <div className="home-art">
        <Art name="goblinGreedy" size={140} />
      </div>
      <h1>{t('support.title', { site })}</h1>
      <p>{t('support.lead', { site })}</p>
      <a className="button primary" href={TIP_URL}>
        <Art name="coinSack" />
        {t('support.tip')}
      </a>
      <p className="hint">{t('support.payment', { site })}</p>

      <section className="panel">
        <h2>{t('support.usesTitle')}</h2>
        <ul>
          <li>{t('support.usesAddress')}</li>
          <li>{t('support.usesTime')}</li>
        </ul>
      </section>
      <section className="panel">
        <h2>{t('support.changesTitle')}</h2>
        <p>{t('support.changes')}</p>
      </section>
      <section className="panel">
        <h2>{t('support.otherTitle')}</h2>
        <ul>
          <li>{t('support.otherPlay')}</li>
          <li>{t('support.otherShare')}</li>
        </ul>
      </section>
      <LanguagePicker />
    </main>
  );
}
