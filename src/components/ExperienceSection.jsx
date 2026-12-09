import './ExperienceSection.css'

function ExperienceSection() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-heading">
        <p className="section-label">Experience</p>
        <h2>Professional journey</h2>
      </div>

      <div className="experience-list">
        <article className="experience-card">
          <div className="experience-meta">
            <h3>Data Center Engineer — Dell Technologies, Norway</h3>
            <span>Dec 2026 – Present</span>
          </div>
          <ul>
            <li>Work on-site as a data center engineer, supporting server, storage and network infrastructure.</li>
            <li>Handle hands-on hardware operations, incident response and documentation in a production data center environment.</li>
            <li>Follow site standards and documented procedures to keep infrastructure reliable, well-labelled and traceable.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Founder & CTO — <a href="https://vev-kraft.no" target="_blank" rel="noreferrer">VevKraft</a>, Oslo</h3>
            <span>Oct 2026 – Present</span>
          </div>
          <ul>
            <li>Founded VevKraft, an Oslo-based software consultancy specialising in accessibility and applied AI for small and medium-sized businesses.</li>
            <li>Lead all technical work: architecture, development, cloud infrastructure, AI integration, accessibility conformance, testing and deployment.</li>
            <li>Advise clients on practical AI adoption and accessible design, turning business needs into secure, maintainable solutions.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Data Center Engineer — AA Consultant Group, Norway</h3>
            <span>Nov 2025 – Nov 2026</span>
          </div>
          <ul>
            <li>Racked and stacked servers, storage and network equipment according to site standards and documented layouts.</li>
            <li>Installed and maintained structured copper and fibre cabling, including patching and labelling.</li>
            <li>Diagnosed and replaced failed hardware components (disks, power supplies, memory) and managed vendor RMAs.</li>
            <li>Responded to monitoring alerts and tickets as on-site remote hands, troubleshooting incidents and documenting every resolution.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>IT Network Freelancer — Nordic Digi Solutions, Norway</h3>
            <span>Jul 2025 – Oct 2025 · Freelance</span>
          </div>
          <ul>
            <li>Installed and configured network equipment, including switches, routers, firewalls and Wi-Fi access points.</li>
            <li>Diagnosed and resolved connectivity, DNS/DHCP and performance issues for users and office networks.</li>
            <li>Monitored network health, handled support tickets and documented network layouts and configurations.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Freelance IT Support — Self-employed, Oslo</h3>
            <span>Aug 2022 – Jul 2025 · Part-time</span>
          </div>
          <ul>
            <li>Delivered first- and second-line support for small businesses and private clients alongside full-time master's studies, both on-site in the Oslo area and remotely.</li>
            <li>Troubleshot hardware, software and connectivity issues on Windows, macOS and mobile devices, including printers, Wi-Fi and office networks.</li>
            <li>Installed and configured operating systems, applications, email and backups; set up new devices and migrated user data.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Service Employee (Servicemedarbeider) — Fly Chicken, Oslo</h3>
            <span>Oct 2022 – Aug 2026 · Part-time</span>
          </div>
          <ul>
            <li>Customer service role in a fast-paced, communication-centric environment — handling orders, resolving customer needs directly, and keeping service flow running under shifting priorities.</li>
            <li>Strengthened communication and teamwork skills through daily collaboration in a busy team.</li>
            <li>Kept service quality consistent during peak hours by coordinating closely with colleagues.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Web Programmer — Money Guard Ltd., Bangladesh</h3>
            <span>Jan 2022 – Jun 2022</span>
          </div>
          <ul>
            <li>Built and maintained features for a cloud-integrated financial application, improving user engagement by 20% through data-driven iteration.</li>
            <li>Designed and integrated RESTful APIs supporting scalable business data processing and client-server communication.</li>
            <li>Participated in agile sprints and CI/CD pipelines to maintain code quality and enable continuous delivery.</li>
          </ul>
        </article>

        <article className="experience-card">
          <div className="experience-meta">
            <h3>Junior Software Engineer — Infosystem Solutions Limited, Bangladesh</h3>
            <span>Jun 2020 – Sep 2021</span>
          </div>
          <ul>
            <li>Researched, designed, implemented and maintained software programs, and tested and evaluated new ones.</li>
            <li>Wrote and implemented efficient code, and maintained and upgraded existing systems.</li>
            <li>Maintained and updated websites, worked with graphics and other designers, and monitored website traffic.</li>
            <li>Trained users and collected customer evaluations.</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default ExperienceSection
