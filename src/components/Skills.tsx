const Skills = () => {
  const skillGroups = [
    ['Cloud', 'AWS', 'Azure', 'Cloud FinOps', 'Cloud Migration'],
    ['Infrastructure', 'Terraform', 'OpenTofu', 'Ansible', 'Infrastructure as Code'],
    ['Containers', 'Docker', 'Kubernetes', 'EKS', 'Container Orchestration'],
    ['CI/CD', 'Jenkins', 'GitHub Actions', 'Git', 'SonarQube', 'DevSecOps'],
    ['Observability', 'Prometheus', 'Grafana', 'OpenTelemetry', 'CloudWatch'],
    ['Programming', 'Python', 'Bash', 'SQL', 'Linux', 'YAML'],
    ['Data', 'AWS RDS', 'Snowflake', 'SQL'],
    ['Operations', 'Resource Tagging', 'Cost Optimization', 'Incident Response']
  ];

  return (
    <section id="skills" className="section-shell border-t border-white/10">
      <div className="container mx-auto max-w-6xl">
        <p className="section-kicker">Skills</p>
        <h2 className="section-title mb-12">My technical<br />toolbox.</h2>
        <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-2xl overflow-hidden">
          {skillGroups.map(([category, ...skills]) => (
            <div key={category} className="bg-[#0d1017] p-7 md:p-8">
              <h3 className="text-cyan-400 text-sm font-semibold uppercase tracking-[0.18em] mb-5">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="skill-chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
