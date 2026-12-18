import Link from 'next/link';
import { BookOpen, BriefcaseBusiness, CircleHelp, Sparkles } from 'lucide-react';
import { MessageCircle, PhoneCall } from 'lucide-react';

export default function MobileNav(){return <nav className="mobilebar" aria-label="Quick navigation">
  <Link href="/#why-ai"><span><Sparkles size={18}/></span>Why AI</Link>
  <Link href="/#courses"><span><BookOpen size={18}/></span>Courses</Link>
  <Link href="/#services"><span><BriefcaseBusiness size={18}/></span>Services</Link>
  <Link href="/#faq"><span><CircleHelp size={18}/></span>FAQ</Link>
  <a className="wa" href="https://wa.me/916202018140"><span className="square-wa"><MessageCircle size={19}/><PhoneCall size={9}/></span>WhatsApp</a>
</nav>}
