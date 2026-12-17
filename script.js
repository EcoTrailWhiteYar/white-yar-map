'use strict';

// Запуск анимации экрана загрузки
(() => {
    const loader = document.getElementById('preloader');
    if (!loader) return;
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            if (!loader.classList.contains('hidden')) {
                loader.classList.add('loader-ready');
            }
        });
    });
})();

// Независимая логика меню и панели
(() => {
    const menuToggle = document.getElementById('menuToggle');
    const menuHamburger = menuToggle?.querySelector('.ham');
    const socialMenu = document.getElementById('socialMenu');
    const topCard = document.querySelector('.top-card');
    const panel = document.getElementById('pointPanel');
    const listButton = document.getElementById('listBtn');
    const closePanelButton = document.getElementById('closePanel');

    window.triggerButtonPress = function (btn) {
        if (!btn) return;
        btn.classList.remove('is-pressed');
        void btn.offsetWidth;
        btn.classList.add('is-pressed');
    };

    listButton?.addEventListener('animationend', () => listButton.classList.remove('is-pressed'));

    window.closeSocialMenu = function () {
        if (!menuToggle || !socialMenu) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Открыть меню социальных сетей');
        menuHamburger?.classList.remove('active');
        socialMenu.classList.remove('open');
        topCard?.classList.remove('menu-open');
    };

    window.setPanelOpen = function (isOpen) {
        if (!panel || !listButton) return;
        panel.classList.toggle('open', isOpen);
        panel.setAttribute('aria-hidden', String(!isOpen));
        listButton.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) {
            if (window.routeMap) window.routeMap.closePopup();
            window.closeSocialMenu();
        } else {
            listButton.blur();
        }
    };

    menuToggle?.addEventListener('click', (event) => {
        event.stopPropagation();
        const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
        menuToggle.setAttribute('aria-expanded', String(willOpen));
        menuToggle.setAttribute('aria-label', willOpen ? 'Закрыть меню социальных сетей' : 'Открыть меню социальных сетей');
        menuHamburger?.classList.toggle('active', willOpen);
        socialMenu?.classList.toggle('open', willOpen);
        topCard?.classList.toggle('menu-open', willOpen);
        if (willOpen) {
            window.setPanelOpen(false);
            if (window.routeMap) window.routeMap.closePopup();
        } else {
            menuToggle.blur();
        }
    });

    listButton?.addEventListener('click', (event) => {
        event.stopPropagation();
        window.triggerButtonPress(listButton);
        window.setPanelOpen(!panel?.classList.contains('open'));
    });

    closePanelButton?.addEventListener('click', () => {
        window.setPanelOpen(false);
    });

    document.addEventListener('pointerdown', (event) => {
        if (!event.target.closest('.top-card')) {
            window.closeSocialMenu();
        }
        if (panel?.classList.contains('open') && !event.target.closest('#pointPanel') && !event.target.closest('#listBtn')) {
            window.setPanelOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            window.setPanelOpen(false);
            window.closeSocialMenu();
            if (!document.getElementById('lightbox')?.classList.contains('open') && window.routeMap) {
                window.routeMap.closePopup();
            }
        }
    });
})();

