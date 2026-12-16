import test from 'node:test';
import assert from 'node:assert/strict';
import { campaignLinks, campaignMetrics, isTestLead, slugify } from './adminModel.js';

test('campaign links bind source, creative and demo without losing campaign identity', () => {
  const campaign = { title: 'Education Launch', slug: 'education-launch', platform: 'instagram', medium: 'paid_social', creative: 'reel-01', target: 'education' };
  const links = campaignLinks(campaign, 'abc123');
  const url = new URL(links.landing);
  assert.equal(url.origin, 'https://kriyato-6b350.web.app');
  assert.equal(url.searchParams.get('demo'), 'education');
  assert.equal(url.searchParams.get('utm_source'), 'instagram');
  assert.equal(url.searchParams.get('utm_content'), 'reel-01');
  assert.equal(url.searchParams.get('campaign_id'), 'abc123');
  assert.match(decodeURIComponent(links.whatsapp), /Ref: abc123/);
  assert.equal(slugify('Rajasthan Coaching / Reel 01'), 'rajasthan-coaching-reel-01');
});

test('campaign metrics distinguish sessions, clicks, leads and test enquiries', () => {
  const campaign = { id: 'abc123', spend: 600 };
  const events = [
    { campaignId: 'abc123', name: 'page_view', sessionId: 'one' },
    { campaignId: 'abc123', name: 'page_view', sessionId: 'one' },
    { campaignId: 'abc123', name: 'page_view', sessionId: 'two' },
    { campaignId: 'abc123', name: 'contact_click' },
    { campaignId: 'other', name: 'page_view', sessionId: 'three' },
  ];
  const leads = [
    { campaignId: 'abc123', status: 'qualified', message: 'Real enquiry' },
    { campaignId: 'abc123', message: '[FIREBASE DEPLOYMENT TEST] sample' },
  ];
  assert.deepEqual({ ...campaignMetrics(campaign, events, leads), topFeatures: [] }, {
    visitors: 2, demoViews: 0, featureViews: 0, contactClicks: 1, enquiries: 1,
    qualified: 1, spend: 600, costPerEnquiry: 600, topFeatures: [],
  });
});

test('deployment smoke leads stay out of the sales pipeline', () => {
  assert.equal(isTestLead({ name: 'Kriyato Deployment Test', utmSource: 'deployment' }), true);
  assert.equal(isTestLead({ name: 'Real Prospect', utmSource: 'instagram' }), false);
});
