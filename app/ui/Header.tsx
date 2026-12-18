'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

const courses=[['AI Automation Engineer','/courses/ai-automation-engineer'],['Professional AI Engineer','/courses/professional-ai-engineer'],['AI Full Stack Engineer','/courses/ai-full-stack-engineer']];
const services=['Website Development','App Development','AI Chatbot Development','Meta Ads','Google Ads','Social Media Management','CRM Setup','AI Corporate Training','AI 1-to-1 Training','Business Growth Guidance','Career Guidance'];
const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');

export default function Header(){
  const [open,setOpen]=useState(false);
  const [expanded,setExpanded]=useState<'courses'|'services'|null>(null);
  const close=()=>{setOpen(false);setExpanded(null)};
  return <header className={`header${open?' mobile-open':''}`}><div className="nav wrap">
    <Link href="/" className="brand" onClick={close}><img src="/images/Ayd ai logo.png" alt="AYD AI"/></Link>
    <button className="hamb" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}>{open?<X size={25}/>:<Menu size={25}/>}</button>
    <nav className={open?'links open':'links'} aria-label="Main navigation">
      <Link href="/#why-ai" onClick={close}>Why AI <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
      <div className={`drop ${expanded==='courses'?'expanded':''}`}><button onClick={()=>setExpanded(expanded==='courses'?null:'courses')} aria-expanded={expanded==='courses'}>Courses <ChevronDown size={16}/></button><div className="menu">{courses.map(([n,u])=><Link key={u} href={u} onClick={close}>{n}<ArrowUpRight size={15}/></Link>)}</div></div>
      <div className={`drop ${expanded==='services'?'expanded':''}`}><button onClick={()=>setExpanded(expanded==='services'?null:'services')} aria-expanded={expanded==='services'}>Services <ChevronDown size={16}/></button><div className="menu service-menu">{services.map(s=><Link key={s} href={'/services/'+slug(s)} onClick={close}>{s}<ArrowUpRight size={15}/></Link>)}</div></div>
      <Link href="/#faq" onClick={close}>FAQ <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
      <Link href="/mission" onClick={close}>My Mission <ArrowUpRight className="mobile-nav-arrow" size={16}/></Link>
      <a className="nav-phone" href="tel:+916202018140">+91 62020 18140</a>
      <Link className="button small" href="/#courses" onClick={close}>Enroll Now <ArrowUpRight size={16}/></Link>
    </nav>
  </div>{open&&<button className="mobile-scrim" onClick={close} aria-label="Close navigation"/>}</header>;
}