// Данные маршрута, карта, попап и лайтбокс
const DATA = {
    "points": [
        { "id": 1, "name": "Врата тропы «Белый Яр»", "description": "Навигационная табличка. Начало маршрута.", "lat": 55.41783, "lon": 83.1814, "photos": ["photos/point-1.webp"] },
        { "id": 2, "name": "Входной аншлаг", "description": "Карта тропы + скамья, урна.", "lat": 55.41758, "lon": 83.18081, "photos": ["photos/point-2-1.webp", "photos/point-2-2.webp"] },
        { "id": 3, "name": "Молодой дозор", "description": "Интерактивный стенд.", "lat": 55.41727, "lon": 83.18062, "photos": ["photos/point-3.webp"] },
        { "id": 4, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.41698, "lon": 83.17854, "photos": ["photos/point-4.webp"] },
        { "id": 5, "name": "Полевой микроскоп", "description": "Интерактивный стенд.", "lat": 55.41577, "lon": 83.17651, "photos": ["photos/point-5.webp"] },
        { "id": 6, "name": "Геоботаническая площадка № 2", "description": "Геоботаническая площадка № 2.", "lat": 55.4151815, "lon": 83.1753317, "photos": ["photos/point-6.webp"] },
        { "id": 7, "name": "Зелёная палитра", "description": "Стенд + скамья.", "lat": 55.4150264, "lon": 83.1754385, "photos": ["photos/point-7.webp"] },
        { "id": 8, "name": "Муравьиный град", "description": "Интерактивный стенд + геоботаническая площадка.", "lat": 55.41478, "lon": 83.17591, "photos": ["photos/point-8.webp"] },
        { "id": 9, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.41431, "lon": 83.17403, "photos": ["photos/point-9.webp"] },
        { "id": 10, "name": "Грибная шкатулка", "description": "Интерактивный стенд + скамья.", "lat": 55.41467, "lon": 83.17355, "photos": ["photos/point-10.webp"] },
        { "id": 11, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.4160244, "lon": 83.173187, "photos": ["photos/point-11.webp"] },
        { "id": 12, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.41684, "lon": 83.17302, "photos": ["photos/point-12.webp"] },
        { "id": 13, "name": "Гости из Ледниковья", "description": "Стенд + скамья.", "lat": 55.4173955, "lon": 83.1738084, "photos": ["photos/point-13-1.webp", "photos/point-13-2.webp"] },
        { "id": 14, "name": "Домик травницы", "description": "Туалет, лавки, стол, лесной домик, интерактивный стенд.", "lat": 55.41711, "lon": 83.16973, "photos": ["photos/point-14-1.webp", "photos/point-14-2.webp"] },
        { "id": 15, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.417206, "lon": 83.168032, "photos": ["photos/point-15.webp"] },
        { "id": 16, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.4172083, "lon": 83.1664083, "photos": ["photos/point-16.webp"] },
        { "id": 17, "name": "Скамья + Зоопарк", "description": "Интерактивный стенд.", "lat": 55.417556, "lon": 83.164736, "photos": ["photos/point-17.webp"] },
        { "id": 18, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.417824, "lon": 83.162358, "photos": ["photos/point-18.webp"] },
        { "id": 19, "name": "Путевой указатель", "description": "Путевой указатель.", "lat": 55.4182, "lon": 83.15913, "photos": ["photos/point-19.webp"] },
        { "id": 20, "name": "Лесное содружество", "description": "Стенд, беседка, костровище, урна.", "lat": 55.41836, "lon": 83.15749, "photos": ["photos/point-20-1.webp", "photos/point-20-2.webp", "photos/point-20-3.webp"] },
        {
            "id": 21,
            "name": "Хранитель Белого Яра",
            "description": "Что здесь: скамья отдыха, стенд с гидрологической схемой и изображением старца-Хранителя Белого Яра.\n\nГидрологическая схема: исток Крутишки в бору → устье Крутишки → впадение в Обь. Показывает связь малых вод бора с великой рекой.\n\nЛегенда Хранителя: всем, кто пришёл в лес с добрыми намерениями и слышит Природу, Хранитель даёт сил, здоровья и исполняет желания. Кто мусорит и ломает — тому не покажется.\n\nОбь и Крутишка: Крутишка — лесная река, впадает в Обь; Обь — главная река Сибири, питает пойму и определяет микроклимат прибрежной зоны. Обитатели: цапля серая, чайки, утки, бобры, выдры, щука, окунь.\n\nНаблюдения у реки: серые цапли прилетают из гнезда в бору на реку за рыбой.",
            "lat": 55.418152,
            "lon": 83.156346,
            "photos": [
                "photos/point-21-1.webp",
                "photos/point-21-2.webp",
                "photos/point-21-3.webp",
                "photos/point-21-4.webp",
                "photos/point-21-5.webp",
                "photos/point-21-6.webp",
                "photos/point-21-7.webp"
            ]
        }
    ]
};

const MAX_DOTS = 7;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

function isRichPoint(point) {
    const text = String(point?.description || '').trim();
    if (!text) return false;
    const paragraphs = text.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
    return paragraphs.length >= 2 || text.includes('→') || /Обитатели:/i.test(text);
}

function splitLabelAndBody(paragraph) {
    const match = paragraph.match(/^([^:\n.!?]{2,45}):\s*([\s\S]+)$/);
    if (!match) return { label: '', body: paragraph };
    return { label: match[1].trim(), body: match[2].trim() };
}

