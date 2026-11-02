import '../styles/Projects.css';

const featured = {
  tag: 'Lead Project',
  name: 'Sort Talent',
  desc: 'A recruiting tool that ranks candidates without filtering anyone out. Built in response to a pipeline of thousands of applicants, it surfaces the strongest profiles first while keeping every candidate visible. Built with TDD — every business rule validated before any code shipped.',
  stack: ['Python', 'Flask', 'Claude API', 'Greenhouse'],
};

const projects = [
  {
    tag: 'In Progress',
    name: 'Resume Ranker',
    desc: 'An AI-powered resume ranking tool designed for Greenhouse integration. Evaluates candidate depth and experience quality against a job description, scores JD fit, and writes results back to each candidate\'s profile.',
    stack: ['Python', 'React', 'Greenhouse API'],
  },
  {
    tag: 'Workflow Tool',
    name: 'Interview Coordination Tool',
    desc: 'Transformed complex Outlook availability across a senior leadership team into a visual scheduling decision board. Reduced interview coordination from days to hours. Built to inform decisions, not make them.',
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    tag: 'MBA · Babson FutureLab',
    name: 'Synthesis Agent',
    desc: 'A three-agent AI pipeline that turns qualitative interview notes into clusters, insights, and How Might We questions. Built for a Per Scholas research partnership at Babson. Human approval gates between every step — guardrails enforced in code, not just in the prompt.',
    stack: ['Python', 'Claude API'],
  },
];

export default function Projects() {
  return (
    <section className="section projects on-dark" id="projects" aria-labelledby="projects-title">
      <div className="section-inner">
        <div className="section-head">
          <p className="section-label">AI Projects</p>
          <h2 className="section-title" id="projects-title">Building the tools.</h2>
          <p className="section-intro">I use Claude, Python, and Flask to build recruiting workflows and tools that help experienced recruiters make better decisions faster.</p>
        </div>
        <article className="project-featured">
          <div className="project-featured-text">
            <div className="project-tag">{featured.tag}</div>
            <h3 className="project-name">{featured.name}</h3>
            <p className="project-desc">{featured.desc}</p>
            <div className="project-stack">
              {featured.stack.map((s) => (
                <span className="stack-tag" key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="project-featured-media">
            <div className="project-placeholder">Screenshot coming soon</div>
          </div>
        </article>
        <div className="projects-grid">
          {projects.map((p) => (
            <article className="project-card" key={p.name}>
              <div className="project-tag">{p.tag}</div>
              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => (
                  <span className="stack-tag" key={s}>{s}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
