import './brand/fonts.ts';

type Lang = 'ar' | 'en';
const toggle = document.querySelector<HTMLButtonElement>('#missing-language');
let lang: Lang = navigator.language.toLowerCase().startsWith('ar') ? 'ar' : 'en';
try {
  const saved = localStorage.getItem('ebru.lang');
  if (saved === 'ar' || saved === 'en') lang = saved;
} catch {
  // fall back to browser language
}

function presentLanguage() {
  const isArabic = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.title = isArabic ? 'ebru. الصفحة غير موجودة' : 'ebru. Page not found';
  if (toggle) {
    toggle.lang = isArabic ? 'en' : 'ar';
    toggle.textContent = isArabic ? 'English' : 'العربية';
  }
}

presentLanguage();
if (toggle) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    presentLanguage();
    try {
      localStorage.setItem('ebru.lang', lang);
    } catch {
      // ignore storage errors
    }
  });
}
