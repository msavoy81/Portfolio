import '../styles/About.css';

const details = [
  {
    label: 'Specialty',
    value: 'Technical talent strategy, workforce planning, hiring infrastructure, AI-powered recruiting workflows',
  },
  {
    label: 'Engagement types',
    value: 'Fractional talent leadership · Consulting · Contract recruiting',
  },
  {
    label: 'Education',
    value: (
      <><strong>MBA Candidate</strong> · AI &amp; Consulting · Babson College, F.W. Olin Graduate School of Business · Expected 2027</>
    ),
  },
  {
    label: 'Based in',
    value: 'Boston, MA · Open to travel',
  },
];

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="section-inner">
        <div className="section-head">
          <p className="section-label">About Me</p>
          <h2 className="section-title" id="about-title">Where talent and strategy meet to produce exceptional delivery and results.</h2>
        </div>
        <div className="about-grid">
          <div className="about-body">
            <p>Most recruiters take a job description and run. I help shape it. After 20 years placing engineers, product leaders, and technical specialists at companies in the middle of building something new, I understand these roles well enough to push back on requirements, recalibrate what &ldquo;good&rdquo; looks like, and find people the standard process misses.</p>
            <p>My career has taken me from staffing to enterprise talent partnership at MassMutual — where I was embedded inside a newly created Digital Experience org during a multi-year transformation — to building AI and digital recruiting functions from scratch at Brooklyn Sports &amp; Entertainment.</p>
            <p>I&rsquo;m now building AI-powered recruiting tools and workflows to make the whole process faster and more auditable, supported by an MBA in AI and Consulting at Babson&rsquo;s F.W. Olin Graduate School of Business.</p>
          </div>
          <div className="about-details">
            {details.map((d) => (
              <div className="detail-block" key={d.label}>
                <div className="detail-label">{d.label}</div>
                <div className="detail-value">{d.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
