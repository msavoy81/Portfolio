import '../styles/Projects.css';

const projects = [
  {
    tag: 'Lead project',
    name: 'Sort Talent',
    desc: 'A recruiting tool that ranks candidates without filtering anyone out. Built in response to a 4,456-applicant AI Engineer pipeline. Every candidate stays visible — the strongest profiles surface first, and uncertainty is flagged for the recruiter to decide.',
    stack: ['Python', 'Flask', 'Claude API', 'Greenhouse API', '342 tests'],
  },
  {
    tag: 'Interview tooling',
    name: 'Interview Panel Scheduler',
    desc: 'A mobile-first availability entry tool paired with a desktop coordination view for scheduling interview panels. Built to replace the back-and-forth of coordinating across hiring teams at Brooklyn Sports & Entertainment.',
    stack: ['Python', 'Pillow', 'Playwright', 'Outlook integration'],
  },
  {
    tag: 'MBA · Babson FutureLab',
    name: 'HCD Synthesis Agent',
    desc: 'A three-agent AI pipeline that turns qualitative interview notes into clusters, insights, and How Might We questions. Built for Per Scholas, a national non-profit providing tuition-free tech training to underserved communities. Human approval gates between every step.',
    stack: ['Python', 'Claude API', 'Multi-agent', 'Per Scholas'],
  },
  {
    tag: 'In progress',
    name: 'Resume Ranker',
    desc: 'An AI-powered tool that evaluates candidate depth and experience quality rather than keyword count. Transparent outputs let recruiters inspect and challenge the reasoning behind every ranking.',
    stack: ['Python', 'Flask', 'Claude API'],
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
