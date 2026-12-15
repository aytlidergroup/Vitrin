const copy = {
  ro: {
    navShawarma: 'Shawarma', navMeat: 'Alte specialități',
    introEyebrow: 'VITRINA COMPANIEI · SHAWARMA & CARNE', introLine1: 'Shawarma,', introLine2: 'în mișcare.',
    introDescription: 'O vitrină cu rotire blândă, modele selectate și gustul cărnii în prim-plan.', introNote: 'Povestea începe la rotisor.',
    carouselEyebrow: 'COLECȚIA SHAWARMA', carouselTitle: 'Alege-ți <em>favorita.</em>',
    carouselHelp: 'Glisează sau atinge o copertă laterală. Selecția ta ajunge în centru.',
    rotisserieTag: 'SHAWARMA LA ROTISOR', ovenPhotoAlt: 'Cuptor comercial pentru shawarma, aprins', regularTag: 'SHAWARMA', swipeHint: 'Glisează pentru a schimba modelul',
    detailsEyebrow: 'MODEL SELECTAT',
    meatEyebrow: 'DIN ACEEAȘI VITRINĂ', meatTitle: 'Alte <em>specialități.</em>',
    meatIntro: 'Specialități din carne selectate pentru vitrina companiei.',
    footerCopy: 'Vitrină vizuală · Shawarma și specialități din carne', showcaseOnly: 'Doar prezentare · fără comenzi online',
    prev: 'Modelul anterior', next: 'Modelul următor', carouselAria: 'Carusel de modele shawarma', dotsAria: 'Alege modelul shawarma',
    languageAria: 'Limba interfeței', themeLight: 'Activează modul luminos', themeDark: 'Activează modul întunecat',
    model3d: 'MODEL 3D', photoHint: 'Model în pregătire',
    productSlots: [
      { name: 'Kebab', description: 'Produs din carne' },
      { name: 'Frigărui', description: 'Preparat din carne' },
      { name: 'Specialitate', description: 'Selecție din vitrină' }
    ]
  },
  en: {
    navShawarma: 'Shawarma', navMeat: 'Meat specialties',
    introEyebrow: 'COMPANY SHOWCASE · SHAWARMA & MEAT', introLine1: 'Shawarma,', introLine2: 'in motion.',
    introDescription: 'A softly revolving showcase, selected models, and meat in the spotlight.', introNote: 'The story begins at the rotisserie.',
    carouselEyebrow: 'THE SHAWARMA COLLECTION', carouselTitle: 'Meet your <em>favourite.</em>',
    carouselHelp: 'Swipe or tap a side cover. Your selection moves to the center.',
    rotisserieTag: 'ROTISSERIE SHAWARMA', ovenPhotoAlt: 'Commercial shawarma cooker switched on', regularTag: 'SHAWARMA', swipeHint: 'Swipe to change the model',
    detailsEyebrow: 'SELECTED MODEL',
    meatEyebrow: 'FROM THE SAME SHOWCASE', meatTitle: 'More <em>specialties.</em>',
    meatIntro: 'Selected meat specialties from our company showcase.',
    footerCopy: 'Visual showcase · Shawarma and meat specialties', showcaseOnly: 'Display only · no online ordering',
    prev: 'Previous model', next: 'Next model', carouselAria: 'Shawarma model carousel', dotsAria: 'Choose a shawarma model',
    languageAria: 'Interface language', themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode',
    model3d: '3D MODEL', photoHint: 'Model in preparation',
    productSlots: [
      { name: 'Kebab', description: 'Meat specialty' },
      { name: 'Skewers', description: 'Meat preparation' },
      { name: 'Specialty', description: 'Showcase selection' }
    ]
  }
};

