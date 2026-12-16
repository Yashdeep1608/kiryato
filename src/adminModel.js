export const targets = ['home', 'decor', 'medical', 'food', 'education', 'ai'];
export const platforms = ['instagram', 'facebook', 'whatsapp', 'other'];
export const statuses = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'];
export const siteOrigin = 'https://kriyato-6b350.web.app';
export const isTestLead = (lead) => Boolean(lead.name === 'Kriyato Deployment Test' || lead.utmSource === 'deployment' || lead.message?.includes('[FIREBASE DEPLOYMENT TEST]'));

export function campaignLinks(campaign, id, origin = siteOrigin) {
  const base = new URL('/', origin);
  if (campaign.target !== 'home') base.searchParams.set('demo', campaign.target);
  base.searchParams.set('utm_source', campaign.platform);
  base.searchParams.set('utm_medium', campaign.medium || 'paid_social');
  base.searchParams.set('utm_campaign', campaign.slug);
  base.searchParams.set('utm_content', campaign.creative || 'main');
  base.searchParams.set('campaign_id', id);
  const message = `Hi Kriyato, I saw your ${campaign.title} campaign and would like to discuss a project. Ref: ${id}`;
  return { landing: base.toString(), whatsapp: `https://wa.me/919352028422?text=${encodeURIComponent(message)}` };
}

export function campaignMetrics(campaign, events, leads) {
  const mine = events.filter((event) => event.campaignId === campaign.id);
  const visitors = new Set(mine.filter((event) => event.name === 'page_view').map((event) => event.sessionId)).size;
  const enquiries = leads.filter((lead) => lead.campaignId === campaign.id && !isTestLead(lead));
  const qualified = enquiries.filter((lead) => ['qualified', 'proposal', 'won'].includes(lead.status)).length;
  const spend = Number(campaign.spend) || 0;
  return {
    visitors, demoViews: mine.filter((event) => event.name === 'demo_view').length,
    featureViews: mine.filter((event) => event.name === 'feature_view').length,
    contactClicks: mine.filter((event) => event.name === 'contact_click').length,
    enquiries: enquiries.length, qualified, spend,
    costPerEnquiry: enquiries.length && spend ? spend / enquiries.length : null,
    topFeatures: Object.entries(mine.filter((event) => event.name === 'feature_view').reduce((acc, event) => ({ ...acc, [event.feature]: (acc[event.feature] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]).slice(0, 3),
  };
}

export function slugify(value) { return String(value || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); }
