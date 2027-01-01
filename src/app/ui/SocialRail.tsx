'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const channels=[
  {label:'LinkedIn',href:'https://www.linkedin.com/in/ankit-aydai/',kind:'linkedin',icon:<Linkedin size={26}/>},
  {label:'X',href:'https://x.com/',kind:'x',icon:<Image src="/images/X social logo.png" alt="" width={27} height={27}/>},
  {label:'YouTube',href:'https://www.youtube.com/channel/UCF0yg4gHPza0-KHLfLtGxew',kind:'youtube',icon:<Youtube size={27}/>},
  {label:'Instagram',href:'https://www.instagram.com/ankit082yadav',kind:'instagram',icon:<Instagram size={26}/>},
  {label:'Facebook',href:'https://www.facebook.com/aydai.in',kind:'facebook',icon:<Facebook size={26}/>},
];

const whatsapp={label:'WhatsApp',href:'https://wa.me/916202018140',icon:<Image src="/images/WhatsApp logo.png" alt="" width={35} height={35}/>};

export default function SocialRail(){
  const [collapsed,setCollapsed]=useState(true);
  return <>
    <aside className={`social-rail${collapsed?' is-collapsed':''}`} aria-label="Social links">
      <div className="social-rail-items">
        {channels.map(({label,href,kind,icon})=><a key={kind} className={`social-button ${kind}`} href={href} aria-label={label} title={label} target="_blank" rel="noreferrer" tabIndex={collapsed&&kind!=='facebook'?-1:0} aria-hidden={collapsed&&kind!=='facebook'}>{icon}</a>)}
      </div>
      <button className="social-rail-toggle" onClick={()=>setCollapsed(!collapsed)} aria-label={collapsed?'Expand social links':'Collapse social links'} aria-expanded={!collapsed}>
        {collapsed?<ChevronUp size={20} strokeWidth={3}/>:<ChevronDown size={20} strokeWidth={3}/>}
      </button>
    </aside>
    <a className="social-button whatsapp social-whatsapp-float" href={whatsapp.href} aria-label={whatsapp.label} title={whatsapp.label} target="_blank" rel="noreferrer">{whatsapp.icon}</a>
  </>;
}