const DEFAULT_MODELS = Array.from({ length: 10 }, (_, index) => {
  const number = String(index + 1).padStart(2, '0');
  return {
    id: `shawarma-${number}`,
    name: `Shawarma ${number}`,
    description: '',
    isRotisserie: number === '07',
    ovenNotes: '',
    assetFile: number === '07' ? 'assets/shawarma-01.glb' : ''
    assetFile: number === '07' ? 'assets/shawarma-02.glb' : ''
    assetFile: number === '07' ? 'assets/shawarma-03.glb' : ''
    assetFile: number === '07' ? 'shawarma-04.glb' : ''
    assetFile: number === '07' ? 'shawarma-05.glb' : ''
    assetFile: number === '07' ? 'shawarma-06.glb' : ''
    assetFile: number === '07' ? 'shawarma-07.glb' : ''
    assetFile: number === '07' ? 'shawarma-08.glb' : ''
    assetFile: number === '07' ? 'shawarma-09.glb' : ''
    assetFile: number === '07' ? 'shawarma-10.glb' : ''
  };
});
const DEFAULT_MEAT = [
  { id: 'meat-starter-1', name: '', description: '', imageFile: '' },
  { id: 'meat-starter-2', name: '', description: '', imageFile: '' },
  { id: 'meat-starter-3', name: '', description: '', imageFile: '' }
];

let language = localStorage.getItem('vatra-language') === 'en' ? 'en' : 'ro';
let theme = localStorage.getItem('vatra-theme') === 'dark' ? 'dark' : 'light';
// Public GitHub Pages content is repository-owned and read-only. Ignore any
// catalog data visitors may have saved in their own browser in an older build.
const models = DEFAULT_MODELS.map((base) => ({ ...base }));
const savedSelectedIndex = localStorage.getItem('vatra-selected-shawarma');
let selectedIndex = savedSelectedIndex === null ? 6 : Number(savedSelectedIndex);
if (!Number.isInteger(selectedIndex) || selectedIndex < 0 || selectedIndex >= models.length) selectedIndex = 6;
let meatItems = DEFAULT_MEAT.map((item) => ({ ...item }));
let dragStartX = null;

const el = {
  stage: document.getElementById('carousel-stage'), track: document.getElementById('carousel-track'),
  ovenBackground: document.getElementById('rotisserie-background'),
  dots: document.getElementById('carousel-dots'), counter: document.getElementById('stage-counter'),
  previous: document.getElementById('previous-model'), next: document.getElementById('next-model'),
  detailsTitle: document.getElementById('details-heading'), detailsType: document.getElementById('details-type'),
  detailsDescription: document.getElementById('details-description'), detailsOvenNotes: document.getElementById('details-oven-notes'),
  meatTrack: document.getElementById('meat-track'), meatViewport: document.getElementById('meat-viewport'),
  theme: document.getElementById('theme-toggle')
};