function formatDescriptionHtml(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return '';
    const paragraphs = text.split(/\n{2,}/).map(p => p.trim()).filter(Boolean);
    const structured = paragraphs.length >= 2 || text.includes('→') || /Обитатели:/i.test(text);

    if (!structured) {
        return paragraphs.map(paragraph => {
            const lines = paragraph.split(/\n/).map(line => {
                const escaped = escapeHtml(line.trim());
                return escaped.replace(
                    /(^|(?:\.\s+|!\s+|\?\s+))([А-ЯЁA-Z][^:\n.!?]{1,45}:)(?=\s)/g,
                    '$1<strong class="popup-desc-label">$2</strong>'
                );
            });
            return `<p class="popup-desc-p">${lines.join('<br>')}</p>`;
        }).join('');
    }

    return paragraphs.map((paragraph, idx) => {
        const { label, body } = splitLabelAndBody(paragraph);
        const labelLower = label.toLowerCase();

        // Схема с этапами через «→»
        if (body.includes('→')) {
            const dotIdx = body.indexOf('. ');
            const flowPart = dotIdx !== -1 ? body.slice(0, dotIdx).trim() : body.trim();
            const notePart = dotIdx !== -1 ? body.slice(dotIdx + 2).trim() : '';
            const steps = flowPart.split(/\s*→\s*/).filter(Boolean);
            const flowHtml = steps.map((step, i) => `
                ${i > 0 ? '<span class="popup-flow-arrow" aria-hidden="true">→</span>' : ''}
                <span class="popup-flow-step" role="listitem">${escapeHtml(step)}</span>
            `).join('');
            return `
                <div class="popup-block popup-block--flow">
                    ${label ? `<div class="popup-block-label">${escapeHtml(label)}</div>` : ''}
                    <div class="popup-flow" role="list">${flowHtml}</div>
                    ${notePart ? `<p class="popup-flow-note">${escapeHtml(notePart)}</p>` : ''}
                </div>`;
        }

        // Легенда — цитата с зелёной полосой слева
        if (labelLower.includes('легенда')) {
            return `
                <blockquote class="popup-block popup-block--legend">
                    <div class="popup-block-label">${escapeHtml(label)}</div>
                    <p class="popup-block-text">${escapeHtml(body)}</p>
                </blockquote>`;
        }

        // Наблюдения / заметки — компактная выноска с мягким фоном
        if (labelLower.includes('наблюдени') || labelLower.includes('заметк') || labelLower.includes('совет')) {
            return `
                <div class="popup-block popup-block--callout">
                    <div class="popup-block-label">${escapeHtml(label)}</div>
                    <p class="popup-block-text">${escapeHtml(body)}</p>
                </div>`;
        }

        // Блок с перечнем «Обитатели: ...» в виде тегов-пилюль
        const tagsMatch = body.match(/([\s\S]*?)\s*(Обитатели:)\s*([^\n]+)$/i);
        if (tagsMatch) {
            const mainText = tagsMatch[1].trim();
            const tagsLabel = tagsMatch[2].trim();
            const rawTags = tagsMatch[3].replace(/\.+$/, '').trim();
            const tags = rawTags.split(/\s*,\s*/).filter(Boolean);
            const tagsHtml = tags.map(tag => `<span class="popup-tag" role="listitem">${escapeHtml(tag)}</span>`).join('');
            return `
                <div class="popup-block popup-block--nature">
                    ${label ? `<div class="popup-block-label">${escapeHtml(label)}</div>` : ''}
                    ${mainText ? `<p class="popup-block-text">${escapeHtml(mainText)}</p>` : ''}
                    <div class="popup-tags-group">
                        <span class="popup-tags-label">${escapeHtml(tagsLabel)}</span>
                        <div class="popup-tags" role="list">${tagsHtml}</div>
                    </div>
                </div>`;
        }

        // Вводный блок («Что здесь») или обычный структурированный абзац
        const modClass = idx === 0 || labelLower.includes('что здесь') ? 'popup-block--lead' : 'popup-block--section';
        return `
            <div class="popup-block ${modClass}">
                ${label ? `<div class="popup-block-label">${escapeHtml(label)}</div>` : ''}
                <p class="popup-block-text">${escapeHtml(body)}</p>
            </div>`;
    }).join('');
}

function updateDescScrollFade(descEl) {
    if (!descEl) return;
    const hasOverflow = descEl.scrollHeight > descEl.clientHeight + 2;
    const atTop = descEl.scrollTop <= 2;
    const atBottom = descEl.scrollTop + descEl.clientHeight >= descEl.scrollHeight - 2;
    descEl.classList.toggle('has-scroll-top', hasOverflow && !atTop);
    descEl.classList.toggle('has-scroll-bottom', hasOverflow && !atBottom);
}

