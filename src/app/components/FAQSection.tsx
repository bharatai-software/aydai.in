type FAQItem = { question: string; answer: string };

type FAQSectionProps = {
  title: string;
  intro: string;
  items: FAQItem[];
};

export default function FAQSection({ title, intro, items }: FAQSectionProps) {
  return <section id="faq" className="section wrap faq-section">
    <div className="faq-title">
      <div className="eyebrow">FREQUENTLY ASKED QUESTIONS</div>
      <h2>{title}</h2>
      <p>{intro}</p>
    </div>
    <div className="faq-list">
      {items.map(({ question, answer }, index) => <details key={question}>
        <summary><span className="faq-num">{String(index + 1).padStart(2, '0')}</span>{question}<b>＋</b></summary>
        <p>{answer}</p>
      </details>)}
    </div>
  </section>;
}
