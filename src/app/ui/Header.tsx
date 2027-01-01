'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState, type ChangeEvent } from 'react';
import { ArrowUpRight, Bell, BookOpen, CalendarDays, ChevronDown, ChevronRight, CircleUserRound, GraduationCap, House, Mail, MapPin, Menu, Phone, Sparkles, Upload, X } from 'lucide-react';
import FooterMenuContent from './Footer';

const courses=[['AI Automation Engineer','/courses/ai-automation-engineer'],['Professional AI Engineer','/courses/professional-ai-engineer'],['AI Full Stack Engineer','/courses/ai-full-stack-engineer']];
const services=['Website Development','App Development','AI Chatbot Development','Meta Ads','Google Ads','Social Media Management','CRM Setup','AI Corporate Training','AI 1-to-1 Training','Business Growth Guidance','Career Guidance'];
const notifications=[
  {icon:Sparkles,title:'Welcome to AYD AI',body:'Your account preview is ready. Add a photo to personalise it.',tone:'violet'},
  {icon:CalendarDays,title:'Live class updates',body:'Class announcements will appear here when they are published.',tone:'blue'},
  {icon:BookOpen,title:'Explore your learning path',body:'Browse AI, automation and full-stack courses from AYD AI.',tone:'amber'},
  {icon:CircleUserRound,title:'Profile setup',body:'Sign-in and profile saving will be enabled with account setup.',tone:'green'},
];
const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
const sampleAvatar='/images/Orange AYD AI Founder.png';

