/* VATRA — GitHub Pages. تنظیمات صفحه و محصولات از دو فایل جدا بارگذاری می‌شوند؛
   صاحب مخزن هر دو را از فرم‌های Pages CMS مدیریت می‌کند. */

const COPY = {
  ro: {
    navShawarma: 'Shawarma', navMeat: 'Alte specialități',
    introEyebrow: 'VITRINA COMPANIEI · SHAWARMA & CARNE',
    introLine1: 'Shawarma,', introLine2: 'în mișcare.',
    introDescription: 'O vitrină cu rotire blândă, modele selectate și gustul cărnii în prim-plan.',
    introNote: 'Povestea începe la rotisor.',
    carouselEyebrow: 'COLECȚIA SHAWARMA', carouselTitle: 'Alege-ți <em>favorita.</em>',
    carouselHelp: 'Glisează sau atinge o copertă laterală. Selecția ta ajunge în centru.',
    rotisserieTag: 'SHAWARMA LA ROTISOR', regularTag: 'SHAWARMA',
    swipeHint: 'Glisează pentru a schimba modelul', changeShawarma: 'Schimbă shawarma', detailsEyebrow: 'MODEL SELECTAT',
    meatEyebrow: 'DIN ACEEAȘI VITRINĂ', meatTitle: 'Alte <em>specialități.</em>',
    meatIntro: 'Specialități din carne selectate pentru vitrina companiei.',
    footerCopy: 'Vitrină vizuală · Shawarma și specialități din carne',
    showcaseOnly: 'Doar prezentare · fără comenzi online',
    prev: 'Modelul anterior', next: 'Modelul următor',
    carouselAria: 'Carusel de modele shawarma', dotsAria: 'Alege modelul shawarma',
    languageAria: 'Limba interfeței', themeLight: 'Activează modul luminos', themeDark: 'Activează modul întunecat',
    model3d: 'MODEL 3D', photoHint: 'Imagine în pregătire',
    cookerAlt: 'Cuptor comercial pentru shawarma, în funcțiune',
    meatPrev: 'Derulează produsele înapoi', meatNext: 'Derulează produsele înainte'
  },
  en: {
    navShawarma: 'Shawarma', navMeat: 'Meat specialties',
    introEyebrow: 'COMPANY SHOWCASE · SHAWARMA & MEAT',
    introLine1: 'Shawarma,', introLine2: 'in motion.',
    introDescription: 'A softly revolving showcase, selected models, and meat in the spotlight.',
    introNote: 'The story begins at the rotisserie.',
    carouselEyebrow: 'THE SHAWARMA COLLECTION', carouselTitle: 'Meet your <em>favourite.</em>',
    carouselHelp: 'Swipe or tap a side cover. Your selection moves to the center.',
    rotisserieTag: 'ROTISSERIE SHAWARMA', regularTag: 'SHAWARMA',
    swipeHint: 'Swipe to change the model', changeShawarma: 'Change shawarma', detailsEyebrow: 'SELECTED MODEL',
    meatEyebrow: 'FROM THE SAME SHOWCASE', meatTitle: 'More <em>specialties.</em>',
    meatIntro: 'Selected meat specialties from our company showcase.',
    footerCopy: 'Visual showcase · Shawarma and meat specialties',
    showcaseOnly: 'Display only · no online ordering',
    prev: 'Previous model', next: 'Next model',
    carouselAria: 'Shawarma model carousel', dotsAria: 'Choose a shawarma model',
    languageAria: 'Interface language', themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode',
    model3d: '3D MODEL', photoHint: 'Image coming soon',
    cookerAlt: 'Commercial shawarma cooker switched on',
    meatPrev: 'Scroll products backward', meatNext: 'Scroll products forward'
  }
};

