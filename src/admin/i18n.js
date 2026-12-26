// Simple i18n for SAMOT Admin (RU/EN) + system auto-detect
(function () {
  const DICT = {
    en: {
      'Вход': 'Sign in', 'Пароль': 'Password', 'Войти': 'Sign in', 'или': 'or', 'Войти через Google': 'Sign in with Google',
      'Нет доступа': 'No access', 'Выйти': 'Log out', 'Проектов пока нет': 'No projects yet',
      'Создать проект': 'Create project', 'Сохранить': 'Save', 'Сохранить все настройки': 'Save all settings',
      'Обновить': 'Refresh', 'Удалить': 'Delete', 'Отмена': 'Cancel', 'Добавить': 'Add',
      'Главная': 'Home', 'Новости': 'News', 'Настройки': 'Settings', 'Команда': 'Team', 'Баны': 'Bans',
      'Аналитика': 'Analytics', 'Пользователи': 'Users', 'Устройства': 'Devices', 'Разработка': 'Development',
      'Обновления': 'Updates', 'Документы': 'Documents', 'Wiki': 'Wiki', 'Ревью обновлений': 'Update review',
      'Статус скачивания': 'Download status', 'Доступно — можно скачивать и играть': 'Available — can download and play',
      'Техработы — версия видна, скачивание временно закрыто': 'Maintenance — version visible, download temporarily closed',
      'Скрыто — сборка не опубликована (кнопка и версия скрыты)': 'Hidden — build not published (button and version hidden)',
      'Один параметр вместо двух старых переключателей.': 'One setting instead of two old toggles.',
      'Язык': 'Language', 'Системный': 'System', 'Русский': 'Russian', 'Английский': 'English'
    }
  };
  function detect() {
    const langs = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language || 'ru'];
    return langs.some(l => String(l).toLowerCase().startsWith('ru')) ? 'ru' : 'en';
  }
  function getPref() { try { return localStorage.getItem('samot_admin_lang') || 'system'; } catch { return 'system'; } }
  function resolve(pref) { return (pref === 'ru' || pref === 'en') ? pref : detect(); }
  function t(text) {
    const lang = resolve(getPref());
    if (lang === 'ru') return text;
    return (DICT.en && DICT.en[text]) || text;
  }
  function apply() {
    const lang = resolve(getPref());
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n-key') || el.textContent.trim();
      if (!el.getAttribute('data-i18n-key')) el.setAttribute('data-i18n-key', key);
      const val = (lang === 'en' ? (DICT.en[key] || key) : key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        if (el.placeholder) el.placeholder = (lang === 'en' ? (DICT.en[el.placeholder] || el.placeholder) : (el.getAttribute('data-i18n-orig-placeholder') || el.placeholder));
      } else {
        el.textContent = val;
      }
    });
    const sel = document.getElementById('admin-lang');
    if (sel) sel.value = getPref();
  }
  window.SAMOT_I18N = { t, apply, getPref, setPref(v){ try{localStorage.setItem('samot_admin_lang', v);}catch{} apply(); } };
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('admin-lang')?.addEventListener('change', (e)=> window.SAMOT_I18N.setPref(e.target.value));
  });
})();
