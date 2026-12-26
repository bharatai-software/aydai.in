'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, BriefcaseBusiness, CircleHelp, Heart, Workflow } from 'lucide-react';

const sections = [
  { key: 'why-ai', label: 'Why AI', href: '/#why-ai', icon: <Workflow size={18}/> },
  { key: 'courses', label: 'Courses', href: '/courses', icon: <BookOpen size={18}/> },
  { key: 'services', label: 'Services', href: '/services', icon: <BriefcaseBusiness size={18}/> },
  { key: 'automations', label: 'Automations', href: '/automations', icon: <Workflow size={18}/> },
  { key: 'faqs', label: 'FAQ’s', href: '/#faq', icon: <CircleHelp size={18}/> },
  { key: 'chat', label: 'Chat', href: '/chat', image: true },
];

export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [homeHash, setHomeHash] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);
  const slideIndexRef = useRef(0);

  useEffect(() => {
    const syncHash = () => setHomeHash(window.location.hash);
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [pathname]);

  const activeKey = pathname.startsWith('/courses') ? 'courses'
    : pathname.startsWith('/services') ? 'services'
      : pathname.startsWith('/automations') ? 'automations'
        : pathname.startsWith('/chat') ? 'chat'
          : pathname === '/' && homeHash === '#faq' ? 'faqs' : 'why-ai';
  const activeIndex = Math.max(0, sections.findIndex(section => section.key === activeKey));

  useEffect(() => {
    slideIndexRef.current = activeIndex;
    setSlideIndex(activeIndex);
  }, [activeIndex]);

  const setSliderIndex = (index: number) => {
    slideIndexRef.current = index;
    setSlideIndex(index);
  };
  const commitSlider = () => router.push(sections[slideIndexRef.current].href);
  const markerPosition = `${(slideIndex / (sections.length - 1)) * 100}%`;

  return <nav className="mobilebar" aria-label="Section navigation">
    <div className="nav-items">
      {sections.map((section, index) => <Link
        key={section.key}
        href={section.href}
        aria-current={index === slideIndex ? 'page' : undefined}
        onClick={() => setSliderIndex(index)}
      >
        <span className={section.image ? 'sticky-chatbot' : ''}>
          {section.image ? <Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={28} height={28}/> : section.icon}
        </span>
        {section.label}
      </Link>)}
    </div>
    <div className="nav-slider" aria-label="Slide to change section">
      <Heart className="nav-heart" size={24} fill="currentColor" aria-hidden="true" style={{ left: markerPosition }}/>
      <input
        className="nav-range"
        type="range"
        min={0}
        max={sections.length - 1}
        step={1}
        value={slideIndex}
        aria-label="Slide to select a page or section"
        aria-valuetext={sections[slideIndex].label}
        onChange={event => setSliderIndex(Number(event.target.value))}
        onPointerUp={commitSlider}
        onKeyUp={commitSlider}
      />
    </div>
  </nav>;
}
