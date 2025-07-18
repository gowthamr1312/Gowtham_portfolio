import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'DevOps Intern',
      company: 'YAHWEH Software Solution',
      period: 'Feb 2025 – May 2025',
      location: 'Remote',
      description: [
        'Designed and implemented CI/CD pipelines using Jenkins and GitHub Actions',
        'Managed AWS infrastructure including EC2, S3, RDS, and Lambda services',
        'Containerized applications using Docker and orchestrated with Kubernetes',
        'Implemented Infrastructure as Code (IaC) using Terraform and Ansible',
        'Set up monitoring and alerting systems with Prometheus and Grafana',
        'Applied secure DevOps practices including secret management and compliance'
      ],
      technologies: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'Prometheus', 'Grafana']
    },
    {
      title: 'CUDA Developer Intern',
      company: 'DRDO (LRDE)',
      period: 'July 2023 – Sept 2023',
      location: 'Bengaluru, Karnataka',
      description: [
        'Optimized computational tasks using CUDA programming for parallel processing',
        'Migrated complex MATLAB algorithms to C for better performance',
        'Achieved significant performance gains through GPU acceleration',
        'Collaborated with research teams on advanced computing projects',
        'Documented optimization strategies and performance improvements'
      ],
      technologies: ['CUDA', 'C', 'MATLAB', 'GPU Programming', 'Performance Optimization']
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Work{' '}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey in DevOps and cloud engineering, building expertise through hands-on experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary-glow"></div>

            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex items-center mb-16 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-2 lg:left-1/2 w-4 h-4 bg-gradient-to-r from-primary to-primary-glow rounded-full transform lg:-translate-x-1/2 shadow-medium"></div>

                {/* Content Card */}
                <div className={`ml-12 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="card-gradient p-8 rounded-2xl shadow-soft hover-lift">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="p-3 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-lg">
                        <Briefcase className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold">{exp.title}</h3>
                        <p className="text-primary font-semibold">{exp.company}</p>
                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-gradient-to-r from-primary/10 to-primary-glow/10 text-primary text-sm rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;