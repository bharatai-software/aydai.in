'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent, type CSSProperties } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, BriefcaseBusiness, CircleHelp, Workflow } from 'lucide-react';

const sections = [
  { key: 'why-ai', label: 'Why AI', href: '/#why-ai', icon: <Workflow size={19}/> },
  { key: 'courses', label: 'Courses', href: '/courses', icon: <BookOpen size={19}/> },
  { key: 'services', label: 'Services', href: '/services', icon: <BriefcaseBusiness size={19}/> },
  { key: 'automations', label: 'Automations', href: '/automations', icon: <Workflow size={19}/> },
  { key: 'faqs', label: 'FAQ’s', href: '/#faq', icon: <CircleHelp size={19}/> },
  { key: 'chat', label: 'Chat', href: '/chat', image: true },
];

export default function MobileNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [homeHash, setHomeHash] = useState('');
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(0);
  const dragStartRef = useRef<{ x: number; index: number } | null>(null);
  const didDragRef = useRef(false);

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
    selectedRef.current = activeIndex;
    setSelected(activeIndex);
  }, [activeIndex]);

  const choose = (index: number) => {
    const wrapped = (index + sections.length) % sections.length;
    selectedRef.current = wrapped;
    setSelected(wrapped);
    return wrapped;
  };
  const navigateToSelection = () => router.push(sections[selectedRef.current].href);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    dragStartRef.current = { x: event.clientX, index: selectedRef.current };
    didDragRef.current = false;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const distance = event.clientX - start.x;
    const step = Math.max(38, Math.min(66, event.currentTarget.clientWidth * 0.12));
    const steps = Math.round(-distance / step);
    if (Math.abs(distance) > 12) didDragRef.current = true;
    if (steps) choose(start.index + steps);
  };
  const onPointerUp = () => {
    if (dragStartRef.current && didDragRef.current) navigateToSelection();
    dragStartRef.current = null;
  };
  const onPointerCancel = () => { dragStartRef.current = null; };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    choose(selectedRef.current + (event.key === 'ArrowRight' ? 1 : -1));
    navigateToSelection();
  };

  return <nav
    className="mobilebar"
    aria-label="Section navigation carousel"
    onPointerDown={onPointerDown}
    onPointerMove={onPointerMove}
    onPointerUp={onPointerUp}
    onPointerCancel={onPointerCancel}
    onKeyDown={onKeyDown}
  >
    <div className="nav-orbit" role="group" aria-label="Drag the curved navigation to change sections">
      <svg className="nav-orbit-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0 90 Q 50 -10 100 90" />
      </svg>
      {sections.map((section, index) => {
        let distance = (index - selected + sections.length) % sections.length;
        if (distance > sections.length / 2) distance -= sections.length;
        const magnitude = Math.abs(distance);
        const offset = distance * 12;
        const vertical = magnitude * magnitude * 5;
        const active = index === selected;
        return <Link
          key={section.key}
          className={`nav-orbit-item${active ? ' is-active' : ''}`}
          href={section.href}
          aria-current={active ? 'page' : undefined}
          aria-label={section.label}
          style={{ '--orbit-x': `${offset}vw`, '--orbit-y': `${vertical}px`, '--orbit-distance': magnitude } as CSSProperties}
          onClick={event => {
            if (didDragRef.current) {
              event.preventDefault();
              didDragRef.current = false;
              return;
            }
            choose(index);
          }}
        >
          <span className={`nav-orbit-circle${section.image ? ' sticky-chatbot' : ''}`}>
            {section.image
              ? <Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={34} height={34}/>
              : section.icon}
          </span>
          <span className="nav-orbit-label">{section.label}</span>
        </Link>;
      })}
      <span className="sr-only" aria-live="polite">Selected: {sections[selected].label}</span>
    </div>
    <div className="nav-orbit-hint" aria-hidden="true"><span/><span/><span/></div>
  </nav>;
}
