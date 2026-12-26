import type { Metadata } from 'next';
import './globals.css';
import Header from './ui/Header';
import Footer from './ui/Footer';
import StickyFooterNav from '../components/sticky-footer/StickyFooterNav';
import SocialRail from './ui/SocialRail';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = { title: 'AYD AI | AI Automation & Training Company', description: 'Learn practical AI, automate work and build real projects with AYD AI. Founded by Ankit Yadav.', metadataBase: new URL('https://aydai.in') };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><Header/><main>{children}</main><Footer/><StickyFooterNav/><SocialRail/><Analytics/></body></html>; }
