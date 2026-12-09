import './ProjectsSection.css'

const projects = [
  {
    title: 'Huldra — Crowdsourced Multimedia Feedback Framework',
    badge: "Master's thesis · University of Oslo & Simula",
    summary: 'Accessibility-first research tool for multimedia annotation studies.',
    bullets: [
      'Implemented accessibility validation features aligned with WCAG guidelines, improving survey reliability and user experience.',
      'Integrated multi-cloud storage (AWS S3, Firebase, Azure) to evaluate scalability, redundancy, and performance trade-offs for large-scale user studies.',
      'Built automated validation workflows and CI/CD pipelines; applied unit, integration, and end-to-end testing throughout.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Firebase', 'AWS S3', 'Azure', 'GitHub Actions'],
    github: 'https://github.com/simula/huldra',
    live: null,
  },
  {
    title: 'BeyondBook — WebAR Interactive Textbook',
    badge: 'Oslo Sprint Hackathon 2026',
    summary: 'Point a phone at a printed textbook page and an interactive 3D model appears on top of it.',
    bullets: [
      'Built a WebAR experience with MindAR and Three.js: a beating 3D heart and a tappable brain appear over printed pages and stay on screen when the camera moves away.',
      'Added learning tools such as tap-to-learn part descriptions, colour-coded blood flow, explode view and a live CT-scan slicer across three planes.',
      'Wrote an in-browser tracking-target compiler, so new textbook pages and 3D models can be added without changing core code.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Three.js', 'MindAR', 'WebAR'],
    github: 'https://github.com/RizveOve/beyond_book',
    live: 'https://beyondbooks.no',
  },
  {
    title: 'BorrowHood — Neighbourhood Lending Platform',
    badge: 'AWS re/Start portfolio project',
    summary: 'Neighbours lend and borrow tools instead of buying them, built for apartment buildings, housing cooperatives and student housing.',
    bullets: [
      'Built a full-stack lending app with shared catalogues, loan approvals, double-booking protection, return reminders and private messaging between neighbours.',
      'Designed the AWS deployment: private S3 photo storage, an SNS → SQS → SES email pipeline and EBS-backed SQLite, with an English/Norwegian interface.',
      'Added optional Claude-powered features: listing an item from a photo, a "describe the job" search and a dugnad (community work day) planner.',
    ],
    tech: ['Node.js', 'Express', 'EJS', 'SQLite', 'AWS S3', 'AWS SES', 'SNS/SQS', 'Claude API'],
    github: 'https://github.com/RizveOve/borrowhood',
    live: 'https://borrowhood.no',
  },
  {
    title: 'Team Green — AI for Reducing Food Waste',
    badge: 'AI for Good Hackathon Norway 2026',
    summary: 'Explainable bake planning that helps a small bakery cut food waste. "AI suggests. You decide."',
    bullets: [
      'Team entry for the AI for Reducing Food Waste challenge at the AI for Good Hackathon Norway 2026 (19 October 2026, BI Oslo).',
      'Covered demand forecasting, owner-approved bake quantities, use-by tracking with discounts, giveaway bags and end-of-day redistribution rules.',
      'Added a four-week backtest against a naive baseline showing waste, CO₂e saved and stockouts; runs fully in the browser with synthetic data.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/RizveOve/teamGreen',
    live: null,
  },
  {
    title: 'VevAudit — Automated WCAG 2.2 Accessibility Auditor',
    summary: 'Scans websites in a real browser and reports accessibility issues with fixes, as a dashboard and downloadable reports.',
    bullets: [
      'Built a scanner using Playwright and axe-core that tests rendered pages against WCAG 2.2 A and AA, with polite multi-page and full-site crawling.',
      'Produces annotated screenshots, contrast measurements and curated fixes, and exports branded PDF, standalone HTML and JSON reports.',
      'Separates automated issues, needs-review items and a manual checklist; hardened with SSRF protection, rate limiting and security headers.',
    ],
    tech: ['Python', 'FastAPI', 'Playwright', 'axe-core', 'SQLite', 'Docker', 'GitHub Actions'],
    github: 'https://github.com/RizveOve/vev-audit',
    live: null,
  },
  {
    title: 'OrderF — Modern Restaurant Ordering System',
    summary: 'Mobile-first ordering platform with live kitchen and customer workflows.',
    bullets: [
      'Built a mobile-first, real-time ordering system with Firebase-backed live order status updates for customers and kitchen staff.',
      'Developed a full admin suite including a live order dashboard, dynamic menu management, and QR code generation for table-based ordering across multiple locations.',
      'Deployed a production-ready Next.js app with environment-based configuration for seamless hosting on Netlify and Vercel.',
    ],
    tech: ['Next.js', 'React', 'Firebase', 'CSS3', 'QRCode'],
    github: 'https://github.com/RizveOve/OrderF',
    live: 'https://orderf.netlify.app',
  },
  {
    title: 'Hammer Hub — AI-Powered Drone Inspection Platform',
    summary: 'Interactive inspection workspace for AI-assisted defect review.',
    bullets: [
      'Designed an AI-assisted drone inspection viewer with SVG-based defect annotation overlays, simulating automated facade and roof defect detection.',
      'Built interactive statistics dashboards and PDF-style inspection reports to turn raw defect data into actionable insights.',
      'Implemented a mission planner with six configurable flight types plus share/collaboration views for team-based inspection review.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts'],
    github: 'https://github.com/RizveOve/hammer-hub',
    live: null,
  },
  {
    title: 'Retail Monitoring & Analytics with Splunk',
    summary: 'Synthetic retail observability and incident analysis workflow.',
    bullets: [
      'Engineered a synthetic log-generation pipeline in Python simulating a 20-store retail chain across orders, payments, inventory, API performance, security, and POS devices.',
      'Authored 8 production-grade SPL queries and 5 alert runbooks to detect real operational issues such as payment failure spikes, slow APIs, and brute-force login attempts.',
      'Designed 3 role-specific Splunk dashboards (operations, engineering, security) to translate raw log data into business-level insights.',
    ],
    tech: ['Splunk Enterprise', 'Python', 'SPL', 'JSON'],
    github: 'https://github.com/RizveOve/retail-monitoring-analytics-splunk',
    live: null,
  },
  {
    title: 'Metflix — Streaming Platform UI',
    summary: 'Netflix-inspired streaming experience with live content feeds.',
    bullets: [
      'Built a Netflix-style streaming interface in React, integrating the TMDB API to dynamically fetch trending, top-rated, and categorized movie content.',
      'Implemented a responsive hero banner and horizontally scrollable content rows to replicate a modern streaming browsing experience.',
      'Developed a login/sign-up authentication interface with React Router-driven navigation.',
    ],
    tech: ['React', 'React Router', 'Axios', 'CSS3', 'TMDB API'],
    github: 'https://github.com/RizveOve/Metflix',
    live: 'https://metfli.netlify.app/',
  },
]

function ProjectsSection() {
  return (
    <section className="projects-section" id="projects">
      <div className="section-heading">
        <p className="section-label">Projects</p>
        <h2>Things I've built</h2>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-meta">
              <h3>{project.title}</h3>
              {project.badge ? <p className="project-badge">{project.badge}</p> : null}
              <p className="project-summary">{project.summary}</p>
            </div>
            <ul>
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="tech-row">
              {project.tech.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="project-actions">
              <a className="project-link github-link" href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {project.live ? (
                <a className="project-link live-link" href={project.live} target="_blank" rel="noreferrer">
                  Live demo
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsSection
