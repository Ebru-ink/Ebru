import { useGSAP } from '@gsap/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Flower } from '../brand/Mark.tsx';
import { LINKS } from '../links.ts';
import { reducedMotion } from '../ink/quality.ts';
import { gsap, revealCopy, revealTitle } from '../site/motion.ts';
import { Devices } from '../site/sections/Platforms.tsx';
import { LinkButton } from '../site/ui/Button.tsx';
import { Icon, PLATFORM_MARK, STORE_MARK } from './icons.tsx';
import { detect, LINKS_BY_PLATFORM, ORDER, WINDOWS_DOWNLOADS, type Platform } from './platforms.ts';

type Lang = 'en' | 'ar';

const WORDS = {
  en: {
    switch: 'العربية',
    home: 'ebru, the website',
    eyebrow: 'Get ebru',
    title: 'ebru, on every screen.',
    lead: 'The same board, the same team and the same Kalem on your phone, your laptop and the web. Sign in with the email your team invited, and every drop lands in the same picture.',
    mine: 'This device',
    soon: 'Coming soon',
    beta: 'Beta',
    invite: 'ebru opens by invitation for now.',
    ask: 'No invitation yet? Ask to try ebru',
    names: { android: 'Android', ios: 'iPhone & iPad', mac: 'Mac', windows: 'Windows', web: 'Web' },
    ready: {
      android: 'ebru for Android is currently in testing on Google Play. Join the test to install it and receive updates through Google Play.',
      ios: 'From the App Store.',
      mac: 'Signed and notarized, straight from us.',
      web: 'Works today in any modern browser. Nothing to install.',
    },
    waiting: {
      android: 'ebru for Android is currently in testing on Google Play. You can use ebru in your phone’s browser.',
      ios: 'On its way to the App Store. Until then, open ebru in Safari and add it to your Home Screen.',
      mac: 'On its way. Until then, ebru works in your browser.',
      web: '',
    },
    windows: 'Choose the installer for your processor.',
    go: { android: 'Join the test', ios: 'Get it on the App Store', mac: 'Download for Mac', windows: 'Download', web: 'Open ebru' },
    browser: 'Open in the browser',
  },
  ar: {
    switch: 'English',
    home: 'موقع ebru',
    eyebrow: 'احصل على ebru',
    title: 'ebru على كل شاشة.',
    lead: 'اللوحة نفسها، والفريق نفسه، وقلم نفسه على هاتفك وحاسوبك وعلى الويب. ادخل بالبريد الذي دعاك به فريقك، فتقع كل قطرة في الصورة نفسها.',
    mine: 'هذا الجهاز',
    soon: 'قريبًا',
    beta: 'بيتا',
    invite: 'الدخول إلى ebru بالدعوة حاليًا.',
    ask: 'لا توجد دعوة بعد؟ اطلب الدخول',
    names: { android: 'أندرويد', ios: 'آيفون وآيباد', mac: 'ماك', windows: 'ويندوز', web: 'الويب' },
    ready: {
      android: 'نسخة ebru لأندرويد في مرحلة الاختبار حاليًا على Google Play. انضم إلى الاختبار لتثبيتها وتلقّي التحديثات من المتجر.',
      ios: 'من App Store.',
      mac: 'موقّع ومعتمد من Apple، منّا مباشرة.',
      web: 'يعمل اليوم في أي متصفح حديث، دون تثبيت شيء.',
    },
    waiting: {
      android: 'نسخة ebru لأندرويد في مرحلة الاختبار حاليًا على Google Play. يمكنك استخدام ebru في متصفح هاتفك.',
      ios: 'في طريقه إلى App Store. حتى ذلك الحين، افتح ebru في Safari وأضفه إلى الشاشة الرئيسية.',
      mac: 'في الطريق. حتى ذلك الحين، يعمل ebru في متصفحك.',
      web: '',
    },
    windows: 'اختر المثبّت المناسب لمعالج جهازك.',
    go: { android: 'انضم إلى الاختبار', ios: 'احصل عليه من App Store', mac: 'نزّل لماك', windows: 'نزّل', web: 'افتح ebru' },
    browser: 'افتحه في المتصفح',
  },
} as const;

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
 * Getting ebru, in the website's own language: the blue water, the devices over one shared picture, and every platform
 * as a line of large type. The visitor's own device comes first; a platform without its store link yet says so plainly
 * and offers the web app, which works today. No link is ever invented.
 */
