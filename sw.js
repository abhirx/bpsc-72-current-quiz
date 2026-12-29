const CACHE_NAME = 'bpsc72-quiz-hub-v17';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './data/ch01a_pib_part1.js',
  './data/ch01b_pib_part2.js',
  './data/ch02_04_places_names_festivals.js',
  './data/ch05_08_appointments_women.js',
  './data/ch09_12_leaders_obits_visits.js',
  './data/ch13_15_mous_gi_cyclones.js',
  './data/ch16_volcanoes.js',
  './data/ch17_nfhs6.js',
  './data/ch18_union_budget.js',
  './data/ch19_govt_targets.js',
  './data/ch20_economic_survey.js',
  './data/ch21_22_nat_summits_ftas.js',
  './data/ch23_25_intl_summits_brics.js',
  './data/ch26_awards.js',
  './data/ch27_29_env_ramsar.js',
  './data/ch30_31_sports.js',
  './data/ch32_operations.js',
  './data/ch33_34_defence_ambassadors.js',
  './data/ch35_36_indices_reports.js',
  './data/ch37_days_themes.js',
  './data/ch38_39_cms_ministers.js',
  './data/ch40_41_schemes.js',
  './data/ch42_43_portals_apps.js',
  './data/ch44_45_initiatives_campaigns.js',
  './data/ch46_books_authors.js',
  './data/ch47_48_scitech_space.js',
  './data/ch49a_national_part1.js',
  './data/ch49b_national_part2.js',
  './data/ch50_international_events.js',
  './data/ch51_economic_events.js'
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
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
