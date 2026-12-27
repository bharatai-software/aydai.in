'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import { usePathname } from 'next/navigation';
import { BookOpen, BriefcaseBusiness, CircleHelp, House, Sparkles, Workflow } from 'lucide-react';

const sections = [
  { key: 'home', label: 'Home', href: '/', icon: <House size={23}/>, color: '#f037bd' },
  { key: 'why-ai', label: 'Why AI', href: '/#why-ai', icon: <Sparkles size={23}/>, color: '#55dde5' },
  { key: 'services', label: 'Services', href: '/services', icon: <BriefcaseBusiness size={23}/>, color: '#26ae7e' },
  { key: 'courses', label: 'Courses', href: '/courses', icon: <BookOpen size={23}/>, color: '#7138b9' },
  { key: 'automations', label: 'Automations', href: '/automations', icon: <Workflow size={23}/>, color: '#ffc247' },
  { key: 'chat', label: 'Chat', href: '/chat', image: true, color: '#cbb3ff' },
  { key: 'faqs', label: 'FAQs', href: '/#faq', icon: <CircleHelp size={23}/>, color: '#6e2db8' },
];

const CENTERABLE = ['services', 'courses', 'automations'];
const MAX_WINDOW_START = sections.length - 5;

export default function StickyFooterNav() {
  const pathname = usePathname();
  const [homeHash, setHomeHash] = useState('');
  const [windowStart, setWindowStart] = useState(1);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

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
  const activeIndex = sections.findIndex(section => section.key === activeKey);

  useEffect(() => {
    if (CENTERABLE.includes(activeKey)) {
      setWindowStart(Math.max(0, Math.min(MAX_WINDOW_START, activeIndex - 2)));
    }
  }, [activeIndex, activeKey]);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    pointerStartRef.current = { x: event.clientX, y: event.clientY };
    didSwipeRef.current = false;
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;
    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    if (Math.abs(distanceX) < 24 || Math.abs(distanceX) < Math.abs(distanceY)) return;
    didSwipeRef.current = true;
    setWindowStart(current => Math.max(0, Math.min(MAX_WINDOW_START, current + (distanceX < 0 ? 1 : -1))));
    window.setTimeout(() => { didSwipeRef.current = false; }, 250);
  };

  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!didSwipeRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    didSwipeRef.current = false;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    setWindowStart(current => Math.max(0, Math.min(MAX_WINDOW_START, current + (event.key === 'ArrowRight' ? 1 : -1))));
  };

  return <nav
    className="mobilebar"
    aria-label="Page navigation"
    onPointerDown={onPointerDown}
    onPointerUp={onPointerUp}
    onPointerCancel={() => { pointerStartRef.current = null; }}
    onClickCapture={onClickCapture}
    onKeyDown={onKeyDown}
  >
    <div className="dock-window" role="group" aria-label="Swipe sideways to reveal all seven sections">
      <div className="dock-track" style={{ transform: `translateX(-${windowStart * 100 / sections.length}%)` }}>
        {sections.map((section, index) => {
          const active = index === activeIndex;
          const visible = index >= windowStart && index < windowStart + 5;
          return <Link
            key={section.key}
            className={`dock-item${active ? ' is-current' : ''}`}
            href={section.href}
            aria-current={active ? 'page' : undefined}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            aria-label={section.label}
            style={{ '--node-color': section.color } as CSSProperties}
            onClick={() => {
              if (CENTERABLE.includes(section.key)) {
                setWindowStart(Math.max(0, Math.min(MAX_WINDOW_START, index - 2)));
              }
            }}
          >
            <span className={`dock-icon${section.image ? ' chatbot-icon' : ''}`}>
              {section.image
                ? <Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={46} height={46}/>
                : section.icon}
            </span>
            <span className="dock-label">{section.label}</span>
          </Link>;
        })}
      </div>
    </div>
  </nav>;
}
