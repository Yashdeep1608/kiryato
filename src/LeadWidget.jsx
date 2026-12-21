import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, Mail, MessageCircle, Send, X } from 'lucide-react';
import { analyticsChoice, analyticsReady, attribution, currentDemo, getInterests, setAnalyticsChoice, startPageTracking, trackEvent } from './analytics.js';
import { analyticsConfigured, leadsConfigured } from './firebaseConfig.js';
import { services, submitLead } from './leadService.js';
import { contactEmail, copyContactEmail, gmailCompose } from './contactLinks.js';
import './lead-widget.css';
import './lead-widget-updates.css';

const whatsapp = 'https://wa.me/919352028422?text=Hi%20Kriyato%2C%20I%27d%20like%20to%20discuss%20a%20project.';
const instagram = 'https://instagram.com/kriyato.it.solutions';
const initialForm = () => ({ name: '', email: '', phone: '', contactMethod: 'whatsapp', service: currentDemo() === 'ai' ? 'AI solution' : ['ecommerce', 'hotel'].includes(currentDemo()) ? 'Online store or bookings' : 'Website', message: '', agreed: false, website: '' });

export default function LeadWidget() {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState(analyticsChoice);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState('');

  useEffect(() => { if (choice === 'accepted') return startPageTracking(); return undefined; }, [choice]);
  useEffect(() => { attribution(); }, []);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const saveChoice = (next) => { setAnalyticsChoice(next); setChoice(next); };
  const set = (key, value) => setForm((previous) => ({ ...previous, [key]: value }));
  const submit = async (event) => {
    event.preventDefault();
    setStatus(null);
    setSubmitting(true);
    try {
      await submitLead({ ...form, sourceDemo: currentDemo(), interests: analyticsReady() ? getInterests().join(', ') : '', ...attribution() });
      setStatus({ type: 'success', text: 'Your enquiry was saved. Kriyato can reply using the contact method you selected.' });
      trackEvent('lead_submit', { demo: currentDemo(), service: form.service });
      setForm(initialForm());
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
      trackEvent('lead_error', { demo: currentDemo() });
    } finally { setSubmitting(false); }
  };

  const copyEmail = async () => {
    try {
      await copyContactEmail();
      setEmailCopyStatus('Copied');
    } catch {
      setEmailCopyStatus('Select the address to copy it');
    }
  };

  return <>
    {!open && <button className="lead-fab" type="button" onClick={() => { setOpen(true); trackEvent('demo_action', { demo: currentDemo(), action: 'open_enquiry' }); }} aria-label="Enquire with Kriyato"><MessageCircle size={19} /><span>Enquire with Kriyato</span></button>}
    {open && <div className="lead-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}><div className="lead-dialog" role="dialog" aria-modal="true" aria-labelledby="lead-title"><div className="lead-dialog-head"><div><span>✳ KRIYATO / PROJECT ENQUIRY</span><h2 id="lead-title">Let’s make your next move.</h2><p>Tell us what you have in mind. We’ll reply to this enquiry.</p></div><button type="button" onClick={() => setOpen(false)} aria-label="Close enquiry form"><X size={20} /></button></div><div className="lead-dialog-body"><div className="lead-contact-options"><a href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={15} /></a><a href={gmailCompose("Project enquiry for Kriyato")} target="_blank" rel="noreferrer"><Mail size={17} /> Write in Gmail <ArrowUpRight size={15} /></a><a href={instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> Instagram <ArrowUpRight size={15} /></a></div><div className="lead-contact-email"><span>Use another email app? <strong>{contactEmail}</strong></span><button type="button" onClick={copyEmail} aria-label="Copy Kriyato email address">{emailCopyStatus === "Copied" ? <Check size={15} /> : <Copy size={15} />} {emailCopyStatus || "Copy address"}</button></div><div className="lead-divider">OR SEND AN ENQUIRY</div>{!leadsConfigured && <p className="lead-unconnected">The form is not connected yet. Reach us on WhatsApp, email, or Instagram.</p>}<form onSubmit={submit}><div className="lead-form-two"><label>Your name<input value={form.name} onChange={(event) => set('name', event.target.value)} maxLength="100" autoComplete="name" required /></label><label>Service<select value={form.service} onChange={(event) => set('service', event.target.value)}>{services.map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="lead-method"><span>Reply to me on</span><label><input type="radio" name="contactMethod" checked={form.contactMethod === 'whatsapp'} onChange={() => set('contactMethod', 'whatsapp')} /> WhatsApp</label><label><input type="radio" name="contactMethod" checked={form.contactMethod === 'email'} onChange={() => set('contactMethod', 'email')} /> Email</label></div>{form.contactMethod === 'whatsapp' ? <label>WhatsApp number<input type="tel" value={form.phone} onChange={(event) => set('phone', event.target.value)} maxLength="20" autoComplete="tel" placeholder="e.g. 919876543210" required /></label> : <label>Email address<input type="email" value={form.email} onChange={(event) => set('email', event.target.value)} maxLength="160" autoComplete="email" required /></label>}<label>What do you want to build or improve?<textarea value={form.message} onChange={(event) => set('message', event.target.value)} maxLength="2000" rows="4" placeholder="Tell us about your business, goal, and timeline." required /></label><label className="lead-honeypot" aria-hidden="true">Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={(event) => set('website', event.target.value)} /></label><label className="lead-agree"><input type="checkbox" checked={form.agreed} onChange={(event) => set('agreed', event.target.checked)} required /><span>I agree to share these details with Kriyato so they can respond to my enquiry. <a href="./privacy.html" target="_blank" rel="noreferrer">Privacy details</a></span></label>{status && <div className={`lead-status lead-${status.type}`} role="status">{status.type === 'success' && <Check size={17} />}{status.text}</div>}<button className="lead-submit" type="submit" disabled={!leadsConfigured || submitting}>{submitting ? 'Sending…' : 'Send enquiry'} <Send size={16} /></button></form></div></div></div>}
    {analyticsConfigured && choice === null && <div className="lead-consent" role="region" aria-label="Analytics choice"><div><strong>Help us improve Kriyato</strong><p>Allow usage analytics to see which demos and features people explore. We do not send form details as analytics events. Your choice does not affect the site.</p></div><div><button type="button" onClick={() => saveChoice('declined')}>No thanks</button><button type="button" onClick={() => saveChoice('accepted')}>Allow analytics</button></div></div>}
    {analyticsConfigured && choice !== null && <button className="lead-privacy-toggle" type="button" onClick={() => saveChoice(choice === 'accepted' ? 'declined' : 'accepted')} aria-label={`Analytics ${choice === 'accepted' ? 'on' : 'off'}. Change setting.`}>Analytics: {choice === 'accepted' ? 'On' : 'Off'}</button>}
  </>;
}
