import Image from 'next/image';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

const channels=[
  {label:'LinkedIn',href:'https://www.linkedin.com/',kind:'linkedin',icon:<Linkedin size={19}/>},
  {label:'Instagram',href:'https://www.instagram.com/',kind:'instagram',icon:<Instagram size={19}/>},
  {label:'Facebook',href:'https://www.facebook.com/',kind:'facebook',icon:<Facebook size={19}/>},
  {label:'Chat with AYD AI',href:'https://wa.me/916202018140',kind:'chatbot',icon:<Image src="/images/WhatsApp Image 2026-12-17 at 8.03.32 PM-Photoroom.png" alt="" width={30} height={30}/>},
];

export default function SocialRail(){return <aside className="social-rail" aria-label="Connect with AYD AI">{channels.map(({label,href,kind,icon})=><a key={kind} className={`social-button ${kind}`} href={href} aria-label={label} title={label} target={['linkedin','instagram','facebook'].includes(kind)?'_blank':undefined} rel={['linkedin','instagram','facebook'].includes(kind)?'noreferrer':undefined}>{icon}</a>)}</aside>}
