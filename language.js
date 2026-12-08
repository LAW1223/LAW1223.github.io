const switcher = document.getElementById('language');
const preferenceKey = 'academic-homepage-language';

function setLanguage(language) {
  document.documentElement.lang = language;
  const english = language === 'en';
  switcher.textContent = english ? '中文' : 'EN';
  switcher.setAttribute('aria-label', english ? '切换到中文' : 'Switch to English');
  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    if (!/^(index|publications|demos)\.html(?:[?#]|$)/.test(href)) continue;
    const [page, hash] = href.split('#');
    link.setAttribute('href', page.split('?')[0] + '?lang=' + language + (hash ? '#' + hash : ''));
  }
}

const queryLanguage = new URLSearchParams(location.search).get('lang');
let preferred = 'en';
try { preferred = localStorage.getItem(preferenceKey) || preferred; } catch {}
setLanguage((queryLanguage || preferred) === 'zh-CN' ? 'zh-CN' : 'en');
switcher.addEventListener('click', () => {
  const language = document.documentElement.lang === 'en' ? 'zh-CN' : 'en';
  setLanguage(language);
  try { localStorage.setItem(preferenceKey, language); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  try { history.replaceState(null, '', url.href); } catch {}
});
