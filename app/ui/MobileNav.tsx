'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, BriefcaseBusiness, CircleHelp, Workflow } from 'lucide-react';

export default function MobileNav(){
  const pathname=usePathname();
  const [homeHash,setHomeHash]=useState('');
  useEffect(()=>{const sync=()=>setHomeHash(window.location.hash);sync();window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[pathname]);
  const active=pathname.startsWith('/courses')?'courses':pathname.startsWith('/services')?'services':pathname.startsWith('/automations')?'automations':pathname.startsWith('/chat')?'chat':pathname==='/'&&homeHash==='#faq'?'faqs':pathname==='/'?'why-ai':'';
  const activeProps=(key:string)=>active===key?{'aria-current':'page' as const}:{};
  return <nav className="mobilebar" aria-label="Quick navigation">
    <Link href="/#why-ai" {...activeProps('why-ai')} onClick={()=>setHomeHash('#why-ai')}><span><Workflow size={18}/></span>Why AI</Link>
    <Link href="/courses" {...activeProps('courses')}><span><BookOpen size={18}/></span>Courses</Link>
    <Link href="/services" {...activeProps('services')}><span><BriefcaseBusiness size={18}/></span>Services</Link>
    <Link href="/automations" {...activeProps('automations')}><span><Workflow size={18}/></span>Automations</Link>
    <Link href="/#faq" {...activeProps('faqs')} onClick={()=>setHomeHash('#faq')}><span><CircleHelp size={18}/></span>FAQ’s</Link>
    <Link className="chat-link" href="/chat" {...activeProps('chat')}><span className="sticky-chatbot"><Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={28} height={28}/></span>Chat</Link>
  </nav>
}