function getSmoothRoute(points) {
    if (points.length < 3) return points.map(point => [point.lat, point.lon]);
    const coordinates = points.map(point => [point.lat, point.lon]);
    const result = [];
    for (let index = 0; index < coordinates.length - 1; index += 1) {
        const p0 = coordinates[index === 0 ? index : index - 1];
        const p1 = coordinates[index];
        const p2 = coordinates[index + 1];
        const p3 = coordinates[index + 2 < coordinates.length ? index + 2 : index + 1];
        for (let segment = 0; segment < 8; segment += 1) {
            const t = segment / 8;
            const t2 = t * t;
            const t3 = t2 * t;
            const interpolate = axis => 0.5 * (
                2 * p1[axis] + (-p0[axis] + p2[axis]) * t +
                (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * t2 +
                (-p0[axis] + 3 * p1[axis] - 3 * p2[axis] + p3[axis]) * t3
            );
            result.push([interpolate(0), interpolate(1)]);
        }
    }
    result.push(coordinates[coordinates.length - 1]);
    return result;
}

const map = L.map('map', {
    zoomControl: false,
    attributionControl: false,
    preferCanvas: true,
    zoomSnap: 0.5,
    zoomDelta: 0.5,
    wheelDebounceTime: 90,
    wheelPxPerZoomLevel: 90,
    zoomAnimation: true,
    markerZoomAnimation: true,
    fadeAnimation: true,
    inertia: true,
    inertiaDeceleration: 3400,
    inertiaMaxSpeed: 1200,
    bounceAtZoomLimits: false,
    maxZoom: 19,
    maxBoundsViscosity: 0.72
});
window.routeMap = map;

const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19, updateWhenIdle: true, updateWhenZooming: false, keepBuffer: 2
});
const YANDEX_API_KEY = '73774c83-7fc9-439f-bfe8-bf3b94b9feda';
const yandexLayer = L.tileLayer('https://tiles.api-maps.yandex.ru/v1/tiles/?apikey={apikey}&lang=ru_RU&x={x}&y={y}&z={z}&l=map&projection=web_mercator', {
    apikey: YANDEX_API_KEY, maxZoom: 20, updateWhenIdle: true, updateWhenZooming: false, keepBuffer: 2
});
const esriSatLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    maxNativeZoom: 16, maxZoom: 19, updateWhenIdle: true, updateWhenZooming: false, keepBuffer: 2
});

osmLayer.addTo(map);

let osmErrors = 0;
let fallbackUsed = false;
osmLayer.on('tileload', () => { osmErrors = Math.max(0, osmErrors - 1); });
osmLayer.on('tileerror', () => {
    osmErrors += 1;
    if (osmErrors >= 10 && !fallbackUsed) {
        fallbackUsed = true;
        if (map.hasLayer(osmLayer)) map.removeLayer(osmLayer);
        esriSatLayer.addTo(map);
    }
});

let yandexFailed = false;
yandexLayer.on('tileerror', () => {
    if (yandexFailed) return;
    yandexFailed = true;
    if (map.hasLayer(yandexLayer)) {
        map.removeLayer(yandexLayer);
        if (!map.hasLayer(osmLayer) && !map.hasLayer(esriSatLayer)) {
            osmLayer.addTo(map);
        }
    }
});

L.control.zoom({ position: 'topleft' }).addTo(map);
const layerControl = L.control.layers({
    'OpenStreetMap': osmLayer, 'Яндекс (Схема)': yandexLayer, 'Esri (Спутник)': esriSatLayer
}, null, { position: 'topleft', collapsed: true }).addTo(map);

layerControl.getContainer()?.querySelector('.leaflet-control-layers-toggle')?.addEventListener('click', () => {
    window.closeSocialMenu?.();
});

