import { useEffect, useState } from 'react';
import { Flower } from '../brand/Mark.tsx';
import { LINKS } from '../links.ts';
import { LinkButton } from '../site/ui/Button.tsx';
import { UPDATED, WORDS, type Doc, type Lang } from './content.ts';

const DOCS: Doc[] = ['privacy', 'terms', 'delete-account'];

function startingLang(): Lang {
  try {
    const saved = localStorage.getItem('ebru.lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    //private mode: the browser's language decides
  }
  return navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
}

/**
 * Privacy, terms and account deletion: one quiet page each, in the site's ink and type, in English or Arabic. The
 * deletion page also says, once the app has sent the person here, that their account is gone.
 */
export function Legal({ doc }: { doc: Doc }) {
  const [lang, setLang] = useState<Lang>(startingLang);
  const w = WORDS[lang];
  const page = w.pages[doc];
  const done = doc === 'delete-account' && new URLSearchParams(location.search).has('done');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `ebru. ${page.name}`;
    try {
      localStorage.setItem('ebru.lang', lang);
    } catch {
      //the choice still holds until the page closes
    }
  }, [lang, page.name]);

  const day = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${UPDATED}T12:00:00Z`));
  return (
    <main className="lg">
      <header className="lg-top">
        <a className="lg-mark" href={LINKS.site} aria-label={w.home}>
          <Flower />
        </a>
        <nav className="lg-docs" aria-label={w.home}>
          {DOCS.map((d) => (
            <a key={d} href={`${LINKS.site}${d}`} aria-current={d === doc ? 'page' : undefined}>
              {w.pages[d].name}
            </a>
          ))}
        </nav>
        <button type="button" className="lg-lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
          {w.switch}
        </button>
      </header>
      <article className="lg-page">
        {done && (
          <div className="lg-done" role="status">
            <span aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M5 10.5 8.5 14 15 6.5" />
              </svg>
            </span>
            <div>
              <b>{w.done}</b>
              <p>{w.doneLine}</p>
            </div>
          </div>
        )}
        <p className="lg-eyebrow">{page.name}</p>
        <h1 className="display lg-title">{page.title}</h1>
        <p className="lg-lead">{page.lead}</p>
        <p className="lg-updated">
          {w.updated}: <time dateTime={UPDATED}>{day}</time>
        </p>
        {doc === 'delete-account' && !done && (
          <p className="lg-act">
            <LinkButton href={`${LINKS.app}#/settings`}>{w.openSettings}</LinkButton>
          </p>
        )}
        {page.sections.map((s) => (
          <section key={s.title} className="lg-section">
            <h2>{s.title}</h2>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.list && (
              <ul>
                {s.list.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>
    </main>
  );
}
