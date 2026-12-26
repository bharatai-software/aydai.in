import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';

const channels=[
  {label:'LinkedIn',href:'https://www.linkedin.com/',kind:'linkedin',icon:<Linkedin size={19}/>},
  {label:'X',href:'https://x.com/',kind:'x',icon:<Image src="/images/X social logo.png" alt="" width={30} height={30}/>},
  {label:'YouTube',href:'https://www.youtube.com/channel/UCF0yg4gHPza0-KHLfLtGxew',kind:'youtube',icon:<Youtube size={21}/>},
  {label:'Instagram',href:'https://www.instagram.com/',kind:'instagram',icon:<Instagram size={19}/>},
  {label:'Facebook',href:'https://www.facebook.com/',kind:'facebook',icon:<Facebook size={19}/>},
  {label:'WhatsApp',href:'https://wa.me/916202018140',kind:'whatsapp',icon:<Image src="/images/WhatsApp logo.png" alt="" width={34} height={34}/>},
];

export default function SocialRail(){return <aside className="social-rail" aria-label="Connect with AYD AI">{channels.map(({label,href,kind,icon})=><a key={kind} className={`social-button ${kind}`} href={href} aria-label={label} title={label} target={['youtube','linkedin','x','instagram','facebook','whatsapp'].includes(kind)?'_blank':undefined} rel={['youtube','linkedin','x','instagram','facebook','whatsapp'].includes(kind)?'noreferrer':undefined}>{icon}</a>)}</aside>}