const routePoints = DATA.points.filter(point => point.id !== 6 && point.id !== 8);
const smoothRoute = getSmoothRoute(routePoints);
L.polyline(smoothRoute, { color: 'rgba(255, 255, 255, 0.94)', weight: 13, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
L.polyline(smoothRoute, { color: '#3d7a56', weight: 6, opacity: 1, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
L.polyline(smoothRoute, { color: '#c2dcc8', weight: 1.8, opacity: 0.92, dashArray: '5, 8', lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);

const markers = Object.create(null);
const markerGroup = L.featureGroup().addTo(map);
let activeMarker = null;

const routePopup = L.popup({
    className: 'apple-popup',
    closeButton: false,
    autoPan: false,
    maxWidth: 780,
    minWidth: 250,
    offset: [0, -14],
    autoClose: false,
    closeOnClick: false
});

const arrowLeft = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
const arrowRight = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
const closeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12"/></svg>';
const expandIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"></polyline><polyline points="9 21 3 21 3 15"></polyline><line x1="21" y1="3" x2="14" y2="10"></line><line x1="3" y1="21" x2="10" y2="14"></line></svg>';

function createPopupHtml(point) {
    const photos = Array.isArray(point.photos) ? point.photos : [];
    const photoCount = photos.length;
    const previousId = point.id > 1 ? point.id - 1 : null;
    const nextId = point.id < DATA.points.length ? point.id + 1 : null;
    const counter = String(point.id).padStart(2, '0');

    const slidesHtml = photoCount > 0
        ? photos.map((src, index) => `
            <div class="photo-slide" data-slide-index="${index}">
                <img src="${escapeHtml(src)}" alt="${escapeHtml(point.name)} — фото ${index + 1}" data-photo-point="${point.id}" data-photo-index="${index}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
                <div class="photo-expand-icon" aria-hidden="true">${expandIcon}</div>
            </div>
        `).join('')
        : `<div class="photo-slide is-broken"></div>`;

    const counterHtml = photoCount > 1
        ? `<div class="photo-counter" data-photo-counter>1 / ${photoCount}</div>`
        : '';

    const indicatorHtml = photoCount > 1 && photoCount <= MAX_DOTS
        ? `<div class="photo-dots">${photos.map((_, i) => `<div class="photo-dot${i === 0 ? ' active' : ''}"></div>`).join('')}</div>`
        : photoCount > MAX_DOTS
            ? `<div class="photo-progress" aria-hidden="true"><div class="photo-progress-fill" data-photo-progress style="width: ${(100 / photoCount).toFixed(2)}%;"></div></div>`
            : '';

    const arrowsHtml = photoCount > 1 ? `
        <button class="slider-arrow prev" type="button" aria-label="Предыдущее фото">‹</button>
        <button class="slider-arrow next" type="button" aria-label="Следующее фото">›</button>
    ` : '';

    return `
        <article class="popup-card${isRichPoint(point) ? ' popup-card--rich' : ''}" aria-label="Точка ${point.id}: ${escapeHtml(point.name)}">
            <button class="popup-close-btn" type="button" data-close-popup aria-label="Закрыть карточку">${closeIcon}</button>

            <div class="popup-media">
                <div class="photo-slider" data-slider-id="${point.id}">
                    ${slidesHtml}
                </div>
                ${counterHtml}
                ${indicatorHtml}
                ${arrowsHtml}
            </div>

            <div class="popup-body">
                <div class="popup-header">
                    <div class="popup-kicker">Точка ${point.id} из ${DATA.points.length}</div>
                    <h2 class="popup-title">${escapeHtml(point.name)}</h2>
                </div>
                <div class="popup-desc">${formatDescriptionHtml(point.description)}</div>
                <div class="popup-coords">${point.lat.toFixed(7)}, ${point.lon.toFixed(7)}</div>
            </div>

            <div class="popup-nav" aria-label="Навигация по точкам">
                <button class="popup-nav-btn" type="button" data-point-nav="${previousId || ''}" ${previousId ? '' : 'disabled'}>${arrowLeft}<span>Назад</span></button>
                <span class="popup-nav-status">${counter} / ${DATA.points.length}</span>
                <button class="popup-nav-btn" type="button" data-point-nav="${nextId || ''}" ${nextId ? '' : 'disabled'}><span>Далее</span>${arrowRight}</button>
            </div>
        </article>`;
}

let lightboxPhotos = [];
let lightboxIndex = 0;
let lightboxRequestId = 0;

const lightbox = document.getElementById('lightbox');
const lightboxWrap = document.getElementById('lightboxSwipeArea');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCaption = document.getElementById('lightboxCaption');

function preloadLightboxNeighbors() {
    [lightboxIndex - 1, lightboxIndex + 1].forEach(idx => {
        if (idx >= 0 && idx < lightboxPhotos.length) {
            const img = new Image();
            img.src = lightboxPhotos[idx];
        }
    });
}

window.openLightbox = function (pointId, index) {
    const point = DATA.points.find(p => p.id === pointId);
    if (!point || !Array.isArray(point.photos) || point.photos.length === 0) return;
    lightboxPhotos = point.photos;
    lightboxIndex = Math.max(0, Math.min(lightboxPhotos.length - 1, index));
    lightboxCaption.textContent = point.name;
    lightboxImg.alt = `${point.name} — фото ${lightboxIndex + 1}`;
    updateLightbox();
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
};

function closeLightbox() {
    lightboxRequestId += 1;
    lightbox.classList.remove('open');
    lightboxWrap.classList.remove('is-broken');
    lightboxImg.removeAttribute('src');
    document.body.style.overflow = '';
}

function updateLightbox() {
    const requestId = ++lightboxRequestId;
    const targetSrc = lightboxPhotos[lightboxIndex];
    lightboxWrap.classList.remove('is-broken');
    lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
    lightboxPrev.disabled = lightboxIndex === 0;
    lightboxNext.disabled = lightboxIndex === lightboxPhotos.length - 1;

    lightboxImg.style.opacity = '0';
    setTimeout(() => {
        if (requestId !== lightboxRequestId) return;
        lightboxImg.onload = () => {
            if (requestId !== lightboxRequestId) return;
            lightboxWrap.classList.remove('is-broken');
            lightboxImg.style.opacity = '1';
        };
        lightboxImg.onerror = () => {
            if (requestId !== lightboxRequestId) return;
            lightboxWrap.classList.add('is-broken');
            lightboxImg.style.opacity = '0';
        };
        lightboxImg.src = targetSrc;
        if (lightboxImg.complete && lightboxImg.naturalWidth > 0) {
            lightboxWrap.classList.remove('is-broken');
            lightboxImg.style.opacity = '1';
        }
    }, 90);

    preloadLightboxNeighbors();
}

lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    if (lightboxIndex > 0) {
        lightboxIndex--;
        updateLightbox();
    }
});

lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    if (lightboxIndex < lightboxPhotos.length - 1) {
        lightboxIndex++;
        updateLightbox();
    }
});

document.getElementById('lightboxClose').addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxWrap) {
        closeLightbox();
    }
});

