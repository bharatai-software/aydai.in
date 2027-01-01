import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function FooterMenuContent({onNavigate}:{onNavigate:()=>void}) {
  return <div className="site-menu-content">
    <nav className="site-menu-links" aria-label="Website pages">
      <Link href="/" onClick={onNavigate}>Home</Link>
      <Link href="/about" onClick={onNavigate}>About Us</Link>
      <Link href="/mission" onClick={onNavigate}>Our Mission</Link>
      <Link href="/blogs" onClick={onNavigate}>Blogs</Link>
      <Link href="/webinars" onClick={onNavigate}>Webinars</Link>
    </nav>
    <div className="site-menu-contact">
      <h2>Get in touch</h2>
      <a href="tel:+916202018140" onClick={onNavigate}>
        <span>Mobile</span>
        <b>+91 62020 18140</b>
      </a>
      <a href="mailto:ankit@aydai.in" onClick={onNavigate}>
        <span>Email</span>
        <b>ankit@aydai.in</b>
      </a>
      <div className="site-menu-address">
        <span>Address</span>
        <address>Rajendra Place, ORN, Karol Bagh, New Delhi</address>
      </div>
      <nav className="site-menu-social" aria-label="Social media">
        <a href="https://www.linkedin.com/in/ankit-aydai/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noreferrer" onClick={onNavigate}><Linkedin size={17} aria-hidden="true"/></a>
        <a href="https://x.com/" aria-label="X" title="X" target="_blank" rel="noreferrer" onClick={onNavigate}><Image src="/images/X social logo.png" alt="" width={17} height={17}/></a>
        <a href="https://www.youtube.com/channel/UCF0yg4gHPza0-KHLfLtGxew" aria-label="YouTube" title="YouTube" target="_blank" rel="noreferrer" onClick={onNavigate}><Youtube size={17} aria-hidden="true"/></a>
        <a href="https://www.instagram.com/ankit082yadav" aria-label="Instagram" title="Instagram" target="_blank" rel="noreferrer" onClick={onNavigate}><Instagram size={17} aria-hidden="true"/></a>
        <a href="https://www.facebook.com/aydai.in" aria-label="Facebook" title="Facebook" target="_blank" rel="noreferrer" onClick={onNavigate}><Facebook size={17} aria-hidden="true"/></a>
        <a href="https://wa.me/916202018140" aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noreferrer" onClick={onNavigate}><Image src="/images/WhatsApp logo.png" alt="" width={17} height={17}/></a>
      </nav>
    </div>
    <p className="site-menu-copyright">
      <span className="site-menu-legal-links">
        <Link href="/privacy" onClick={onNavigate}>Privacy Policy</Link>
        <Link href="/terms" onClick={onNavigate}>Terms and Conditions</Link>
      </span>
      <span>Copyright © 2022 <Link href="/" onClick={onNavigate}>AYD AI</Link> | All rights reserved</span>
    </p>
  </div>;
}
