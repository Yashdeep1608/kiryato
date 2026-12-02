import test from 'node:test';
import assert from 'node:assert/strict';
import { validateLead } from './leadService.js';

const base = { name: 'Sample Owner', contactMethod: 'whatsapp', phone: '919876543210', service: 'Website', message: 'I need a website for my new local business.', agreed: true, sourceDemo: 'food' };

test('lead validation keeps only the selected contact channel and safe source', () => {
  const lead = validateLead({ ...base, email: 'ignore@example.com', utmSource: 'instagram<script>' });
  assert.equal(lead.phone, '919876543210');
  assert.equal(lead.email, '');
  assert.equal(lead.sourceDemo, 'food');
  assert.equal(lead.utmSource, 'instagramscript');
});

test('lead submission requires reply details and explicit agreement', () => {
  assert.throws(() => validateLead({ ...base, agreed: false }), /agree/);
  assert.throws(() => validateLead({ ...base, phone: '123' }), /WhatsApp number/);
  assert.throws(() => validateLead({ ...base, website: 'spam' }), /Unable/);
  assert.throws(() => validateLead({ ...base, message: 'Hi' }), /more detail/);
});
