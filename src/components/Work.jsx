import '../styles/Work.css';

const caseStudies = [
  {
    company: 'Brooklyn Sports & Entertainment',
    year: '2026 · Present',
    title: 'Building an AI & Digital recruiting function from scratch',
    body: 'Contracted to own the full search process across AI, Analytics, and Basketball Operations — job scoping, sourcing, ATS configuration, interview design, and offer negotiation. Developed a targeted evaluation methodology for a 4,000+ applicant AI Engineer pipeline, prioritizing technical depth and career trajectory over keyword matching.',
    outcomes: [
      { num: '80%', label: 'of submitted candidates advanced past first-round screening' },
      { num: '4K+', label: 'applicant pipeline managed' },
    ],
  },
  {
    company: 'MassMutual',
    year: '2018 – 2024',
    title: 'Embedded talent partner for a startup inside an enterprise',
    body: "Sole talent partner for MassMutual's newly created Digital Experience organization — a startup within the enterprise anchoring a multi-year digital transformation. Evolved the engagement from requisition execution into a strategic advisory role, influencing hiring decisions and workforce planning during executive huddles. Selected to lead talent integration for three acquired technology companies.",
    outcomes: [
      { num: '95%', label: 'offer acceptance rate' },
      { num: '$1M+', label: 'agency fees eliminated' },
    ],
  },
  {
    company: 'Liberty Mutual',
    year: '2016',
    title: 'MSP program operations and process redesign',
    body: 'Managed a $40M MSP program overseeing 30+ staffing supplier relationships nationwide. Resolved $1M+ in outstanding purchase orders by identifying procurement inefficiencies and streamlining processes. Expanded the national IT staffing footprint and established trusted partnerships with IT leadership.',
    outcomes: [
      { num: '$40M', label: 'MSP program managed' },
      { num: '$1M+', label: 'outstanding POs resolved' },
    ],
  },
];

export default function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="section-inner">
        <div className="section-head">
          <p className="section-label">Work</p>
          <h2 className="section-title" id="work-title">Where I&rsquo;ve made a difference.</h2>
        </div>
        <div className="case-list">
          {caseStudies.map((c) => (
            <article className="case-item" key={c.company}>
              <div>
                <div className="case-company">{c.company}</div>
                <div className="case-year">{c.year}</div>
              </div>
              <div>
                <h3 className="case-title">{c.title}</h3>
                <p className="case-body">{c.body}</p>
              </div>
              <div className="case-outcomes">
                {c.outcomes.map((o) => (
                  <div className="outcome" key={o.label}>
                    <div className="outcome-num">{o.num}</div>
                    <div className="outcome-label">{o.label}</div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
