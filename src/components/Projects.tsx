const Projects = () => {
  const projects = [
    {
      number: '01',
      title: 'Azure Landing Zone Migration',
      description: 'Migrated on-premises applications with reusable OpenTofu modules, reducing downtime and preserving all application data.',
      tags: ['Azure', 'OpenTofu', 'Cloud Migration'],
      result: '40% less migration downtime'
    },
    {
      number: '02',
      title: 'Multi-Cloud FinOps Automation',
      description: 'Built Python and GitHub Actions workflows for AWS and Azure cost tracking, reporting, tagging, and budget visibility.',
      tags: ['Python', 'GitHub Actions', 'AWS', 'Azure'],
      result: '15+ hours saved weekly'
    },
    {
      number: '03',
      title: 'DevSecOps Delivery Pipeline',
      description: 'Strengthened automated builds and deployments with Jenkins, GitHub Actions, SonarQube, and security-focused automation.',
      tags: ['Jenkins', 'SonarQube', 'GitHub Actions', 'DevSecOps'],
      result: 'Faster and safer releases'
    }
  ];

  return (
    <section id="projects" className="section-shell border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <p className="section-kicker">Projects & Work</p>
        <h2 className="section-title mb-12">Selected<br />deliverables.</h2>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((project) => (
            <article key={project.number} className="project-row">
              <span className="text-sm text-slate-600">{project.number}</span>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-slate-400 leading-relaxed max-w-2xl">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tags.map((tag) => <span key={tag} className="tech-chip">{tag}</span>)}
                </div>
              </div>
              <p className="text-cyan-400 text-sm font-medium lg:text-right">{project.result}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
