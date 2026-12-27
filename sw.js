const CACHE_NAME = 'curso-ia-v24';
const ASSETS = [
  './',
  './index.html',
  './muro.html',
  './recursos.html',
  './examen.html',
  './presentacion-ridge-ia-digital-commercial.html',
  './assets/scrolltide/ridge-poster.jpg',
  './assets/scrolltide/zephyr-poster.jpg',
  './assets/scrolltide/selene-poster.jpg',
  './assets/scrolltide/synapse-poster.jpg',
  './assets/scrolltide/helix-poster.jpg',
  './assets/scrolltide/nebula-poster.jpg',
  './assets/scrolltide/dune-poster.jpg',
  './assets/scrolltide/rednova-poster.jpg',
  './assets/scrolltide/frost-poster.jpg',
  './assets/scrolltide/aurora-poster.jpg',
  './assets/scrolltide/glacier-poster.jpg',
  './assets/scrolltide/ridge.mp4',
  './assets/scrolltide/zephyr.mp4',
  './assets/scrolltide/synapse.mp4',
  './assets/scrolltide/helix.mp4',
  './assets/scrolltide/nebula.mp4',
  './assets/scrolltide/selene.mp4',
  './assets/scrolltide/dune.mp4',
  './assets/scrolltide/rednova.mp4',
  './assets/scrolltide/frost.mp4',
  './cuadernos/01-pep-martorell.html',
  './cuadernos/02-javier-ideami.html',
  './cuadernos/03-compendio-tecnico.html',
  './cuadernos/04-el-universo-del-transformer.html',
  './cuadernos/05-paradigmas-y-computacion.html',
  './cuadernos/06-m365-copilot-banca-comercial.html',
  './cuadernos/07-migracion-chatgpt-copilot-m365.html',
  './cuadernos/08-agente-copilot-confluence-po-tier1.html',
  './cuadernos/09-agentes-m365-copilot-ui-pptx-xlsx.html',
  './cuadernos/10-agentes-vscode-ux-dashboards.html',
  './cuadernos/11-ingenieria-visual-databricks-m365-vscode.html',
  './cuadernos/12-spec-driven-analytics-databricks.html',
  './cuadernos/13-autoresearch-ratchet-pyspark-databricks.html',
  './cuadernos/14-presentaciones-cinematograficas-scrolltide.html',
  './cuadernos/15-arquitectura-chatbot-agentes-a2a-commercial.html',
  './cuadernos/16-consultoria-decks-hire-your-mck-vscode.html',
  './cuadernos/17-sistema-editorial-folio-anti-slop.html',
  './kit-folio-universal/folio-plantilla-maestra.html',
  './kit-folio-universal/GUIA_MULTIAGENTE_VSCODE_Y_LIMITES.md',
  './assets/folio-kit/Kit_Folio_Universal_VSCode_M365.zip',
  './css/styles.css',
  './js/main.js',
  './js/exam-data.js',
  './js/exam-engine.js',
  './js/simulations.js',
  './js/simulations-advanced.js',
  './js/playground.js',
  './js/flashcards.js',
  './js/quiz.js',
  './js/search.js',
  './js/search-data.js',
  './js/search-worker.js',
  './js/highlighter.js',
  './js/ai-tutor.js',
  './js/muro.js',
  './js/tts.js',
  './js/diagrams.js',
  './js/edit-mode.js',
  './js/glossary.js',
  './js/text-zoom.js',
  './js/concept-map.js',
  './js/achievements.js',
  './js/annotations.js',
  './js/model-compare.js',
  './manifest.json'
];

// External CDN assets to cache opportunistically
const CDN_ASSETS = [
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.css',
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/katex.min.js',
  'https://cdn.jsdelivr.net/npm/katex@0.16.10/dist/contrib/auto-render.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        // Cache local assets (required for offline)
        return cache.addAll(ASSETS).then(() => {
          // Opportunistically cache CDN assets (don't fail install if CDN is down)
          return Promise.allSettled(
            CDN_ASSETS.map(url => cache.add(url).catch(() => {}))
          );
        });
      })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Network-First para documentos HTML (evita servir versiones obsoletas)
// Stale-While-Revalidate para assets estáticos (CSS, JS, fuentes)
// Cache-First para CDN assets (KaTeX, Pyodide)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isHTMLPage = event.request.mode === 'navigate' ||
    (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'));
  const isCDN = url.hostname.includes('cdn.jsdelivr.net') || 
    url.hostname.includes('cdn.pyodide.org') ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com');

  if (isHTMLPage) {
    // Network-First para HTML: intenta red primero, fallback a caché
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => {
          return caches.match(event.request);
        })
    );
  } else if (isCDN) {
    // Cache-First para CDN assets (KaTeX, Pyodide, Fonts)
    event.respondWith(
      caches.match(event.request)
        .then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((response) => {
            if (response.ok) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
            }
            return response;
          });
        })
    );
  } else {
    // Stale-While-Revalidate para JS/CSS/assets locales
    event.respondWith(
      caches.match(event.request)
        .then((cached) => {
          const fetchPromise = fetch(event.request)
            .then((response) => {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
              return response;
            })
            .catch(() => cached);
          return cached || fetchPromise;
        })
    );
  }
});
