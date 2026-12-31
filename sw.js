const CACHE_NAME = 'bpsc72-quiz-hub-v33';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/ch01a_pib_part1.js?v=31',
  './data/ch01b_pib_part2.js?v=31',
  './data/ch02_04_places_names_festivals.js?v=31',
  './data/ch05_08_appointments_women.js?v=31',
  './data/ch09_12_leaders_obits_visits.js?v=31',
  './data/ch13_15_mous_gi_cyclones.js?v=31',
  './data/ch16_volcanoes.js?v=31',
  './data/ch17_nfhs6.js?v=31',
  './data/ch18_union_budget.js?v=31',
  './data/ch19_govt_targets.js?v=31',
  './data/ch20_economic_survey.js?v=31',
  './data/ch21_22_nat_summits_ftas.js?v=31',
  './data/ch23_25_intl_summits_brics.js?v=31',
  './data/ch26_awards.js?v=31',
  './data/ch27_29_env_ramsar.js?v=31',
  './data/ch30_31_sports.js?v=31',
  './data/ch32_operations.js?v=31',
  './data/ch33_34_defence_ambassadors.js?v=31',
  './data/ch35_36_indices_reports.js?v=31',
  './data/ch37_days_themes.js?v=31',
  './data/ch38_39_cms_ministers.js?v=31',
  './data/ch40_41_schemes.js?v=31',
  './data/ch42_43_portals_apps.js?v=31',
  './data/ch44_45_initiatives_campaigns.js?v=31',
  './data/ch46_books_authors.js?v=31',
  './data/ch47_48_scitech_space.js?v=31',
  './data/ch49a_national_part1.js?v=31',
  './data/ch49b_national_part2.js?v=31',
  './data/ch50_international_events.js?v=31',
  './data/ch51_economic_events.js?v=31'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
