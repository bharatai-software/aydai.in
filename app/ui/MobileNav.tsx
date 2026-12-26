import Link from 'next/link';
import Image from 'next/image';
import { BookOpen, BriefcaseBusiness, CircleHelp, Workflow } from 'lucide-react';

export default function MobileNav(){return <nav className="mobilebar" aria-label="Quick navigation">
  <Link href="/#why-ai"><span><Workflow size={18}/></span>Why AI</Link>
  <Link href="/courses"><span><BookOpen size={18}/></span>Courses</Link>
  <Link href="/services"><span><BriefcaseBusiness size={18}/></span>Services</Link>
  <Link href="/automations"><span><Workflow size={18}/></span>Automations</Link>
  <Link href="/#faq"><span><CircleHelp size={18}/></span>FAQ</Link>
  <Link className="chat-link" href="/chat"><span className="sticky-chatbot"><Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={28} height={28}/></span>Chat</Link>
</nav>}