let touchStartX = 0;
let touchEndX = 0;

lightboxWrap.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightboxWrap.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    const threshold = 50;
    if (touchEndX < touchStartX - threshold && lightboxIndex < lightboxPhotos.length - 1) {
        lightboxIndex++;
        updateLightbox();
    }
    if (touchEndX > touchStartX + threshold && lightboxIndex > 0) {
        lightboxIndex--;
        updateLightbox();
    }
}

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        lightboxIndex--;
        updateLightbox();
    } else if (e.key === 'ArrowRight' && lightboxIndex < lightboxPhotos.length - 1) {
        lightboxIndex++;
        updateLightbox();
    } else if (e.key === 'Escape') {
        closeLightbox();
    }
});

DATA.points.forEach(point => {
    const markerClass = point.id === 1 ? 'entry' : (point.id === 21 ? 'finish' : '');
    const marker = L.marker([point.lat, point.lon], {
        icon: L.divIcon({
            className: 'route-marker-icon',
            html: `<div class="number-pin ${markerClass}" data-point-id="${point.id}">${point.id}</div>`,
            iconSize: [34, 34], iconAnchor: [17, 17]
        }),
        title: `${point.id}. ${point.name}`, alt: `Точка ${point.id}: ${point.name}`,
        keyboard: true, riseOnHover: true, riseOffset: 250, autoPanOnFocus: false, bubblingMouseEvents: false
    });
    marker.on('click', () => focusPoint(point.id));
    markers[point.id] = marker;
    markerGroup.addLayer(marker);
});

function setActiveMarker(marker) {
    if (activeMarker && activeMarker !== marker) {
        activeMarker.getElement()?.querySelector('.number-pin')?.classList.remove('is-active');
        activeMarker.setZIndexOffset(0);
    }
    activeMarker = marker || null;
    if (activeMarker) {
        activeMarker.getElement()?.querySelector('.number-pin')?.classList.add('is-active');
        activeMarker.setZIndexOffset(1000);
    }
    document.querySelectorAll('.point-row.is-current').forEach(row => row.classList.remove('is-current'));
    if (activeMarker) {
        const currentRow = document.querySelector(`[data-point-row="${activeMarker.options.title.split('.')[0]}"]`);
        currentRow?.classList.add('is-current');
    }
}

function getPopupMetrics() {
    const popupElement = routePopup.getElement();
    if (!popupElement) return null;
    const contentWrapper = popupElement.querySelector('.leaflet-popup-content-wrapper');
    const style = window.getComputedStyle(popupElement);
    const marginBottom = parseFloat(style.marginBottom) || 0;
    const offsetY = Array.isArray(routePopup.options.offset)
        ? routePopup.options.offset[1]
        : (routePopup.options.offset?.y || 0);
    // offsetHeight и offsetWidth не искажаются transform: scale(...) из анимации popCardIn
    const width = contentWrapper?.offsetWidth || popupElement.offsetWidth || 352;
    const height = popupElement.offsetHeight || (contentWrapper?.offsetHeight ? contentWrapper.offsetHeight + 20 : 360);
    return {
        width,
        reachAboveMarker: height + marginBottom + Math.max(0, -offsetY)
    };
}

function getPopupCenter(point, zoom) {
    const mapSize = map.getSize();
    const metrics = getPopupMetrics();
    const popupWidth = metrics?.width || Math.min(mapSize.x - 32, 352);
    const reachAboveMarker = metrics?.reachAboveMarker || Math.min(mapSize.y * 0.56, 420);

    const topCardRect = document.querySelector('.top-card')?.getBoundingClientRect();
    const popupLeft = (mapSize.x - popupWidth) / 2;
    const popupRight = (mapSize.x + popupWidth) / 2;
    const overlapsTopCard = Boolean(
        topCardRect &&
        topCardRect.width > 0 &&
        popupRight > topCardRect.left - 8 &&
        popupLeft < topCardRect.right + 8
    );

    const topSafe = overlapsTopCard
        ? Math.max(14, Math.round(topCardRect.bottom + 12))
        : Math.max(16, Math.min(48, Math.round(mapSize.y * 0.06)));
    const bottomPad = mapSize.y <= 430 ? 20 : 28;
    const desiredMarkerY = Math.max(topSafe + reachAboveMarker + 6, mapSize.y * 0.72);
    const markerY = Math.min(mapSize.y - bottomPad, desiredMarkerY);
    const pointPixel = map.project([point.lat, point.lon], zoom);
    const centerPixel = pointPixel.subtract(L.point(0, markerY - mapSize.y / 2));
    return map.unproject(centerPixel, zoom);
}

