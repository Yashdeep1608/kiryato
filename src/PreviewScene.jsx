import React from 'react';
import { BedDouble, Check, GraduationCap, HeartPulse, Lamp, ShoppingBag, UtensilsCrossed } from 'lucide-react';

export default function PreviewScene({ sector }) {
  return <div className={`preview-scene preview-scene-${sector}`} aria-hidden="true">
    {sector === 'medical' && <>
      <div className="scene-medical-pulse"><HeartPulse size={22} /><span className="scene-medical-wave" /></div>
      <div className="scene-medical-visit"><span>VISIT REQUEST</span><strong>Reception</strong><i><Check size={12} /></i></div>
    </>}
    {sector === 'education' && <>
      <div className="scene-education-top"><GraduationCap size={22} /><span>STUDENT PROGRESS</span></div>
      <div className="scene-education-bars"><i /><i /><i /></div>
      <div className="scene-education-score">+12%</div>
    </>}
    {sector === 'decor' && <>
      <div className="scene-decor-board"><span /><span /><span /></div>
      <div className="scene-decor-icon"><Lamp size={27} /></div>
      <div className="scene-decor-brief">PROJECT BRIEF <Check size={11} /></div>
    </>}
    {sector === 'food' && <>
      <div className="scene-food-ticket"><UtensilsCrossed size={19} /><span>SWEET BOX</span><strong>01</strong></div>
      <div className="scene-food-stock"><span>STOCK</span><i /><i /><i /></div>
    </>}
    {sector === 'ecommerce' && <>
      <div className="scene-commerce-product"><span className="scene-commerce-product-art" /><i /><i /></div>
      <span className="scene-commerce-item" />
      <div className="scene-commerce-bag"><ShoppingBag size={29} /><b>1</b></div>
    </>}
    {sector === 'hotel' && <>
      <div className="scene-hotel-calendar"><span>DECEMBER</span><div><i>14</i><i>15</i><i>16</i></div></div>
      <div className="scene-hotel-room"><BedDouble size={23} /><strong>ROOM READY</strong><Check size={13} /></div>
    </>}
  </div>;
}
