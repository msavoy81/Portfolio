import '../styles/Projects.css';

const featured = {
  tag: 'Highlighted Project',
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
    githubUrl: 'https://github.com/msavoy81/resume-ranker',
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
    githubUrl: 'https://github.com/msavoy81/hcd-synthesis-agent',
  },
];

export default function Projects() {
  return (
    <section className="projects on-dark" id="projects" aria-labelledby="projects-title">
      <header className="projects-banner">
        <div className="projects-banner-inner">
          <div className="projects-banner-bar"></div>
          <h2 className="projects-banner-title" id="projects-title">Recruiting tools built for recruiters, by a recruiter.</h2>
          <p className="projects-banner-sub">Every tool starts with a real problem in the recruiting process. My approach is to turn those challenges into practical, AI-powered solutions that eliminate bottlenecks, automate repetitive work, and help talent teams operate smarter, faster, and more effectively — without losing the human judgment that makes great recruiting possible.</p>
        </div>
      </header>
      <div className="projects-body">
      <div className="section-inner">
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
          <a href="https://github.com/msavoy81/sort-talent" target="_blank" rel="noopener noreferrer" className="project-github-link">
            View on GitHub →
          </a>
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
              {p.githubUrl && (
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="project-github-link">
                  View on GitHub →
                </a>
              )}
            </article>
          ))}
        </div>
      </div></div>
    </section>
  );
}