/* محتوای زیر فقط در صورت باز نشدن فایل JSON، نمایش جایگزین آفلاین است. */
const SHAWARMA_PRODUCTS = [
  { id: 'shawarma-01', name: { ro: 'Shawarma 01', en: 'Shawarma 01' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-02', name: { ro: 'Shawarma 02', en: 'Shawarma 02' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-03', name: { ro: 'Shawarma 03', en: 'Shawarma 03' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-04', name: { ro: 'Shawarma 04', en: 'Shawarma 04' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-05', name: { ro: 'Shawarma 05', en: 'Shawarma 05' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-06', name: { ro: 'Shawarma 06', en: 'Shawarma 06' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-07', name: { ro: 'Shawarma 07', en: 'Shawarma 07' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: 'shawarma-07.glb', isRotisserie: true },
  { id: 'shawarma-08', name: { ro: 'Shawarma 08', en: 'Shawarma 08' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-09', name: { ro: 'Shawarma 09', en: 'Shawarma 09' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true },
  { id: 'shawarma-10', name: { ro: 'Shawarma 10', en: 'Shawarma 10' }, description: { ro: '', en: '' }, ovenNotes: { ro: '', en: '' }, assetFile: '', isRotisserie: true }
];

/* محتوای زیر فقط در صورت باز نشدن فایل JSON، نمایش جایگزین آفلاین است. */
const MEAT_PRODUCTS = [
  { id: 'meat-01', name: { ro: 'Kebab', en: 'Kebab' }, description: { ro: 'Produs din carne', en: 'Meat specialty' }, imageFile: '' },
  { id: 'meat-02', name: { ro: 'Frigărui', en: 'Skewers' }, description: { ro: 'Preparat din carne', en: 'Meat preparation' }, imageFile: '' },
  { id: 'meat-03', name: { ro: 'Specialitate', en: 'Specialty' }, description: { ro: 'Selecție din vitrină', en: 'Showcase selection' }, imageFile: '' }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const copy = COPY;
const SITE_DEFAULTS = {
  pageTitle: { ro: 'VATRA — Vitrina companiei', en: 'VATRA — Company showcase' },
  metaDescription: {
    ro: 'O vitrină vizuală pentru shawarma și specialități din carne.',
    en: 'A visual showcase for shawarma and meat specialties.'
  },
  brandName: 'VATRA', brandTagline: { ro: 'SHAWARMA ATELIER', en: 'SHAWARMA ATELIER' },
  brandMarkVisible: true, languageSwitchVisible: true, themeToggleVisible: true,
  navLinks: [
    { label: { ro: 'Shawarma', en: 'Shawarma' }, target: '#shawarma', visible: true },
    { label: { ro: 'Alte specialități', en: 'Meat specialties' }, target: '#meat', visible: true }
  ],
  hero: {
    visible: true, eyebrow: { ro: 'VITRINA COMPANIEI · SHAWARMA & CARNE', en: 'COMPANY SHOWCASE · SHAWARMA & MEAT' },
    titleLine1: { ro: 'Shawarma,', en: 'Shawarma,' }, titleLine2: { ro: 'în mișcare.', en: 'in motion.' },
    description: { ro: COPY.ro.introDescription, en: COPY.en.introDescription },
    note: { ro: COPY.ro.introNote, en: COPY.en.introNote }
  },
  shawarmaSection: {
    visible: true, eyebrow: { ro: COPY.ro.carouselEyebrow, en: COPY.en.carouselEyebrow },
    titleLead: { ro: 'Alege-ți ', en: 'Meet your ' }, titleAccent: { ro: 'favorita.', en: 'favourite.' },
    help: { ro: COPY.ro.carouselHelp, en: COPY.en.carouselHelp }, detailsVisible: true,
    modelSize: 85, modelVerticalOffset: -18, modelCameraAzimuth: 0, modelCameraElevation: 80
  },
  meatSection: {
    visible: true, eyebrow: { ro: COPY.ro.meatEyebrow, en: COPY.en.meatEyebrow },
    titleLead: { ro: 'Alte ', en: 'More ' }, titleAccent: { ro: 'specialități.', en: 'specialties.' },
    description: { ro: COPY.ro.meatIntro, en: COPY.en.meatIntro }, footerNoteVisible: true
  },
  footer: {
    visible: true,
    copy: { ro: COPY.ro.footerCopy, en: COPY.en.footerCopy },
    stamp: { ro: 'VATRA · SHAWARMA ATELIER', en: 'VATRA · SHAWARMA ATELIER' }
  },
  customSections: []
};
let models = SHAWARMA_PRODUCTS.filter((item) => item && item.id);
let meatItems = MEAT_PRODUCTS.filter((item) => item && item.id);
let productCategories = [];
let siteText = {};
let siteSettings = mergeSettings(SITE_DEFAULTS, {});

function readPreference(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}
function writePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Private browsing may block storage. */ }
}
let language = readPreference('vatra-language', 'ro') === 'en' ? 'en' : 'ro';
let theme = readPreference('vatra-theme', 'light') === 'dark' ? 'dark' : 'light';
const rememberedIndex = Number(readPreference('vatra-selected-shawarma', '6'));
let selectedIndex = Number.isInteger(rememberedIndex) ? rememberedIndex : 6;
let dragStartX = null;

const el = {
  stage: $('#carousel-stage'), track: $('#carousel-track'),
  ovenBackground: $('#rotisserie-background'), dots: $('#carousel-dots'),
  counter: $('#stage-counter'), previous: $('#previous-model'), next: $('#next-model'),
  detailsTitle: $('#details-heading'), detailsType: $('#details-type'),
  detailsDescription: $('#details-description'), detailsOvenNotes: $('#details-oven-notes'),
  introIndex: $('.intro-index'), meatTrack: $('#meat-track'), meatViewport: $('#meat-viewport'),
  theme: $('#theme-toggle')
};

function t(key) { return copy[language][key]; }
function textOf(value) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  return value[language] || value.ro || value.en || '';
}
function nameOf(item, fallback = '') { return textOf(item?.name) || fallback; }
function escapeHTML(value = '') {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
function assetURL(fileName) {
  const raw = String(fileName || '').trim();
  if (!raw) return '';
  if (/^(https?:|data:|blob:)/i.test(raw)) return raw;
  const normalized = raw.replaceAll('\\', '/').replace(/^\/+/, '').replace(/^\.\/+/, '');
  const relative = normalized.startsWith('assets/') ? normalized : `assets/${normalized}`;
  return `./${relative.split('/').map((part) => encodeURIComponent(part)).join('/')}`;
}
function getAsset(item) {
  const fileName = String(item.modelFile || item.imageFile || item.assetFile || '').trim();
  if (!fileName) return null;
  const kind = item.modelFile || fileName.toLowerCase().endsWith('.glb') ? 'model' : 'photo';
  return { url: assetURL(fileName), kind };
}

function applyLanguage() {
  const strings = copy[language];
  document.documentElement.lang = language;
  document.title = textOf(siteSettings.pageTitle) || (language === 'ro' ? 'VATRA — Vitrina companiei' : 'VATRA — Company showcase');
  $$('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (['carouselTitle', 'meatTitle'].includes(key)) node.innerHTML = strings[key];
    else if (strings[key] !== undefined) node.textContent = strings[key];
  });
  const editableTextMap = {
    introLine1: 'heroLine1', introLine2: 'heroLine2', introDescription: 'heroDescription',
    introNote: 'heroNote', carouselHelp: 'shawarmaHelp', meatIntro: 'meatIntro', footerCopy: 'footerCopy'
  };
  Object.entries(editableTextMap).forEach(([elementKey, contentKey]) => {
    const node = $(`[data-i18n="${elementKey}"]`);
    if (node && Object.prototype.hasOwnProperty.call(siteText, contentKey)) node.textContent = textOf(siteText[contentKey]);
  });
  applySiteSettings();
  $$('.language-button').forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  $('.language-switch').setAttribute('aria-label', strings.languageAria);
  $('.main-nav').setAttribute('aria-label', language === 'ro' ? 'Navigare principală' : 'Main navigation');
  el.stage.setAttribute('aria-label', strings.carouselAria);
  el.previous.setAttribute('aria-label', strings.prev);
  el.next.setAttribute('aria-label', strings.next);
  $('#change-model').setAttribute('aria-label', strings.changeShawarma);
  el.dots.setAttribute('aria-label', strings.dotsAria);
  el.theme.setAttribute('aria-label', theme === 'dark' ? strings.themeLight : strings.themeDark);
  el.theme.setAttribute('title', theme === 'dark' ? strings.themeLight : strings.themeDark);
  $$('[data-scroll-meat="-1"]').forEach((button) => button.setAttribute('aria-label', strings.meatPrev));
  $$('[data-scroll-meat="1"]').forEach((button) => button.setAttribute('aria-label', strings.meatNext));
  renderCarousel();
  renderMeatItems();
}

function safeSectionId(value, fallback = 'section') {
  const slug = String(value || fallback).toLowerCase().replace(/[^a-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '');
  return slug || fallback;
}
function safeHref(value) {
  const href = String(value || '').trim();
  if (href === '#hero-section') return '#shawarma';
  if (/^#[a-zA-Z][\w-]*$/.test(href) || /^https:\/\//i.test(href)) return href;
  return '#shawarma';
}
function putText(selector, value) {
  const node = $(selector);
  if (node) node.textContent = textOf(value);
}
function mergeSettings(base, incoming) {
  if (Array.isArray(base)) return Array.isArray(incoming) ? incoming : base;
  if (!base || typeof base !== 'object') return incoming === undefined ? base : incoming;
  const result = { ...base };
  if (incoming && typeof incoming === 'object' && !Array.isArray(incoming)) {
    Object.keys(incoming).forEach((key) => {
      result[key] = key in base ? mergeSettings(base[key], incoming[key]) : incoming[key];
    });
  }
  return result;
}
function applySiteSettings() {
  const settings = siteSettings;
  const hero = settings.hero || SITE_DEFAULTS.hero;
  const shawarma = settings.shawarmaSection || SITE_DEFAULTS.shawarmaSection;
  const meat = settings.meatSection || SITE_DEFAULTS.meatSection;
  const footer = settings.footer || SITE_DEFAULTS.footer;
  const meta = $('meta[name="description"]');
  if (meta) meta.content = textOf(settings.metaDescription) || SITE_DEFAULTS.metaDescription[language];

  putText('#brand-name', settings.brandName || SITE_DEFAULTS.brandName);
  putText('#brand-tagline', settings.brandTagline || SITE_DEFAULTS.brandTagline);
  const brandLogo = $('#brand-logo-image');
  const logoPath = String(settings.brandLogo || '').trim();
  if (brandLogo) {
    brandLogo.hidden = !logoPath || settings.brandMarkVisible === false;
    if (logoPath) brandLogo.src = assetURL(logoPath);
  }
  putText('[data-i18n="introEyebrow"]', hero.eyebrow || SITE_DEFAULTS.hero.eyebrow);
  putText('[data-i18n="introLine1"]', hero.titleLine1 || SITE_DEFAULTS.hero.titleLine1);
  putText('[data-i18n="introLine2"]', hero.titleLine2 || SITE_DEFAULTS.hero.titleLine2);
  putText('[data-i18n="introDescription"]', hero.description || SITE_DEFAULTS.hero.description);
  putText('[data-i18n="introNote"]', hero.note || SITE_DEFAULTS.hero.note);
  putText('[data-i18n="carouselEyebrow"]', shawarma.eyebrow || SITE_DEFAULTS.shawarmaSection.eyebrow);
  putText('#shawarma-title-lead', shawarma.titleLead || SITE_DEFAULTS.shawarmaSection.titleLead);
  putText('#shawarma-title-accent', shawarma.titleAccent || SITE_DEFAULTS.shawarmaSection.titleAccent);
  putText('[data-i18n="carouselHelp"]', shawarma.help || SITE_DEFAULTS.shawarmaSection.help);
  const modelSize = Number(shawarma.modelSize);
  const modelOffset = Number(shawarma.modelVerticalOffset);
  document.documentElement.style.setProperty('--shawarma-model-offset', `${Math.max(-80, Math.min(80, Number.isFinite(modelOffset) ? modelOffset : SITE_DEFAULTS.shawarmaSection.modelVerticalOffset))}px`);
  document.documentElement.dataset.shawarmaModelSize = String(Math.max(60, Math.min(120, Number.isFinite(modelSize) ? modelSize : SITE_DEFAULTS.shawarmaSection.modelSize)));
  const azimuth = Number(shawarma.modelCameraAzimuth);
  const elevation = Number(shawarma.modelCameraElevation);
  document.documentElement.dataset.shawarmaCameraAzimuth = String(Math.max(-180, Math.min(180, Number.isFinite(azimuth) ? azimuth : SITE_DEFAULTS.shawarmaSection.modelCameraAzimuth)));
  document.documentElement.dataset.shawarmaCameraElevation = String(Math.max(60, Math.min(120, Number.isFinite(elevation) ? elevation : SITE_DEFAULTS.shawarmaSection.modelCameraElevation)));
  putText('[data-i18n="meatEyebrow"]', meat.eyebrow || SITE_DEFAULTS.meatSection.eyebrow);
  putText('#meat-title-lead', meat.titleLead || SITE_DEFAULTS.meatSection.titleLead);
  putText('#meat-title-accent', meat.titleAccent || SITE_DEFAULTS.meatSection.titleAccent);
  putText('[data-i18n="meatIntro"]', meat.description || SITE_DEFAULTS.meatSection.description);
  putText('[data-i18n="footerCopy"]', footer.copy || siteText.footerCopy || SITE_DEFAULTS.footer.copy);
  putText('#footer-brand-name', textOf(settings.brandName) || SITE_DEFAULTS.brandName);
  putText('#footer-stamp', footer.stamp || SITE_DEFAULTS.footer.stamp);

  $('#language-switch').hidden = settings.languageSwitchVisible === false;
  $('#theme-toggle').hidden = settings.themeToggleVisible === false;
  const heroSection = $('#hero-section');
  if (heroSection) heroSection.hidden = hero.visible === false;
  $('#shawarma').hidden = shawarma.visible === false;
  $('.details-panel').hidden = shawarma.detailsVisible === false;
  $('#meat').hidden = meat.visible === false;
  $('.meat-footnote').hidden = meat.footerNoteVisible === false;
  $('#site-footer').hidden = footer.visible === false;

  const navHost = $('#main-nav-links');
  const links = Array.isArray(settings.navLinks) ? settings.navLinks : SITE_DEFAULTS.navLinks;
  navHost.innerHTML = links.filter((item) => item && item.visible !== false).map((item) =>
    `<a href="${escapeHTML(safeHref(item.target))}">${escapeHTML(textOf(item.label))}</a>`
  ).join('');
  $('#main-nav').hidden = !links.some((item) => item && item.visible !== false);

  const customHost = $('#custom-sections');
  const sections = Array.isArray(settings.customSections) ? settings.customSections : [];
  const usedIds = new Set(['top', 'shawarma', 'meat', 'hero-section']);
  customHost.innerHTML = sections.filter((item) => item && item.visible !== false).map((item, index) => {
    let id = safeSectionId(item.id, `section-${index + 1}`);
    if (usedIds.has(id)) id = `custom-${id}`;
    while (usedIds.has(id)) id += '-item';
    usedIds.add(id);
    const title = textOf(item.title);
    const eyebrow = textOf(item.eyebrow);
    const body = textOf(item.body);
    const imagePath = String(item.imageFile || '').trim();
    const image = imagePath ? `<img class="custom-section-image" src="${escapeHTML(assetURL(imagePath))}" alt="${escapeHTML(title)}">` : '';
    return `<section class="custom-section page-wrap" id="${escapeHTML(id)}"><div class="custom-section-card glass">${eyebrow ? `<p class="eyebrow"><span class="eyebrow-line"></span>${escapeHTML(eyebrow)}</p>` : ''}${title ? `<h2>${escapeHTML(title)}</h2>` : ''}${body ? `<p>${escapeHTML(body)}</p>` : ''}${image}</div></section>`;
  }).join('');
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  $('meta[name="theme-color"]').content = theme === 'dark' ? '#171b18' : '#f3f0e8';
  el.theme.setAttribute('aria-label', theme === 'dark' ? t('themeLight') : t('themeDark'));
  el.theme.setAttribute('title', theme === 'dark' ? t('themeLight') : t('themeDark'));
}

function circularOffset(index) {
  const total = models.length;
  let offset = (index - selectedIndex + total) % total;
  if (offset > total / 2) offset -= total;
  return offset;
}
function cardScale(distance) { return [1, .73, .53, .37, .27, .22][Math.min(distance, 5)]; }
function cardOpacity(distance) { return [1, .74, .43, .19, .07, 0][Math.min(distance, 5)]; }
function cardBlur(distance) { return [0, .15, 1.2, 2.6, 4, 5][Math.min(distance, 5)]; }

function renderCardContent(model, active, index) {
  const asset = getAsset(model);
  const name = nameOf(model, `Shawarma ${String(index + 1).padStart(2, '0')}`);
  if (!asset) return '';
  if (asset?.kind === 'model' && active) {
    const settings = siteSettings.shawarmaSection || SITE_DEFAULTS.shawarmaSection;
    const azimuth = Number(settings.modelCameraAzimuth);
    const elevation = Number(settings.modelCameraElevation);
    const cameraAzimuth = Math.max(-180, Math.min(180, Number.isFinite(azimuth) ? azimuth : SITE_DEFAULTS.shawarmaSection.modelCameraAzimuth));
    const cameraElevation = Math.max(60, Math.min(120, Number.isFinite(elevation) ? elevation : SITE_DEFAULTS.shawarmaSection.modelCameraElevation));
    const rotationAttrs = ` auto-rotate auto-rotate-delay="0" rotation-per-second="13deg" camera-orbit="${cameraAzimuth}deg ${cameraElevation}deg 82%"`;
    const viewerClass = ` class="shawarma-model-viewer${model.isRotisserie ? ' rotisserie-model-viewer' : ''}"`;
    return `<model-viewer${viewerClass} src="${escapeHTML(asset.url)}" alt="${escapeHTML(name)}"${rotationAttrs} shadow-intensity=".55" exposure=".9" interaction-prompt="none" loading="eager" touch-action="pan-y"></model-viewer>`;
  }
  if (asset?.kind === 'photo') return `<img class="cover-photo" src="${escapeHTML(asset.url)}" alt="${escapeHTML(name)}">`;
  return '';
}

function updateDetailsPanel() {
  const model = models[selectedIndex];
  if (!model) {
    el.detailsTitle.textContent = '—';
    el.detailsDescription.hidden = true;
    el.detailsOvenNotes.hidden = true;
    return;
  }
  el.detailsTitle.textContent = nameOf(model, `Shawarma ${String(selectedIndex + 1).padStart(2, '0')}`);
  el.detailsType.textContent = model.isRotisserie ? t('rotisserieTag') : t('regularTag');
  const description = textOf(model.description);
  el.detailsDescription.textContent = description;
  el.detailsDescription.hidden = !description;
  const ovenNotes = textOf(model.ovenNotes);
  el.detailsOvenNotes.textContent = ovenNotes;
  el.detailsOvenNotes.hidden = !ovenNotes;
}

function renderCarousel() {
  if (!models.length) {
    el.track.innerHTML = '';
    el.dots.innerHTML = '';
    el.counter.textContent = '00 / 00';
    return;
  }
  selectedIndex = Math.max(0, Math.min(selectedIndex, models.length - 1));
  $$('.carousel-card', el.track).forEach((card) => {
    if (Number(card.dataset.index) >= models.length) card.remove();
  });
  const stageWidth = el.stage.clientWidth || 900;
  const spacing = Math.max(96, Math.min(stageWidth * (stageWidth < 520 ? .385 : .35), 385));

  models.forEach((model, index) => {
    const offset = circularOffset(index);
    const distance = Math.abs(offset);
    const active = index === selectedIndex;
    let card = $(`.carousel-card[data-index="${index}"]`, el.track);
    const isNew = !card;
    if (!card) card = document.createElement('article');
    const asset = getAsset(model);
    const name = nameOf(model, `Shawarma ${String(index + 1).padStart(2, '0')}`);
    const description = textOf(model.description);
    const contentSignature = [model.id, name, description, Boolean(model.isRotisserie), active, asset?.kind || '', asset?.url || '', language].join('|');

    card.className = `carousel-card${active ? ' is-active' : ''}${active && model.isRotisserie && asset?.kind === 'model' ? ' has-rotisserie-model' : ''}`;
    card.dataset.index = String(index);
    card.setAttribute('aria-label', `${name}${model.isRotisserie ? ` — ${t('rotisserieTag')}` : ''}`);
    card.tabIndex = active ? 0 : -1;
    card.style.zIndex = String(20 - distance);
    card.style.opacity = String(cardOpacity(distance));
    card.style.filter = `blur(${cardBlur(distance)}px)`;
    card.style.pointerEvents = distance > 3 ? 'none' : 'auto';
    const tilt = offset === 0 ? 0 : -Math.sign(offset) * Math.min(12, distance * 4);
    card.style.transform = `translate(calc(-50% + ${offset * spacing}px), -50%) rotateY(${tilt}deg) scale(${cardScale(distance)})`;

    if (card.dataset.contentSignature !== contentSignature) {
      card.innerHTML = renderCardContent(model, active, index);
      card.dataset.contentSignature = contentSignature;
      card.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => image.remove(), { once: true }));
      const viewer = card.querySelector('model-viewer');
      if (viewer) viewer.addEventListener('load', () => {
        try {
          const orbit = viewer.getCameraOrbit();
          if (Number.isFinite(orbit.radius)) {
            const configuredSize = Number(siteSettings.shawarmaSection?.modelSize);
            const modelSize = Math.max(60, Math.min(120, Number.isFinite(configuredSize) ? configuredSize : SITE_DEFAULTS.shawarmaSection.modelSize));
            const configuredAzimuth = Number(siteSettings.shawarmaSection?.modelCameraAzimuth);
            const configuredElevation = Number(siteSettings.shawarmaSection?.modelCameraElevation);
            const azimuth = Math.max(-180, Math.min(180, Number.isFinite(configuredAzimuth) ? configuredAzimuth : SITE_DEFAULTS.shawarmaSection.modelCameraAzimuth));
            const elevation = Math.max(60, Math.min(120, Number.isFinite(configuredElevation) ? configuredElevation : SITE_DEFAULTS.shawarmaSection.modelCameraElevation));
            viewer.cameraOrbit = `${azimuth}deg ${elevation}deg ${orbit.radius * (100 / modelSize)}m`;
          }
        } catch { /* Keep the viewer's default orbit if the model has not loaded yet. */ }
      }, { once: true });
    }
    if (isNew) el.track.append(card);
  });

  el.ovenBackground.classList.add('is-visible');
  el.ovenBackground.alt = t('cookerAlt');
  el.dots.innerHTML = models.map((model, index) => {
    const label = nameOf(model, `Shawarma ${String(index + 1).padStart(2, '0')}`);
    return `<button type="button" class="carousel-dot${index === selectedIndex ? ' is-active' : ''}" data-select-model="${index}" aria-label="${escapeHTML(label)}" aria-current="${index === selectedIndex ? 'true' : 'false'}"></button>`;
  }).join('');
  el.counter.innerHTML = `${String(selectedIndex + 1).padStart(2, '0')} <i>/</i> ${String(models.length).padStart(2, '0')}`;
  if (el.introIndex) el.introIndex.innerHTML = `${String(selectedIndex + 1).padStart(2, '0')} <i>—</i> ${String(models.length).padStart(2, '0')}`;
  $('.stage-caption .caption-kicker').textContent = models[selectedIndex].isRotisserie ? t('rotisserieTag') : t('regularTag');
  updateDetailsPanel();
  if (!el.track.dataset.readyScheduled) {
    el.track.dataset.readyScheduled = 'true';
    requestAnimationFrame(() => el.track.classList.add('is-ready'));
  }
}

function renderMeatItems() {
  const categoriesHost = $('#product-categories');
  const hasCategories = productCategories.some((category) => category && category.visible !== false);
  $('#default-meat-arrows').hidden = hasCategories;
  el.meatViewport.hidden = hasCategories;
  if (hasCategories) {
    categoriesHost.innerHTML = productCategories.filter((category) => category && category.visible !== false).map((category, index) => {
      const title = textOf(category.title) || (language === 'ro' ? `Categorie ${index + 1}` : `Category ${index + 1}`);
      const description = textOf(category.description);
      const products = Array.isArray(category.products) ? category.products : [];
      const cards = products.map((item, itemIndex) => renderMeatCard(item, itemIndex)).join('');
      const emptyMessage = language === 'ro' ? 'Adaugă produse în această categorie din Pages CMS.' : 'Add products to this category in Pages CMS.';
      const controls = products.length ? `<div class="meat-arrows"><button class="small-arrow glass-inset" type="button" data-scroll-category="${index}" data-scroll-direction="-1" aria-label="${escapeHTML(t('meatPrev'))}">‹</button><button class="small-arrow glass-inset" type="button" data-scroll-category="${index}" data-scroll-direction="1" aria-label="${escapeHTML(t('meatNext'))}">›</button></div>` : '';
      return `<section class="product-category" aria-labelledby="product-category-title-${index}"><div class="product-category-heading"><div><h3 id="product-category-title-${index}">${escapeHTML(title)}</h3>${description ? `<p>${escapeHTML(description)}</p>` : ''}</div>${controls}</div>${products.length ? `<div class="meat-viewport category-viewport" data-category-viewport="${index}"><div class="meat-track">${cards}</div></div>` : `<p class="category-empty">${emptyMessage}</p>`}</section>`;
    }).join('');
    categoriesHost.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => image.remove(), { once: true }));
    return;
  }
  categoriesHost.innerHTML = '';
  el.meatTrack.innerHTML = meatItems.map((item, index) => renderMeatCard(item, index)).join('');
  el.meatTrack.querySelectorAll('img').forEach((image) => image.addEventListener('error', () => image.remove(), { once: true }));
}

function renderMeatCard(item, index) {
    const name = nameOf(item, `Product ${String(index + 1).padStart(2, '0')}`);
    const description = textOf(item.description);
    const image = item.imageFile
      ? `<img src="${escapeHTML(assetURL(item.imageFile))}" alt="${escapeHTML(name)}">`
      : '';
    return `<article class="meat-card"><div class="meat-cover">${image}</div><div class="meat-card-info"><div><h3>${escapeHTML(name)}</h3>${description ? `<p>${escapeHTML(description)}</p>` : ''}</div></div></article>`;
}

function selectModel(index) {
  if (!models.length) return;
  selectedIndex = (index + models.length) % models.length;
  writePreference('vatra-selected-shawarma', String(selectedIndex));
  renderCarousel();
}

async function loadCatalog() {
  const settingsPromise = fetch('./content/site-settings.json', { cache: 'no-store' })
    .then((response) => response.ok ? response.json() : null)
    .catch(() => null);
  try {
    const response = await fetch('./content/catalog.json', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Catalog request failed: ${response.status}`);
    const catalog = await response.json();
    if (Array.isArray(catalog.shawarma) && catalog.shawarma.length) {
      models = catalog.shawarma.filter((item) => item && typeof item === 'object').map((item, index) => ({
        ...item, id: item.id || `shawarma-${String(index + 1).padStart(2, '0')}`
      }));
    }
    if (Array.isArray(catalog.meatProducts)) {
      meatItems = catalog.meatProducts.filter((item) => item && typeof item === 'object').map((item, index) => ({
        ...item, id: item.id || `meat-${String(index + 1).padStart(2, '0')}`
      }));
    }
    if (Array.isArray(catalog.productCategories)) {
      productCategories = catalog.productCategories.filter((category) => category && typeof category === 'object');
    }
    if (catalog.siteText && typeof catalog.siteText === 'object') siteText = catalog.siteText;
    siteSettings = mergeSettings(SITE_DEFAULTS, catalog.siteSettings || {});
    const legacy = catalog.siteText || {};
    const migrate = (oldKey, group, newKey) => {
      if (legacy[oldKey] && !(catalog.siteSettings?.[group]?.[newKey])) siteSettings[group][newKey] = legacy[oldKey];
    };
    migrate('heroLine1', 'hero', 'titleLine1');
    migrate('heroLine2', 'hero', 'titleLine2');
    migrate('heroDescription', 'hero', 'description');
    migrate('heroNote', 'hero', 'note');
    migrate('shawarmaHelp', 'shawarmaSection', 'help');
    migrate('meatIntro', 'meatSection', 'description');
    migrate('footerCopy', 'footer', 'copy');
  } catch (error) {
    console.error('VATRA content file could not be loaded; built-in fallback content is shown.', error);
  }
  const separateSettings = await settingsPromise;
  if (separateSettings && typeof separateSettings === 'object') {
    siteSettings = mergeSettings(siteSettings, separateSettings);
  }
  selectedIndex = Math.max(0, Math.min(selectedIndex, Math.max(models.length - 1, 0)));
  applyLanguage();
  document.body.classList.remove('is-loading');
  document.body.classList.add('is-ready');
}

// زبان، تم، فلش‌ها و انتخاب کارت‌ها؛ هیچ کنترل ویرایش کاتالوگی در صفحه وجود ندارد.
document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!target) return;
  const languageButton = target.closest('.language-button');
  if (languageButton) {
    language = languageButton.dataset.language === 'en' ? 'en' : 'ro';
    writePreference('vatra-language', language);
    applyLanguage();
    return;
  }
  if (target.closest('#theme-toggle')) {
    theme = theme === 'dark' ? 'light' : 'dark';
    writePreference('vatra-theme', theme);
    applyTheme();
    return;
  }
  if (target.closest('#previous-model')) { selectModel(selectedIndex - 1); return; }
  if (target.closest('#next-model')) { selectModel(selectedIndex + 1); return; }
  if (target.closest('#change-model')) { selectModel(selectedIndex + 1); return; }
  const dot = target.closest('[data-select-model]');
  if (dot) { selectModel(Number(dot.dataset.selectModel)); return; }
  const card = target.closest('.carousel-card');
  if (card && Number(card.dataset.index) !== selectedIndex) { selectModel(Number(card.dataset.index)); return; }
  const scroll = target.closest('[data-scroll-meat]');
  if (scroll) {
    const direction = Number(scroll.dataset.scrollMeat);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.meatViewport.scrollBy({ left: direction * Math.max(250, el.meatViewport.clientWidth * .72), behavior: reduced ? 'auto' : 'smooth' });
    return;
  }
  const categoryScroll = target.closest('[data-scroll-category]');
  if (categoryScroll) {
    const viewport = $(`[data-category-viewport="${categoryScroll.dataset.scrollCategory}"]`);
    if (!viewport) return;
    const direction = Number(categoryScroll.dataset.scrollDirection);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    viewport.scrollBy({ left: direction * Math.max(250, viewport.clientWidth * .72), behavior: reduced ? 'auto' : 'smooth' });
  }
});

el.stage.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); selectModel(selectedIndex + 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); selectModel(selectedIndex - 1); }
});
el.stage.addEventListener('pointerdown', (event) => {
  if (event.target.closest('model-viewer')) return;
  dragStartX = event.clientX;
});
el.stage.addEventListener('pointerup', (event) => {
  if (dragStartX === null) return;
  const delta = event.clientX - dragStartX;
  dragStartX = null;
  if (Math.abs(delta) > 42) selectModel(selectedIndex + (delta < 0 ? 1 : -1));
});
el.stage.addEventListener('pointercancel', () => { dragStartX = null; });

applyTheme();
loadCatalog();
window.addEventListener('resize', () => renderCarousel(), { passive: true });
