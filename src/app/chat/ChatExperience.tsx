'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import { ArrowUp, Bot, BookOpen, BriefcaseBusiness, ChevronDown, CircleHelp, MessageSquarePlus, Paperclip, Sparkles } from 'lucide-react';

export default function ChatExperience() {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = draft.trim();
    if (!message) return;
    setSent(message);
    setDraft('');
  }

  return <div className="chat-app">
    <aside className="chat-sidebar">
      <Link href="/chat" className="chat-brand">
        <Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="AYD AI chatbot" width={38} height={38}/>
        <span>AYD AI <small>ASSISTANT</small></span>
      </Link>
      <button className="chat-new" onClick={() => {setSent('');setDraft('')}}><MessageSquarePlus size={18}/> New chat</button>
      <div className="chat-side-label">EXPLORE</div>
      <Link href="/courses"><BookOpen size={17}/> Courses</Link>
      <Link href="/services"><BriefcaseBusiness size={17}/> Services</Link>
      <Link href="/#faq"><CircleHelp size={17}/> FAQs</Link>
      <div className="chat-sidebar-bottom">
        <span className="chat-status-dot"/> Chat preview
        <small>AI replies aren’t connected yet</small>
      </div>
    </aside>
    <section className="chat-main">
      <header className="chat-topbar">
        <button className="chat-model">AYD AI Chat <ChevronDown size={15}/></button>
        <Link href="/" className="chat-top-link">Back to website</Link>
      </header>
      <div className="chat-conversation">
        {!sent ? <div className="chat-welcome">
          <div className="chat-welcome-logo">
            <Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="AYD AI assistant" width={62} height={62}/>
          </div>
          <div className="chat-overline">YOUR AI + SOFTWARE GUIDE</div>
          <h1>What can we<br/>help you build?</h1>
          <p>Ask about AI automation, websites, apps, chatbots, training or our courses.</p>
          <div className="chat-suggestions">
            <button onClick={() => setDraft('I want to automate repetitive work in my business')}><WorkflowIcon/>Automate my business</button>
            <button onClick={() => setDraft('Tell me about your web and app development services')}><BriefcaseBusiness size={17}/>Explore software services</button>
            <button onClick={() => setDraft('Help me choose an AI course')}><BookOpen size={17}/>Choose a course</button>
          </div>
        </div> : <div className="chat-thread">
          <div className="chat-user-message">{sent}</div>
          <div className="chat-assistant-message">
            <div className="assistant-avatar"><Bot size={17}/></div>
            <div>
              <b>AYD AI</b>
              <p>Thanks for sharing that. This chat interface is a preview and isn’t connected to a live AI assistant yet. For a real conversation, message our team on WhatsApp.</p>
              <a href={`https://wa.me/916202018140?text=${encodeURIComponent(`Hi AYD AI, I would like to discuss: ${sent}`)}`}>Continue on WhatsApp <ArrowUp size={15}/></a>
            </div>
          </div>
        </div>}
      </div>
      <div className="chat-composer-wrap">
        <form className="chat-composer" onSubmit={submit}>
          <textarea value={draft} onChange={event => setDraft(event.target.value)} placeholder="Message AYD AI…" aria-label="Message AYD AI" rows={1}/>
          <div className="chat-composer-actions">
            <button type="button" aria-label="Add attachment" title="Attachments are not available in this preview"><Paperclip size={17}/></button>
            <span>Preview mode</span>
            <button className="chat-send" type="submit" aria-label="Send message" disabled={!draft.trim()}><ArrowUp size={19}/></button>
          </div>
        </form>
        <p>Preview only · Don’t share sensitive information here.</p>
      </div>
    </section>
  </div>;
}

function WorkflowIcon() {
  return <Sparkles size={17}/>;
}