function focusPoint(pointId, settings = {}) {
    const point = DATA.points.find(item => item.id === Number(pointId));
    const marker = markers[pointId];
    if (!point || !marker) return;

    map.stop();
    setActiveMarker(marker);
    const isRich = isRichPoint(point);
    const isPopupOpen = map.hasLayer(routePopup);
    routePopup.setLatLng([point.lat, point.lon]);
    routePopup.setContent(createPopupHtml(point));
    if (!isPopupOpen) {
        routePopup.openOn(map);
    }
    const popupElement = routePopup.getElement();
    if (popupElement) {
        popupElement.classList.toggle('popup-is-rich', isRich);
        routePopup.update();
        // Принудительный reflow до измерения offsetHeight/offsetWidth
        void popupElement.offsetHeight;
    }
    bindPopupControls();

    const currentZoom = map.getZoom();
    const targetZoom = Math.max(17, Math.min(18.5, currentZoom));
    const center = getPopupCenter(point, targetZoom);
    const duration = settings.fromNavigation ? 0.3 : 0.5;
    map.setView(center, targetZoom, {
        animate: true,
        duration,
        easeLinearity: 0.3
    });
}

function bindPopupControls() {
    const popupElement = routePopup.getElement();
    if (!popupElement) return;

    if (!popupElement.dataset.propagationBound) {
        L.DomEvent.disableClickPropagation(popupElement);
        L.DomEvent.disableScrollPropagation(popupElement);
        popupElement.dataset.propagationBound = 'true';
    }

    const closeButton = popupElement.querySelector('[data-close-popup]');
    if (closeButton && !closeButton.dataset.bound) {
        closeButton.dataset.bound = 'true';
        closeButton.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            map.closePopup();
        });
    }

    popupElement.querySelectorAll('[data-point-nav]').forEach(button => {
        if (button.dataset.bound || button.disabled) return;
        button.dataset.bound = 'true';
        button.addEventListener('click', event => {
            event.preventDefault();
            event.stopPropagation();
            const nextPointId = Number(button.dataset.pointNav);
            if (nextPointId) focusPoint(nextPointId, { fromNavigation: true });
        });
    });

    const descEl = popupElement.querySelector('.popup-desc');
    if (descEl && !descEl.dataset.bound) {
        descEl.dataset.bound = 'true';
        L.DomEvent.disableScrollPropagation(descEl);
        descEl.addEventListener('scroll', () => updateDescScrollFade(descEl), { passive: true });
        requestAnimationFrame(() => updateDescScrollFade(descEl));
    }

    const slider = popupElement.querySelector('.photo-slider');
    if (slider && !slider.dataset.bound) {
        slider.dataset.bound = 'true';
        L.DomEvent.disableScrollPropagation(slider);

        const totalSlides = slider.querySelectorAll('.photo-slide').length;
        const dots = popupElement.querySelectorAll('.photo-dot');
        const counterEl = popupElement.querySelector('[data-photo-counter]');
        const progressEl = popupElement.querySelector('[data-photo-progress]');
        const prevArrow = popupElement.querySelector('.slider-arrow.prev');
        const nextArrow = popupElement.querySelector('.slider-arrow.next');
        let currentSlide = 0;

        slider.querySelectorAll('.photo-slide img').forEach(img => {
            const markBroken = () => img.closest('.photo-slide')?.classList.add('is-broken');
            img.addEventListener('error', markBroken, { once: true });
            if (img.complete && img.naturalWidth === 0) markBroken();
        });

        slider.addEventListener('click', event => {
            const img = event.target.closest('img[data-photo-point]');
            if (!img || img.closest('.photo-slide')?.classList.contains('is-broken')) return;
            event.stopPropagation();
            window.openLightbox(Number(img.dataset.photoPoint), Number(img.dataset.photoIndex));
        });

        const syncSliderUI = (index) => {
            const safeIndex = Math.max(0, Math.min(totalSlides - 1, index));
            dots.forEach((dot, i) => dot.classList.toggle('active', i === safeIndex));
            if (counterEl) counterEl.textContent = `${safeIndex + 1} / ${totalSlides}`;
            if (progressEl) progressEl.style.width = `${((safeIndex + 1) / totalSlides) * 100}%`;
            if (prevArrow) prevArrow.disabled = safeIndex === 0;
            if (nextArrow) nextArrow.disabled = safeIndex === totalSlides - 1;
        };

        syncSliderUI(0);

        slider.addEventListener('scroll', () => {
            const width = slider.clientWidth;
            if (!width) return;
            const activeIndex = Math.max(0, Math.min(totalSlides - 1, Math.round(slider.scrollLeft / width)));
            currentSlide = activeIndex;
            syncSliderUI(activeIndex);
        }, { passive: true });

        const goToSlide = (delta) => {
            const width = slider.clientWidth;
            if (!width) return;
            const targetIndex = Math.max(0, Math.min(totalSlides - 1, currentSlide + delta));
            currentSlide = targetIndex;
            syncSliderUI(targetIndex);
            slider.scrollTo({ left: targetIndex * width, behavior: 'smooth' });
        };

        prevArrow?.addEventListener('click', (e) => {
            e.stopPropagation();
            goToSlide(-1);
        });
        nextArrow?.addEventListener('click', (e) => {
            e.stopPropagation();
            goToSlide(1);
        });
    }
}

