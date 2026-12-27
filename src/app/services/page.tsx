import Link from 'next/link';
import { ArrowUpRight, Bot, Braces, Building2, ChartNoAxesCombined, Workflow, GraduationCap, Smartphone, Globe2, Database, WandSparkles, MessageSquareText } from 'lucide-react';
import FAQSection from '../components/FAQSection';

const services = [
  { icon: Workflow, type: 'CORE SERVICE', name: 'AI automation & workflows', text: 'Connect the tools your team already uses, reduce repetitive work and create dependable workflows for day-to-day operations.', bullets: ['Workflow discovery & process mapping', 'n8n and business-tool integrations', 'Lead, email and document automation'] },
  { icon: Globe2, type: 'CORE SERVICE', name: 'Website development', text: 'Fast, responsive websites and web products that clearly communicate your offer and make it easy for customers to take action.', bullets: ['Business websites and landing pages', 'Next.js and modern web applications', 'SEO-ready, mobile-first experiences'] },
  { icon: Smartphone, type: 'CORE SERVICE', name: 'App development', text: 'Useful mobile and web apps planned around real users, business workflows and measurable product goals.', bullets: ['Product planning and UI implementation', 'Cross-platform mobile applications', 'APIs, dashboards and integrations'] },
  { icon: Bot, type: 'CORE SERVICE', name: 'AI chatbot development', text: 'Conversational assistants that answer common questions, guide customers and connect to your services and business processes.', bullets: ['Website and support assistants', 'Knowledge-base grounded responses', 'Lead capture and workflow handoff'] },
  { icon: Braces, type: 'AI & SOFTWARE', name: 'AI product and app integration', text: 'Add practical AI capabilities to existing apps and products, with a clear focus on the task and user experience.', bullets: ['AI features and API integration', 'Document and content workflows', 'Human review and useful guardrails'] },
  { icon: Database, type: 'AI & SOFTWARE', name: 'CRM and business systems', text: 'Make customer information, lead follow-ups and internal operations easier to manage with connected systems.', bullets: ['CRM setup and customization', 'Lead pipelines and follow-ups', 'Forms, dashboards and data sync'] },
  { icon: WandSparkles, type: 'GROWTH', name: 'Digital marketing & content', text: 'Build a consistent, measurable digital presence with thoughtful campaigns and practical content operations.', bullets: ['Meta Ads and Google Ads', 'Social media planning and management', 'AI-assisted content workflows'] },
  { icon: GraduationCap, type: 'LEARNING', name: 'Corporate AI training', text: 'Hands-on workshops shaped around your team’s roles, tools and everyday work—not generic demonstrations.', bullets: ['Team workshops and use-case discovery', 'Practical, role-based exercises', 'Adoption guidance and follow-up'] },
  { icon: MessageSquareText, type: 'LEARNING', name: 'Personal AI training', text: 'One-to-one guidance for learners and professionals who want a practical plan matched to their goals.', bullets: ['Beginner to advanced learning paths', 'Project and portfolio guidance', 'Career and business mentoring'] },
  { icon: Building2, type: 'ADVISORY', name: 'Business growth guidance', text: 'Identify opportunities to improve customer journeys and operations using software, automation and AI.', bullets: ['Digital transformation roadmap', 'Process and tool recommendations', 'Implementation planning'] },
  { icon: ChartNoAxesCombined, type: 'ADVISORY', name: 'Career and project guidance', text: 'Get structured direction on the skills, projects and next steps that can move your technology career forward.', bullets: ['Personalized learning direction', 'Project planning and feedback', 'Career readiness support'] },
];

const faqs = [
  { question: 'What services does AYD AI provide?', answer: 'We work on AI automation, websites, apps, chatbots, business systems, digital marketing and practical AI training.' },
  { question: 'Can you tailor a solution to my business?', answer: 'Yes. We first understand your goals and current workflow, then recommend a suitable scope, tools and next steps.' },
  { question: 'How do I get a quote?', answer: 'Share your goals and requirements with us. We confirm the project scope and timeline before discussing a quote.' },
  { question: 'Can you improve tools or systems we already use?', answer: 'Often, yes. We review your existing tools and integrations first to determine a practical and compatible approach.' },
  { question: 'How do we get started?', answer: 'Use the project enquiry link to tell us what you want to build or improve, and our team will discuss the next step with you.' },
];

export const metadata = { title: 'Services | AYD AI', description: 'AI automation, web development, app development, AI chatbots and digital transformation services from AYD AI.' };

export default function ServicesPage() {
  return <div className="services-page">
    <section className="services-hero">
      <div className="services-hero-inner">
        <div className="services-kicker"><span/> AYD AI SOFTWARE + AUTOMATION STUDIO</div>
        <h1>We turn complex work<br/><em>into useful software.</em></h1>
        <p>From AI-powered automation to websites, apps and chatbots, we design and build digital solutions around the way your business actually works.</p>
        <div className="services-hero-actions"><a className="services-cta" href="https://wa.me/916202018140?text=Hi%20AYD%20AI%2C%20I%20would%20like%20to%20discuss%20a%20software%20or%20automation%20project.">Discuss a project <ArrowUpRight size={18}/></a><span>AI-first · practical · built for people</span></div>
        <div className="services-trio"><div><b>01</b><span>Understand the workflow</span></div><div><b>02</b><span>Design the right solution</span></div><div><b>03</b><span>Build, launch and improve</span></div></div>
      </div>
    </section>
    <section className="services-catalog">
      <div className="services-catalog-head"><div><div className="services-kicker dark"><span/> WHAT WE BUILD</div><h2>One partner for your<br/><em>next digital move.</em></h2></div><p>Choose a service to start with—or combine them into one connected solution. We’ll shape the scope together around your goals.</p></div>
      <div className="services-cards">{services.map((service, index) => { const Icon = service.icon; return <article className="studio-card" key={service.name}><div className="studio-card-top"><span className="studio-icon"><Icon size={21}/></span><span className="studio-type">{service.type}</span><span className="studio-number">{String(index + 1).padStart(2, '0')}</span></div><h3>{service.name}</h3><p>{service.text}</p><ul>{service.bullets.map(item => <li key={item}>{item}</li>)}</ul><a href={`https://wa.me/916202018140?text=${encodeURIComponent(`Hi AYD AI, I would like to discuss ${service.name}.`)}`}>Discuss this service <ArrowUpRight size={16}/></a></article> })}</div>
    </section>
    <section className="services-cta-band"><div><div className="services-kicker"><span/> HAVE A PROBLEM TO SOLVE?</div><h2>Let’s map the best<br/>way to build it.</h2><p>Tell us what’s slowing your team down or what you want to launch. We’ll help define a practical first step.</p></div><Link href="/chat" className="services-cta">Start a conversation <ArrowUpRight size={18}/></Link></section>
    <FAQSection title="Questions about our services?" intro="Learn how we scope and deliver practical technology solutions." items={faqs}/>
  </div>;
}
