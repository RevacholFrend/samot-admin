// SAMOT Admin i18n (RU/EN) + system autodetect
(function () {
  const pairs = [
    ['Главная', 'Home'],
    ['Новости', 'News'],
    ['Настройки', 'Settings'],
    ['Команда', 'Team'],
    ['Баны', 'Bans'],
    ['Аналитика', 'Analytics'],
    ['Пользователи', 'Users'],
    ['Устройства', 'Devices'],
    ['Разработка', 'Development'],
    ['Обновления', 'Updates'],
    ['Документы', 'Documents'],
    ['Wiki', 'Wiki'],
    ['Выйти', 'Log out'],
    ['Сохранить', 'Save'],
    ['Обновить', 'Refresh'],
    ['Удалить', 'Delete'],
    ['Отмена', 'Cancel'],
    ['Добавить', 'Add'],
    ['Создать', 'Create'],
    ['Закрыть', 'Close'],
    ['Опубликовать', 'Publish'],
    ['Снять с публикации', 'Unpublish'],
    ['Статус скачивания', 'Download status'],
    ['Доступно — можно скачивать и играть', 'Available — can download and play'],
    ['Техработы — версия видна, скачивание временно закрыто', 'Maintenance — version visible, download temporarily closed'],
    ['Скрыто — сборка не опубликована (кнопка и версия скрыты)', 'Hidden — build not published (button and version hidden)'],
    ['Один параметр вместо двух старых переключателей.', 'One setting instead of two old toggles.'],
    ['Настройки проекта', 'Project settings'],
    ['Новый проект', 'New project'],
    ['Проект не опубликован.', 'Project not published.'],
    ['Проектов пока нет', 'No projects yet'],
    ['Нет доступа', 'No access'],
    ['Вход', 'Sign in'],
    ['Пароль', 'Password'],
    ['Войти', 'Sign in'],
    ['или', 'or'],
    ['Войти через Google', 'Sign in with Google'],
    ['Язык', 'Language'],
    ['Системный', 'System'],
    ['Поиск', 'Search'],
    ['Все проекты', 'All projects'],
    ['Последние новости', 'Latest news'],
    ['Добавить новость', 'Add news'],
    ['Заголовок', 'Title'],
    ['Текст', 'Text'],
    ['Картинка (URL)', 'Image (URL)'],
    ['Тег', 'Tag'],
    ['Активна', 'Active'],
    ['Черновик', 'Draft'],
    ['Версия', 'Version'],
    ['Ссылка на скачивание', 'Download URL'],
    ['Путь установки', 'Install path'],
    ['Роли и доступ', 'Roles and access'],
    ['Владелец', 'Owner'],
    ['Редактор', 'Editor'],
    ['Супер-админ', 'Super admin'],
    ['Причина', 'Reason'],
    ['Срок', 'Duration'],
    ['Навсегда', 'Permanent'],
    ['Разбанить', 'Unban'],
    ['Обновить аналитику', 'Refresh analytics'],
    ['Экспорт CSV', 'Export CSV'],
    ['За период', 'Period'],
    ['Скачать SAMOT Packager', 'Download SAMOT Packager'],
    ['Проверить обновления', 'Check updates'],
    ['Профиль', 'Profile'],
    ['Панель управления', 'Dashboard'],
    ['Мои проекты', 'My projects'],
    ['Редактор проекта', 'Project editor'],
    ['Общие настройки', 'General settings']
  ];

  function detect() {
    const l = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'ru'];
    return l.some(function (x) { return String(x).toLowerCase().startsWith('ru'); }) ? 'ru' : 'en';
  }
  function getPref() {
    try { return localStorage.getItem('samot_admin_lang') || 'system'; } catch (e) { return 'system'; }
  }
  function resolve(pref) {
    return (pref === 'ru' || pref === 'en') ? pref : detect();
  }

  function findPair(val) {
    for (var i = 0; i < pairs.length; i++) {
      if (pairs[i][0] === val || pairs[i][1] === val) return pairs[i];
    }
    return null;
  }

  function apply() {
    const pref = getPref();
    const L = resolve(pref);
    document.documentElement.lang = L;

    // Language switch buttons: clean text, no rectangles; highlight active.
    document.querySelectorAll('.lang-flag').forEach(function (b) {
      const on = b.dataset.lang === L;
      b.style.color = on ? '#ece7d8' : '#7a828f';
      b.style.textDecoration = on ? 'underline' : 'none';
      b.style.textUnderlineOffset = '4px';
    });

    // Text nodes: translate whole trimmed text when it matches a pair.
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      if (n.parentElement && n.parentElement.closest('[data-no-i18n]')) return;
      const t = n.nodeValue;
      if (!t || !t.trim()) return;
      const tr = t.trim();
      if (!n._orig) n._orig = tr;
      const orig = n._orig;
      const p = findPair(orig);
      if (p) {
        n.nodeValue = t.split(orig).join(L === 'en' ? p[1] : p[0]);
      }
    });

    // Placeholders.
    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(function (el) {
      const ph = el.getAttribute('placeholder') || '';
      if (!el.dataset.origPh) el.dataset.origPh = ph;
      const p = findPair(ph);
      if (p) {
        el.placeholder = (L === 'en') ? p[1] : p[0];
      }
    });

    // [data-i18n] elements.
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      let key = el.getAttribute('data-i18n-key');
      if (!key) { key = el.textContent.trim(); if (key) el.setAttribute('data-i18n-key', key); }
      if (!key) return;
      const p = findPair(key);
      if (p) {
        el.innerHTML = (L === 'en') ? p[1] : p[0];
      }
    });
  }

  window.SAMOT_I18N = {
    apply: apply,
    setPref: function (v) {
      try { localStorage.setItem('samot_admin_lang', v); } catch (e) {}
      apply();
    },
    getPref: getPref
  };

  document.addEventListener('DOMContentLoaded', function () {
    apply();
    document.querySelectorAll('.lang-flag').forEach(function (b) {
      b.addEventListener('click', function () { window.SAMOT_I18N.setPref(b.dataset.lang); });
    });
    // Re-apply after dynamic UI changes (translation of new nodes).
    let timer = null;
    const obs = new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(apply, 80);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  });
})();