export function Download() {
  const root = useRef<HTMLElement>(null);
  const [lang, setLang] = useState<Lang>(startingLang);
  const w = WORDS[lang];
  const mine = useMemo(detect, []);
  const order = useMemo(() => [mine, ...ORDER.filter((p) => p !== mine)], [mine]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('ebru.lang', lang);
    } catch {
      //the choice still holds until the page closes
    }
  }, [lang]);

  useGSAP(
    () => {
      if (reducedMotion()) return;
      const q = gsap.utils.selector(root);
      revealTitle(q('.platforms-title')[0], q('.platforms-head')[0]);
      revealCopy(q('.platforms-head .lead, .dl-eyebrow'), q('.platforms-head')[0]);
      gsap.from(q('.dl-row'), { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: q('.dl-rows')[0], start: 'top 88%' } });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  const row = (p: Platform) => {
    const href = p === 'windows' ? null : LINKS_BY_PLATFORM[p];
    const comingSoon = !href && (p === 'ios' || p === 'mac');
    const tone = p === mine ? 'solid' : 'line';
    return (
      <li key={p} className="dl-row" data-mine={p === mine || undefined} data-soon={comingSoon || undefined}>
        <h2 className="display dl-name">
          <Icon mark={PLATFORM_MARK[p]} className="dl-mark-icon" />
          {w.names[p]}
          {p !== 'windows' && <span className="dl-beta">{w.beta}</span>}
          {p === mine && <span className="dl-mine">{w.mine}</span>}
        </h2>
        <div className="dl-act">
          {p === 'windows' ? (
            <>
              <p>{w.windows}</p>
              <div className="dl-choices">
                {WINDOWS_DOWNLOADS.map(({ architecture, href }) => (
                  <LinkButton key={architecture} href={href} tone={tone} className="dl-store"
                    icon={<Icon mark={STORE_MARK.windows} className="btn-icon dl-btn-icon" />}>
                    <span>{w.go.windows} <bdi>{architecture}</bdi></span>
                    <span className="dl-beta">{w.beta}</span>
                  </LinkButton>
                ))}
              </div>
            </>
          ) : (
            <>
              {comingSoon && <span className="dl-soon">{w.soon}</span>}
              <p>{href ? w.ready[p] : w.waiting[p]}</p>
              {href ? (
                <LinkButton href={href} tone={tone} rel={p === 'web' ? undefined : 'noopener'} icon={<Icon mark={STORE_MARK[p]} className="btn-icon dl-btn-icon" />} className="dl-store">
                  {w.go[p]}
                </LinkButton>
              ) : (
                <LinkButton href={LINKS.app} tone={tone} icon={<Icon mark="globe" className="btn-icon dl-btn-icon" />}>
                  {w.browser}
                </LinkButton>
              )}
            </>
          )}
        </div>
      </li>
    );
  };

  return (
    <main className="platforms dl" ref={root} data-nav="dark">
      <header className="dl-top">
        <a className="dl-mark" href={LINKS.site} aria-label={w.home}>
          <Flower />
        </a>
        <button type="button" className="dl-lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} lang={lang === 'en' ? 'ar' : 'en'}>
          {w.switch}
        </button>
      </header>
      <div className="platforms-in">
        <div className="platforms-head">
          <div>
            <p className="dl-eyebrow">{w.eyebrow}</p>
            <h1 className="display h-xl platforms-title" key={lang}>
              {w.title}
            </h1>
          </div>
          <p className="lead">{w.lead}</p>
        </div>
        <Devices />
        <ol className="dl-rows">{order.map(row)}</ol>
        <p className="dl-invite">
          {w.invite} <a href={`${LINKS.site}request-access`}>{w.ask}</a>
        </p>
      </div>
    </main>
  );
}
