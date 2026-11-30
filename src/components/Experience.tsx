const Experience = () => (
  <section id="experience" className="section-shell border-t border-white/10">
    <div className="container mx-auto max-w-6xl">
      <p className="section-kicker">Experience</p>
      <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-12">
        <div>
          <h2 className="section-title">Where I<br />worked.</h2>
          <p className="mt-6 text-slate-500">Sep 2025 – Sep 2026</p>
        </div>

        <article className="border-t border-white/15 pt-7">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold text-white">Cloud Security Engineer</h3>
              <p className="text-cyan-400 mt-2">Fidelity Investments</p>
            </div>
            <span className="text-sm text-slate-500">Bengaluru, India</span>
          </div>

          <ul className="space-y-5">
            {[
              'Migrated on-premises applications to Azure Landing Zones using OpenTofu modules, preserving data and reducing migration downtime by 40%.',
              'Standardized multi-cloud infrastructure, reducing configuration drift and accelerating engineering onboarding by 30%.',
              'Automated AWS and Azure cost reporting with Python and GitHub Actions, removing 15+ hours of manual effort weekly.',
              'Reduced cloud expenditure by approximately 20% and idle expenditure by 18% through tagging, dashboards, and right-sizing.',
              'Managed AWS RDS operations and strengthened CI/CD security with Jenkins, GitHub Actions, and SonarQube.'
            ].map((item) => (
              <li key={item} className="experience-item">{item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2 mt-8">
            {['AWS', 'Azure', 'OpenTofu', 'Kubernetes', 'Python', 'Jenkins', 'GitHub Actions', 'SonarQube'].map((skill) => (
              <span key={skill} className="tech-chip">{skill}</span>
            ))}
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default Experience;
