import Link from 'next/link';

export default function FooterMenuContent({onNavigate}:{onNavigate:()=>void}) {
  return <div className="site-menu-content">
    <nav className="site-menu-links" aria-label="Website pages">
      <Link href="/about" onClick={onNavigate}>About Us</Link>
      <Link href="/mission" onClick={onNavigate}>Our Mission</Link>
      <Link href="/blogs" onClick={onNavigate}>Blogs</Link>
      <Link href="/webinars" onClick={onNavigate}>Webinars</Link>
      <Link href="/privacy" onClick={onNavigate}>Privacy Policy</Link>
      <Link href="/terms" onClick={onNavigate}>Terms and Conditions</Link>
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
    </div>
    <p className="site-menu-copyright">Copyright © 2022 <Link href="/" onClick={onNavigate}>AYD AI</Link> | All rights reserved</p>
  </div>;
}
