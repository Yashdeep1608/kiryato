import React from 'react';
import { ArrowUpRight, Bot, Check, Globe2, Instagram, MessageCircle, PackageCheck, Search, ShoppingBag, Sparkles, Zap } from 'lucide-react';

function WebsiteScene() {
  return <div className="hero-scene scene-website">
    <div className="scene-web-window">
      <div className="scene-web-top"><span className="scene-web-brand">north & form<span>.</span></span><span>Collections&nbsp;&nbsp; Studio&nbsp;&nbsp; Contact</span><Search size={15} /></div>
      <div className="scene-web-main"><div className="scene-web-editorial"><small>MADE FOR THE WAY YOU LIVE</small><strong>A space worth coming home to.</strong><span>Discover thoughtful pieces for everyday living.</span><b>Explore collection <ArrowUpRight size={13}/></b></div><div className="scene-web-art"><div className="scene-web-arch"/><div className="scene-web-vase"/><div className="scene-web-vase-neck"/><div className="scene-web-stem"/></div></div>
      <div className="scene-web-footer"><span>01 / BRAND STORY</span><span>DESIGNED TO CONVERT</span><span>↓</span></div>
    </div>
    <div className="scene-web-search"><Globe2 size={15}/><span>Found online</span><Check size={14}/></div>
  </div>;
}

function LeadsScene() {
  return <div className="hero-scene scene-leads">
    <div className="scene-lead-source source-instagram"><Instagram size={16}/><span>Instagram</span><i/></div>
    <div className="scene-lead-source source-website"><Globe2 size={16}/><span>Website</span><i/></div>
    <div className="scene-lead-board"><div className="scene-lead-head"><span className="scene-lead-mark"><MessageCircle size={18}/></span><div><small>YOUR ENQUIRY DESK</small><strong>Conversations</strong></div><b>3 new</b></div>
      <div className="scene-lead-row"><span className="scene-lead-avatar">AM</span><div><strong>Appointment enquiry</strong><small>Website · 2 min ago</small></div><i/></div>
      <div className="scene-lead-row"><span className="scene-lead-avatar">RK</span><div><strong>Product question</strong><small>Instagram · 8 min ago</small></div><i/></div>
      <div className="scene-lead-row"><span className="scene-lead-avatar">SP</span><div><strong>Price request</strong><small>WhatsApp · 11 min ago</small></div><i/></div>
      <div className="scene-lead-next"><span><Zap size={15}/> NEXT ACTION</span><strong>Reply, assign, follow up.</strong><small>Every conversation has a place.</small></div>
    </div>
  </div>;
}

function OperationsScene() {
  return <div className="hero-scene scene-operations">
    <div className="scene-ops-board"><div className="scene-ops-header"><span>WORKSPACE / TODAY</span><span><i/> LIVE</span></div><div className="scene-ops-summary"><strong>Everything moving together.</strong><div><span><b>18</b>orders</span><span><b>07</b>to prepare</span><span><b>03</b>low stock</span></div></div>
      <div className="scene-ops-flow"><div><small>ORDER RECEIVED</small><strong>#2048 · Gift box</strong><span>Paid · 10:42 AM</span></div><b>→</b><div><small>STOCK UPDATED</small><strong>4 items reserved</strong><span>Available now: 12</span></div><b>→</b><div><small>TEAM NOTIFIED</small><strong>Ready to prepare</strong><span>Assigned to counter</span></div></div>
      <div className="scene-ops-bottom"><PackageCheck size={17}/><span>One action. Three parts of the business in sync.</span><Check size={17}/></div>
    </div>
  </div>;
}

function AIScene() {
  return <div className="hero-scene scene-ai">
    <div className="scene-ai-line ai-line-one"/><div className="scene-ai-line ai-line-two"/>
    <div className="scene-ai-core"><div className="scene-ai-core-ring"/><Bot size={48}/><span>AI WORKFLOW</span></div>
    <div className="scene-ai-card ai-question"><small>INCOMING QUESTION</small><strong>Is the weekend batch available?</strong><span>Customer enquiry</span></div>
    <div className="scene-ai-card ai-source"><small>CHECK APPROVED DETAILS</small><strong>Schedule · Fee · Seats</strong><span>Business information</span></div>
    <div className="scene-ai-card ai-answer"><span><Sparkles size={15}/> READY FOR REVIEW</span><strong>Helpful reply drafted.</strong><small>Your team approves the answer.</small></div>
  </div>;
}

function CommerceScene() {
  return <div className="hero-scene scene-commerce">
    <div className="scene-shop-card"><div className="scene-shop-top"><span>MAISON / OBJECTS</span><ShoppingBag size={18}/></div><div className="scene-shop-product"><div className="scene-shop-halo"/><div className="scene-shop-vase-neck"/><div className="scene-shop-vase"/><div className="scene-shop-shadow"/></div><div className="scene-shop-details"><div><small>NEW ARRIVAL</small><strong>Solstice ceramic vase</strong><span>₹1,490</span></div><b>+</b></div></div>
    <div className="scene-shop-cart"><span><ShoppingBag size={17}/> YOUR BAG</span><strong>1 item added</strong><small>Checkout is ready</small><div><span>Subtotal</span><b>₹1,490</b></div></div>
    <div className="scene-shop-stock"><Check size={14}/> Stock reserved</div>
  </div>;
}

function MarketingScene() {
  return <div className="hero-scene scene-marketing">
    <div className="scene-campaign-board"><div className="scene-campaign-head"><span>CAMPAIGN PULSE</span><b><i/> LIVE</b></div><div className="scene-campaign-stat"><span>Enquiries from campaigns</span><strong>124 <small>↗ 18%</small></strong></div><div className="scene-campaign-chart"><div className="scene-chart-grid"><i/><i/><i/></div><svg viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true"><path d="M0 118 C30 109 42 132 75 102 S120 92 145 76 S195 94 225 57 S274 66 300 36 S335 45 360 14" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></div><div className="scene-campaign-sources"><div><span>Instagram</span><b style={{width:'72%'}}/></div><div><span>Website</span><b style={{width:'49%'}}/></div><div><span>WhatsApp</span><b style={{width:'34%'}}/></div></div></div>
    <div className="scene-campaign-lead"><span>NEW LEAD</span><strong>Source: Instagram campaign</strong><small>Enquiry received just now</small></div>
  </div>;
}

const scenes = { website: WebsiteScene, leads: LeadsScene, operations: OperationsScene, ai: AIScene, commerce: CommerceScene, marketing: MarketingScene };

export default function HeroScenes({ id }) {
  const Scene = scenes[id] || WebsiteScene;
  return <Scene />;
}