function t(key) { return copy[language][key]; }
function escapeHTML(text = '') {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}
function getAsset(model) {
  if (model.assetFile) {
    const kind = model.assetFile.toLowerCase().endsWith('.glb') ? 'model' : 'photo';
    return { url: `./assets/${encodeURIComponent(model.assetFile)}`, kind, bundled: true };
  }
  return null;
}
function applyLanguage() {
  const strings = copy[language];
  document.documentElement.lang = language;
  document.title = language === 'ro' ? 'VATRA — Vitrina companiei' : 'VATRA — Company showcase';
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (['carouselTitle', 'meatTitle'].includes(key)) node.innerHTML = strings[key];
    else if (strings[key] !== undefined) node.textContent = strings[key];
  });
  document.querySelectorAll('.language-button').forEach((button) => {
    const active = button.dataset.language === language;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelector('.language-switch').setAttribute('aria-label', strings.languageAria);
  document.querySelector('.main-nav').setAttribute('aria-label', language === 'ro' ? 'Navigare principală' : 'Main navigation');
  el.stage.setAttribute('aria-label', strings.carouselAria);
  el.previous.setAttribute('aria-label', strings.prev);
  el.next.setAttribute('aria-label', strings.next);
  el.dots.setAttribute('aria-label', strings.dotsAria);
  el.theme.setAttribute('aria-label', theme === 'dark' ? strings.themeLight : strings.themeDark);
  el.theme.setAttribute('title', theme === 'dark' ? strings.themeLight : strings.themeDark);
  renderCarousel();
  renderMeatItems();
}

function applyTheme() {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#171b18' : '#f3f0e8';
  el.theme.setAttribute('aria-label', theme === 'dark' ? t('themeLight') : t('themeDark'));
  el.theme.setAttribute('title', theme === 'dark' ? t('themeLight') : t('themeDark'));
}

function circularOffset(index) {
  const total = models.length;
  let offset = (index - selectedIndex + total) % total;
  if (offset > total / 2) offset -= total;
  return offset;
}
function cardScale(distance) {
  return [1, .73, .53, .37, .27, .22][Math.min(distance, 5)];
}
function cardOpacity(distance) {
  return [1, .74, .43, .19, .07, 0][Math.min(distance, 5)];
}
function cardBlur(distance) {
  return [0, .15, 1.2, 2.6, 4, 5][Math.min(distance, 5)];
}
function renderCardContent(model, active) {
  const asset = getAsset(model);
  let visual = `<div class="cover-art"><span class="cover-mark" aria-hidden="true">V</span><span class="cover-hint">${escapeHTML(t('photoHint'))}</span></div>`;
  if (asset?.kind === 'model' && active) {
    const viewerClass = model.isRotisserie ? ' class="rotisserie-model-viewer"' : '';
    const rotationAttrs = model.isRotisserie ? ' auto-rotate auto-rotate-delay="0" rotation-per-second="13deg" camera-orbit="auto auto 82%"' : '';
    visual += `<model-viewer${viewerClass} src="${escapeHTML(asset.url)}" alt="${escapeHTML(model.name)}"${rotationAttrs} shadow-intensity=".55" exposure=".9" interaction-prompt="none" loading="eager" touch-action="pan-y"></model-viewer>`;
  } else if (asset?.kind === 'photo') {
    visual += `<img class="cover-photo" src="${escapeHTML(asset.url)}" alt="${escapeHTML(model.name)}">`;
  } else if (asset?.kind === 'model') {
    visual += `<span class="cover-three-d">${escapeHTML(t('model3d'))}</span>`;
  }
  const badge = model.isRotisserie ? t('rotisserieTag') : t('regularTag');
  return `${visual}<span class="card-index">${model.id.slice(-2)}</span><span class="card-badge">${escapeHTML(badge)}</span><div class="cover-caption glass"><small>${model.isRotisserie ? escapeHTML(t('rotisserieTag')) : escapeHTML(t('regularTag'))}</small><strong>${escapeHTML(model.name)}</strong></div>`;
}

function renderCarousel() {
  const stageWidth = el.stage.clientWidth || 900;
  const spacing = Math.max(96, Math.min(stageWidth * (stageWidth < 520 ? .385 : .35), 385));
  models.forEach((model, index) => {
    const offset = circularOffset(index);
    const distance = Math.abs(offset);
    const active = index === selectedIndex;
    let card = el.track.querySelector(`.carousel-card[data-index="${index}"]`);
    const isNew = !card;
    if (!card) card = document.createElement('article');
    const asset = getAsset(model);
    const contentSignature = [model.id, model.name, model.isRotisserie, active, asset?.kind || '', asset?.url || '', language].join('|');
    card.className = `carousel-card${active ? ' is-active' : ''}${active && model.isRotisserie && asset?.kind === 'model' ? ' has-rotisserie-model' : ''}`;
    card.dataset.index = String(index);
    card.setAttribute('aria-label', `${model.name}${model.isRotisserie ? ` — ${t('rotisserieTag')}` : ''}`);
    card.style.zIndex = String(20 - distance);
    card.style.opacity = String(cardOpacity(distance));
    card.style.filter = `blur(${cardBlur(distance)}px)`;
    card.style.pointerEvents = distance > 3 ? 'none' : 'auto';
    const tilt = offset === 0 ? 0 : -Math.sign(offset) * Math.min(12, distance * 4);
    card.style.transform = `translate(calc(-50% + ${offset * spacing}px), -50%) rotateY(${tilt}deg) scale(${cardScale(distance)})`;
    if (card.dataset.contentSignature !== contentSignature) {
      card.innerHTML = renderCardContent(model, active);
      card.dataset.contentSignature = contentSignature;
      const viewer = card.querySelector('model-viewer');
      if (viewer) {
        viewer.addEventListener('load', () => {
          const orbit = viewer.getCameraOrbit();
          if (Number.isFinite(orbit.radius)) {
            viewer.cameraOrbit = `${orbit.theta}rad ${orbit.phi}rad ${orbit.radius}m`;
          }
        }, { once: true });
      }
    }
    if (isNew) el.track.append(card);
  });
  // Keep the cooker fixed behind every selected shawarma.
  el.ovenBackground.classList.add('is-visible');
  el.dots.innerHTML = models.map((model, index) => `<button type="button" class="carousel-dot${index === selectedIndex ? ' is-active' : ''}" data-select-model="${index}" aria-label="${escapeHTML(model.name)}" aria-current="${index === selectedIndex ? 'true' : 'false'}"></button>`).join('');
  el.counter.innerHTML = `${String(selectedIndex + 1).padStart(2, '0')} <i>/</i> ${String(models.length).padStart(2, '0')}`;
  document.querySelector('.stage-caption .caption-kicker').textContent = models[selectedIndex].isRotisserie ? t('rotisserieTag') : t('regularTag');
  updateDetailsPanel();
  if (!el.track.dataset.readyScheduled) {
    el.track.dataset.readyScheduled = 'true';
    requestAnimationFrame(() => el.track.classList.add('is-ready'));
  }
}

function updateDetailsPanel() {
  const model = models[selectedIndex];
  el.detailsTitle.textContent = model.name;
  el.detailsType.textContent = model.isRotisserie ? t('rotisserieTag') : t('regularTag');
  el.detailsDescription.textContent = model.description || '';
  el.detailsDescription.hidden = !model.description;
  el.detailsOvenNotes.textContent = model.ovenNotes || '';
  el.detailsOvenNotes.hidden = !model.ovenNotes;
}

function selectModel(index) {
  selectedIndex = (index + models.length) % models.length;
  localStorage.setItem('vatra-selected-shawarma', String(selectedIndex));
  renderCarousel();
}
function renderMeatItems() {
  const cards = meatItems.map((item, index) => {
    const image = item.imageFile ? `<img src="./assets/${encodeURIComponent(item.imageFile)}" alt="${escapeHTML(item.name)}">` : '';
    return `<article class="meat-card"><div class="meat-cover"><span class="meat-index">${String(index + 1).padStart(2, '0')}</span><span class="meat-cover-mark" aria-hidden="true">V</span>${image}</div><div class="meat-card-info"><div><h3>${escapeHTML(item.name || t('productSlots')[index % 3].name)}</h3><p>${escapeHTML(item.description || t('productSlots')[index % 3].description)}</p></div></div></article>`;
  }).join('');
  el.meatTrack.innerHTML = cards;
}

// Language and appearance controls.
document.addEventListener('click', (event) => {
  const languageButton = event.target.closest('.language-button');
  if (languageButton) {
    language = languageButton.dataset.language;
    localStorage.setItem('vatra-language', language);
    applyLanguage();
    return;
  }
  if (event.target.closest('#theme-toggle')) {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('vatra-theme', theme);
    applyTheme();
    return;
  }
  if (event.target.closest('#previous-model')) { selectModel(selectedIndex - 1); return; }
  if (event.target.closest('#next-model')) { selectModel(selectedIndex + 1); return; }
  const dot = event.target.closest('[data-select-model]');
  if (dot) { selectModel(Number(dot.dataset.selectModel)); return; }
  const card = event.target.closest('.carousel-card');
  if (card && Number(card.dataset.index) !== selectedIndex) { selectModel(Number(card.dataset.index)); return; }
  const scroll = event.target.closest('[data-scroll-meat]');
  if (scroll) {
    const direction = Number(scroll.dataset.scrollMeat);
    el.meatViewport.scrollBy({ left: direction * Math.max(250, el.meatViewport.clientWidth * .72), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return;
  }
});

// Swipe/drag the carousel; leave 3D pointer gestures to model-viewer.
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
el.stage.addEventListener('click', (event) => {
  const card = event.target.closest('.carousel-card');
  if (card && Number(card.dataset.index) !== selectedIndex) selectModel(Number(card.dataset.index));
});

// Restore visitor preferences only; catalog content stays in this repository.
applyTheme();
applyLanguage();
window.addEventListener('resize', () => renderCarousel(), { passive: true });
