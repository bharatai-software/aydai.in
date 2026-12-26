'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent, type CSSProperties } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { BookOpen, BriefcaseBusiness, CircleHelp, House, Sparkles, Workflow } from 'lucide-react';

const sections = [
  { key: 'home', label: 'Home', href: '/', icon: <House size={19}/>, color: '#ff5ca8' },
  { key: 'why-ai', label: 'Why AI', href: '/#why-ai', icon: <Sparkles size={19}/>, color: '#27bfff' },
  { key: 'services', label: 'Services', href: '/services', icon: <BriefcaseBusiness size={19}/>, color: '#ffae18' },
  { key: 'courses', label: 'Courses', href: '/courses', icon: <BookOpen size={19}/>, color: '#a847ee' },
  { key: 'automations', label: 'Automations', href: '/automations', icon: <Workflow size={19}/>, color: '#18c9b9' },
  { key: 'chat', label: 'Chat', href: '/chat', image: true, color: '#29bfe9' },
  { key: 'faqs', label: 'FAQ’s', href: '/#faq', icon: <CircleHelp size={19}/>, color: '#ef4ca7' },
];

export default function StickyFooterNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [homeHash, setHomeHash] = useState('');
  const [selected, setSelected] = useState(0);
  const selectedRef = useRef(0);
  const dragStartRef = useRef<{ x: number; index: number } | null>(null);
  const didDragRef = useRef(false);
  const navigationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
          : pathname.startsWith('/why-ai') ? 'why-ai'
          : pathname === '/' && homeHash === '#faq' ? 'faqs'
            : pathname === '/' && homeHash === '#why-ai' ? 'why-ai' : 'home';
  const activeIndex = Math.max(0, sections.findIndex(section => section.key === activeKey));

  useEffect(() => {
    selectedRef.current = activeIndex;
    setSelected(activeIndex);
  }, [activeIndex]);

  useEffect(() => () => {
    if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
  }, []);

  const choose = (index: number) => {
    const wrapped = (index + sections.length) % sections.length;
    selectedRef.current = wrapped;
    setSelected(wrapped);
    return wrapped;
  };
  const navigateToSelection = (delay = 0) => {
    if (navigationTimerRef.current) clearTimeout(navigationTimerRef.current);
    navigationTimerRef.current = setTimeout(() => {
      router.push(sections[selectedRef.current].href);
      navigationTimerRef.current = null;
    }, delay);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    dragStartRef.current = { x: event.clientX, index: selectedRef.current };
    didDragRef.current = false;
  };
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const distance = event.clientX - start.x;
    const step = Math.max(42, Math.min(180, event.currentTarget.clientWidth * 0.14));
    const steps = Math.round(-distance / step);
    if (Math.abs(distance) > 12) didDragRef.current = true;
    if (steps) choose(start.index + steps);
  };
  const onPointerUp = () => {
    if (dragStartRef.current && didDragRef.current) navigateToSelection(380);
    dragStartRef.current = null;
  };
  const onPointerCancel = () => { dragStartRef.current = null; };
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    choose(selectedRef.current + (event.key === 'ArrowRight' ? 1 : -1));
    navigateToSelection(380);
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
    <div className="nav-orbit" role="group" aria-label="Circular section carousel; click or swipe to rotate">
      <svg className="nav-orbit-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 4 45 Q 50 9 96 45" />
      </svg>
      {sections.map((section, index) => {
        let distance = (index - selected + sections.length) % sections.length;
        if (distance > sections.length / 2) distance -= sections.length;
        const magnitude = Math.abs(distance);
        const offset = distance * 14.2;
        const mobileOffset = distance * 20;
        const active = index === selected;
        const mobileHidden = magnitude > 2;
        return <Link
          key={section.key}
          className={`nav-orbit-item${active ? ' is-active' : ''}${mobileHidden ? ' is-mobile-hidden' : ''}`}
          href={section.href}
          aria-current={active ? 'page' : undefined}
          tabIndex={0}
          aria-label={section.label}
          style={{ '--orbit-x': `${offset}vw`, '--orbit-mobile-x': `${mobileOffset}vw`, '--orbit-distance': magnitude, '--orbit-y': `${magnitude * magnitude * 2}px`, '--node-color': section.color } as CSSProperties}
          onClick={event => {
            event.preventDefault();
            if (didDragRef.current) {
              didDragRef.current = false;
              return;
            }
            choose(index);
            navigateToSelection(380);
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
  </nav>;
}