export default function Header(){
  const [panel,setPanel]=useState<'menu'|'account'|'notifications'|null>(null);
  const [avatar,setAvatar]=useState(sampleAvatar);
  useEffect(()=>{
    if(!panel)return;
    const closeOnEscape=(event:KeyboardEvent)=>{if(event.key==='Escape')setPanel(null)};
    window.addEventListener('keydown',closeOnEscape);
    return ()=>window.removeEventListener('keydown',closeOnEscape);
  },[panel]);

  const uploadAvatar=(event:ChangeEvent<HTMLInputElement>)=>{
    const file=event.target.files?.[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>setAvatar(String(reader.result));
    reader.readAsDataURL(file);
    event.target.value='';
  };

  return <>
    <header className="header">
      <div className="nav wrap">
        <button
          className="header-home-icon header-menu-trigger"
          type="button"
          onClick={()=>setPanel(panel==='menu'?null:'menu')}
          aria-label={panel==='menu'?'Close website menu':'Open website menu'}
          aria-expanded={panel==='menu'}
          aria-controls="site-menu-drawer"
        ><Menu size={26}/></button>
        <Link href="/" className="brand" onClick={()=>setPanel(null)}><Image src="/images/Ayd ai logo.png" alt="AYD AI" width={190} height={66}/></Link>
        <Link href="/" className="header-home-link" onClick={()=>setPanel(null)}>Home</Link>
        <nav className="links" aria-label="Main navigation">
          <Link href="/#why-ai" onClick={()=>setPanel(null)}>Why AI <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
          <div className="drop"><Link className="drop-trigger" href="/courses" onClick={()=>setPanel(null)}>Courses <ChevronDown size={16}/></Link><div className="menu">{courses.map(([n,u])=><Link key={u} href={u} onClick={()=>setPanel(null)}>{n}<ArrowUpRight size={15}/></Link>)}</div></div>
          <div className="drop"><Link className="drop-trigger" href="/services" onClick={()=>setPanel(null)}>Services <ChevronDown size={16}/></Link><div className="menu service-menu">{services.map(s=><Link key={s} href={'/services/'+slug(s)} onClick={()=>setPanel(null)}>{s}<ArrowUpRight size={15}/></Link>)}</div></div>
          <Link href="/#faq" onClick={()=>setPanel(null)}>FAQ <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
          <Link href="/mission" onClick={()=>setPanel(null)}>My Mission <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
          <a className="nav-phone" href="tel:+916202018140">+91 62020 18140</a>
          <Link className="button small" href="/#courses" onClick={()=>setPanel(null)}>Enroll Now <ArrowUpRight size={16}/></Link>
        </nav>
        <div className="header-actions">
          <a className="header-whatsapp-cta" href="https://wa.me/916202018140" aria-label="Talk on WhatsApp" title="Talk on WhatsApp" target="_blank" rel="noreferrer"><Image src="/images/WhatsApp logo.png" alt="" width={18} height={18}/><span>WhatsApp</span></a>
          <Link href="/" className="header-home-icon" onClick={()=>setPanel(null)} aria-label="Home" title="Home"><House size={20}/></Link>
          <button className={`header-icon-button notification-trigger${panel==='notifications'?' is-open':''}`} onClick={()=>setPanel(panel==='notifications'?null:'notifications')} aria-label="Open notifications" aria-haspopup="dialog" aria-expanded={panel==='notifications'}>
            <Bell size={20}/><span className="notification-count">3</span>
          </button>
          <button className={`profile-trigger${panel==='account'?' is-open':''}`} onClick={()=>setPanel(panel==='account'?null:'account')} aria-label="Open account details" aria-haspopup="dialog" aria-expanded={panel==='account'}>
            <Image src={avatar} alt="Ankit Yadav" width={42} height={42} unoptimized/>
            <span className="profile-trigger-chevron"><ChevronRight size={13}/></span>
          </button>
        </div>
      </div>
    </header>

    {panel==='menu'&&<div className="site-menu-layer">
      <button className="site-menu-scrim" onClick={()=>setPanel(null)} aria-label="Close website menu"/>
      <section id="site-menu-drawer" className="site-menu-drawer" role="dialog" aria-modal="true" aria-label="Website menu">
        <FooterMenuContent onNavigate={()=>setPanel(null)}/>
      </section>
    </div>}

    {(panel==='account'||panel==='notifications')&&<div className="header-panel-layer">
      <button className="header-panel-scrim" onClick={()=>setPanel(null)} aria-label="Close panel"/>
      {panel==='account'?<section className="account-panel" role="dialog" aria-modal="true" aria-labelledby="account-panel-title">
        <div className="panel-heading"><div><span className="panel-kicker">AYD AI · YOUR SPACE</span><h2 id="account-panel-title">Account</h2></div><button className="panel-close" onClick={()=>setPanel(null)} aria-label="Close account panel"><X size={19}/></button></div>
        <div className="account-identity">
          <div className="account-avatar"><Image src={avatar} alt="Ankit Yadav profile" width={82} height={82} unoptimized/><label className="avatar-upload" title="Choose a profile image"><Upload size={14}/><input type="file" accept="image/*" onChange={uploadAvatar} aria-label="Upload profile image"/></label></div>
          <div className="account-name"><h3>Ankit Yadav</h3><p>Founder · AYD AI</p><span className="preview-pill"><span/> Profile preview</span></div>
        </div>
        <div className="account-details">
          <div className="account-detail"><span><Mail size={14}/> Email</span><b>Not connected yet</b></div>
          <div className="account-detail"><span><Phone size={14}/> Mobile</span><b>+91 62020 18140</b></div>
          <div className="account-detail"><span><GraduationCap size={14}/> Education</span><b>Not added yet</b></div>
          <div className="account-detail"><span><BookOpen size={14}/> Course</span><b>Not linked yet</b></div>
          <div className="account-detail"><span><MapPin size={14}/> City</span><b>Not added yet</b></div>
          <div className="account-detail"><span><MapPin size={14}/> State</span><b>Not added yet</b></div>
          <div className="account-detail"><span><MapPin size={14}/> Country</span><b>Not added yet</b></div>
        </div>
        <div className="account-actions">
          <Link className="my-courses-link" href="/courses" onClick={()=>setPanel(null)}><span><BookOpen size={17}/><b>My Courses</b><small>Browse your learning paths</small></span><ArrowUpRight size={17}/></Link>
          <button className="logout-preview" type="button" disabled title="Logout becomes available after account sign-in is added">Logout <span>Available after sign-in setup</span></button>
        </div>
        <p className="account-footnote">This is a local profile preview. Sign-in and profile saving will be connected with the future account system.</p>
      </section>:<section className="notifications-panel" role="dialog" aria-modal="true" aria-labelledby="notifications-title">
        <div className="panel-heading"><div><span className="panel-kicker">STUDENT UPDATES</span><h2 id="notifications-title">Notifications <span>04</span></h2></div><button className="panel-close" onClick={()=>setPanel(null)} aria-label="Close notifications"><X size={19}/></button></div>
        <p className="notifications-intro">Four sample updates are here for the app preview. Live class alerts can be published later.</p>
        <div className="notification-list">{notifications.map(({icon:Icon,title,body,tone},index)=><article className="notification-card" key={title}><span className={`notification-art ${tone}`}><Icon size={17}/></span><div><div className="notification-title"><b>{title}</b>{index===0&&<i/>}</div><p>{body}</p><small>{index===0?'Welcome note':'Preview update'}</small></div></article>)}</div>
        <button className="notifications-done" onClick={()=>setPanel(null)}>Got it</button>
      </section>}
    </div>}
  </>;
}