routePopup.on('remove', () => {
    routePopup.getElement()?.classList.remove('popup-is-rich');
    setActiveMarker(null);
});

const mapBounds = markerGroup.getBounds();
// Широкий запас вокруг тропы (особенно на севере), чтобы карточки точек 20–21
// не упирались в границу карты и не обрезались сверху на любом зуме и экране
const panBounds = L.latLngBounds(
    [mapBounds.getSouth() - 0.024, mapBounds.getWest() - 0.042],
    [mapBounds.getNorth() + 0.032, mapBounds.getEast() + 0.042]
);
map.setMaxBounds(panBounds);
map.setMinZoom(13);

function getFitPadding() {
    if (window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches) {
        return { paddingTopLeft: [48, 82], paddingBottomRight: [20, 112] };
    }
    if (window.matchMedia('(max-width: 900px) and (orientation: landscape) and (max-height: 600px)').matches) {
        return { paddingTopLeft: [42, 54], paddingBottomRight: [32, 54] };
    }
    return { paddingTopLeft: [58, 96], paddingBottomRight: [210, 112] };
}

function fitEntireRoute(animate = true) {
    map.stop();
    map.closePopup();
    setActiveMarker(null);
    const padding = getFitPadding();
    map.fitBounds(mapBounds, { ...padding, maxZoom: 15.5, animate, duration: 0.6, easeLinearity: 0.3 });
}

const preloader = document.getElementById('preloader');
const mapElement = document.getElementById('map');
const progressFill = document.getElementById('loaderProgressFill');
let preloaderHidden = false;

const startTime = Date.now();
const MIN_LOAD_TIME = 5200;
const MAX_LOAD_WAIT = 9000;

let progress = 8;
progressFill.style.width = progress + '%';
const progressInterval = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const targetProgress = Math.min(92, 8 + (elapsed / MIN_LOAD_TIME) * 82);
    progress = Math.max(progress, targetProgress);
    progressFill.style.width = progress + '%';
}, 100);

function hidePreloader() {
    if (preloaderHidden) return;
    preloaderHidden = true;

    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, MIN_LOAD_TIME - elapsedTime);

    setTimeout(() => {
        clearInterval(progressInterval);
        progressFill.style.width = '100%';
        preloader.classList.add('hidden');
        mapElement.classList.add('loaded');

        requestAnimationFrame(() => {
            map.invalidateSize({ pan: false, animate: false });
            fitEntireRoute(false);
        });
    }, remainingTime);
}

osmLayer.on('load', hidePreloader);
setTimeout(hidePreloader, MAX_LOAD_WAIT);

let resizeFrame = 0;
let resizeTimer = 0;
function scheduleMapResize() {
    cancelAnimationFrame(resizeFrame);
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
        resizeFrame = requestAnimationFrame(() => {
            map.invalidateSize({ pan: false, debounceMoveend: true, animate: false });
            if (map.hasLayer(routePopup) && activeMarker) {
                updateDescScrollFade(routePopup.getElement()?.querySelector('.popup-desc'));
                const pointId = Number(activeMarker.options.title.split('.')[0]);
                const point = DATA.points.find(item => item.id === pointId);
                if (point) {
                    const center = getPopupCenter(point, map.getZoom());
                    map.panTo(center, { animate: false });
                }
            }
        });
    }, 90);
}
window.addEventListener('resize', scheduleMapResize, { passive: true });
window.addEventListener('orientationchange', scheduleMapResize, { passive: true });
window.visualViewport?.addEventListener('resize', scheduleMapResize, { passive: true });
if ('ResizeObserver' in window) {
    const mapResizeObserver = new ResizeObserver(scheduleMapResize);
    mapResizeObserver.observe(document.getElementById('map'));
}

const fitBtn = document.getElementById('fitBtn');
fitBtn.addEventListener('animationend', () => fitBtn.classList.remove('is-pressed'));
fitBtn.addEventListener('click', () => {
    fitBtn.blur();
    window.triggerButtonPress(fitBtn);
    fitEntireRoute(true);
});

const pointList = document.getElementById('pointList');
DATA.points.forEach(point => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'point-row';
    row.dataset.pointRow = String(point.id);
    const numberClass = point.id === 1 ? 'first' : (point.id === 21 ? 'last' : '');
    row.innerHTML = `<span class="row-num ${numberClass}">${point.id}</span><span class="row-text">${escapeHtml(point.name)}</span>`;
    row.addEventListener('click', () => {
        window.setPanelOpen(false);
        focusPoint(point.id);
    });
    pointList.appendChild(row);
});

fitEntireRoute(false);
