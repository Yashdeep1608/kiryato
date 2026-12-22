import { analyticsConfigured, firebaseConfig } from './firebaseConfig.js';
import { demoIds } from './leadService.js';
import { demoFromLocation } from './demoRoutes.js';

const CONSENT_KEY = 'kriyato.analytics-consent.v1';
const INTEREST_KEY = 'kriyato.demo-interests.v1';
const ATTRIBUTION_KEY = 'kriyato.attribution.v1';
const allowedEvents = new Set(['page_view', 'demo_view', 'feature_view', 'demo_action', 'contact_click', 'lead_submit', 'lead_error', 'engagement_time', 'demo_cart_add', 'demo_cart_abandon', 'demo_order', 'intent_signal']);
const allowedParams = new Set(['demo', 'feature', 'action', 'channel', 'service', 'seconds', 'item_id', 'quantity', 'value', 'page_location']);
const buttonActions = new Map([
  ['Owner desk', 'open_owner_desk'], ['Student portal', 'open_student_portal'], ['Teacher desk', 'open_teacher_desk'],
  ['Place sample order', 'place_sample_order'], ['Record purchase', 'record_sample_purchase'],
  ['Prepare sample batch', 'prepare_sample_batch'], ['Record sample sale', 'record_sample_sale'],
  ['Save marks', 'save_sample_marks'], ['Add playlist', 'add_playlist'], ['Add material', 'add_material'],
  ['Run sample agent', 'start_ai_workflow'], ['Replay this example', 'replay_ai_workflow'],
]);
let started = false;

export function currentDemo() {
  const id = demoFromLocation();
  return demoIds.includes(id) ? id : 'home';
}

export function analyticsChoice() {
  try { return window.localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

export function setAnalyticsChoice(choice) {
  if (!['accepted', 'declined'].includes(choice)) return;
  try { window.localStorage.setItem(CONSENT_KEY, choice); } catch { /* Browser storage may be disabled. */ }
  if (analyticsConfigured) window[`ga-disable-${firebaseConfig.measurementId}`] = choice !== 'accepted';
  if (choice === 'accepted') startAnalytics();
}

export function analyticsReady() {
  return analyticsConfigured && analyticsChoice() === 'accepted';
}

export function startAnalytics() {
  if (!analyticsReady() || started) return false;
  started = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  window.gtag('js', new Date());
  window.gtag('config', firebaseConfig.measurementId, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(firebaseConfig.measurementId)}`;
  document.head.appendChild(script);
  return true;
}

export function trackEvent(name, params = {}) {
  if (!analyticsReady() || !allowedEvents.has(name)) return false;
  startAnalytics();
  const safe = Object.fromEntries(Object.entries(params).filter(([key, value]) => allowedParams.has(key) && ['string', 'number', 'boolean'].includes(typeof value)).map(([key, value]) => [key, typeof value === 'string' ? value.slice(0, 100) : value]));
  window.gtag('event', name, safe);
  if (['page_view', 'demo_view', 'feature_view', 'demo_action', 'contact_click', 'lead_submit', 'engagement_time'].includes(name)) {
    import('./campaignTracker.js').then(({ recordSiteEvent }) => recordSiteEvent(name, safe, attribution())).catch(() => {});
  }
  return true;
}

export function getInterests() {
  try { return JSON.parse(window.sessionStorage.getItem(INTEREST_KEY) || '[]').filter((id) => demoIds.includes(id) && id !== 'home').slice(0, 5); } catch { return []; }
}

export function rememberDemo(id) {
  if (!analyticsReady() || !demoIds.includes(id) || id === 'home') return;
  const next = [...new Set([...getInterests(), id])].slice(0, 5);
  try { window.sessionStorage.setItem(INTEREST_KEY, JSON.stringify(next)); } catch { /* Optional interest history. */ }
  if (next.length >= 2) trackEvent('intent_signal', { demo: id, action: 'viewed_multiple_demos' });
}

export function attribution() {
  const params = new URLSearchParams(window.location.search);
  const clean = (value) => String(value || '').slice(0, 80).replace(/[^a-zA-Z0-9 _.-]/g, '');
  const current = { utmSource: clean(params.get('utm_source')), utmMedium: clean(params.get('utm_medium')), utmCampaign: clean(params.get('utm_campaign')), utmContent: clean(params.get('utm_content')), campaignId: clean(params.get('campaign_id')) };
  if (Object.values(current).some(Boolean)) {
    try { window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current)); } catch { /* Optional attribution. */ }
    return current;
  }
  try { return JSON.parse(window.sessionStorage.getItem(ATTRIBUTION_KEY)) || current; } catch { return current; }
}

export function startPageTracking() {
  attribution();
  if (!analyticsReady()) return () => {};
  const demo = currentDemo();
  const safeUrl = `${window.location.origin}${window.location.pathname}${demo === 'home' ? '' : `?demo=${demo}`}`;
  trackEvent('page_view', { demo, page_location: safeUrl });
  if (demo !== 'home') { trackEvent('demo_view', { demo }); rememberDemo(demo); }

  const seen = new Set();
  const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const feature = (entry.target.dataset.trackFeature || entry.target.id || entry.target.classList[0] || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
      if (!feature || seen.has(feature)) continue;
      seen.add(feature);
      trackEvent('feature_view', { demo, feature });
    }
  }, { threshold: 0, rootMargin: '0px 0px -35% 0px' }) : null;
  const observeFeatures = (root) => {
    if (root.matches?.('section, [data-track-feature]')) observer?.observe(root);
    root.querySelectorAll?.('section, [data-track-feature]').forEach((node) => observer?.observe(node));
  };
  observeFeatures(document);
  const mutations = observer && typeof MutationObserver !== 'undefined' ? new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) observeFeatures(node);
      }
    }
  }) : null;
  if (mutations) mutations.observe(document.getElementById('root'), { childList: true, subtree: true });

  const onClick = (event) => {
    const target = event.target.closest('[data-track-action], button, a[href]');
    if (!target) return;
    const label = (target.getAttribute('aria-label') || target.textContent || '').trim().replace(/\s+/g, ' ');
    const action = target.dataset.trackAction || buttonActions.get(label)
      || (label.startsWith('Play automation for ') ? `play_${label.slice(20).toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 65)}` : '');
    if (action) trackEvent('demo_action', { demo, action });
    const href = target.getAttribute('href') || '';
    let channel = '';
    if (href.startsWith('mailto:') || href.startsWith('https://mail.google.com/mail/')) channel = 'email';
    else if (href.includes('wa.me/')) channel = 'whatsapp';
    else if (href.includes('instagram.com/')) channel = 'instagram';
    if (channel) trackEvent('contact_click', { demo, channel });
  };
  document.addEventListener('click', onClick);

  let activeSince = document.visibilityState === 'visible' ? Date.now() : null;
  const flush = () => {
    if (activeSince === null) return;
    const seconds = Math.round((Date.now() - activeSince) / 1000);
    activeSince = document.visibilityState === 'visible' ? Date.now() : null;
    if (seconds >= 5) trackEvent('engagement_time', { demo, seconds });
  };
  const onVisibility = () => { if (document.visibilityState === 'hidden') flush(); else activeSince = Date.now(); };
  const onPageHide = () => flush();
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onPageHide);
  const interval = window.setInterval(flush, 30000);
  return () => { observer?.disconnect(); mutations?.disconnect(); document.removeEventListener('click', onClick); document.removeEventListener('visibilitychange', onVisibility); window.removeEventListener('pagehide', onPageHide); window.clearInterval(interval); flush(); };
}
