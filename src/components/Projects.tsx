import { ExternalLink, Github, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import healthcareKubernetesImage from '@/assets/healthcare-kubernetes.jpg';
import cryptographyFourqImage from '@/assets/cryptography-fourq.jpg';

const Projects = () => {
  const projects = [
    {
      title: 'Student Portfolio Hosting & Analytics Platform',
      description: 'A serverless portfolio platform built with React and AWS, featuring real-time visitor analytics, automated CI/CD pipelines, and comprehensive monitoring solutions.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center',
      technologies: ['React', 'AWS Lambda', 'DynamoDB', 'CloudWatch', 'S3', 'CloudFront', 'GitHub Actions'],
      features: [
        'Serverless architecture with AWS Lambda',
        'Real-time analytics dashboard',
        'Automated CI/CD with GitHub Actions',
        'Performance monitoring with CloudWatch'
      ],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Full Stack'
    },
    {
      title: 'Healthcare Data Management with Kubernetes',
      description: 'Scalable healthcare data processing system deployed on Amazon EKS with custom alerts, automated scaling, and secure data handling protocols.',
      image: healthcareKubernetesImage,
      technologies: ['Kubernetes', 'EKS', 'Docker', 'Prometheus', 'Grafana', 'PostgreSQL', 'Helm'],
      features: [
        'EKS cluster with auto-scaling',
        'Custom health monitoring alerts',
        'Secure data encryption',
        'Automated backup strategies'
      ],
      githubUrl: '#',
      liveUrl: '#',
      category: 'DevOps'
    },
    {
      title: 'Event Management Serverless Solution',
      description: 'Highly scalable event management platform using AWS serverless technologies, handling thousands of concurrent users with real-time updates.',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop&crop=center',
      technologies: ['AWS Lambda', 'DynamoDB', 'API Gateway', 'SQS', 'SNS', 'CloudFormation'],
      features: [
        'Serverless microservices architecture',
        'Real-time event notifications',
        'Auto-scaling based on demand',
        'Cost-optimized infrastructure'
      ],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Cloud'
    },
    {
      title: 'AWS Migration Project for E-Commerce',
      description: 'Comprehensive migration of traditional e-commerce infrastructure to AWS cloud, improving scalability by 300% and reducing costs by 40%.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center',
      technologies: ['AWS EC2', 'RDS', 'ElastiCache', 'CloudFront', 'Load Balancer', 'Terraform'],
      features: [
        'Zero-downtime migration strategy',
        'Performance optimization',
        'Improved scalability and reliability'
      ],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Migration'
    },
    {
      title: 'Elliptic Curve Cryptography Using FOURQ',
      description: 'Implementation of a secure cryptographic system using the FOURQ elliptic curve, optimized for high-performance computing environments.',
      image: cryptographyFourqImage,
      technologies: ['C', 'CUDA', 'Cryptography', 'GPU Computing', 'Performance Optimization'],
      features: [
        'High-performance FOURQ implementation',
        'GPU-accelerated computations',
        'Secure key management',
        'Optimized for parallel processing'
      ],
      githubUrl: '#',
      liveUrl: '#',
      category: 'Security'
    }
  ];

  const categories = ['All', 'Full Stack', 'DevOps', 'Cloud', 'Migration', 'Security'];
  
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Featured{' '}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing real-world DevOps and cloud engineering projects that demonstrate 
            expertise in automation, scalability, and modern infrastructure
          </p>
        </div>

        {/* Project Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-6 py-2 rounded-full border border-border hover:border-primary hover:text-primary transition-smooth"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-gradient rounded-2xl shadow-soft hover-lift overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-background/90 text-primary text-sm rounded-full font-medium">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-smooth">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {project.features.slice(0, 3).map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-gradient-to-r from-primary/10 to-primary-glow/10 text-primary text-xs rounded font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 hover:border-primary hover:text-primary"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 hero-gradient hover:shadow-medium"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Want to see more of my work? Check out my GitHub for additional projects and contributions.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="hover:border-primary hover:text-primary transition-smooth"
            onClick={() => window.open('https://github.com/gowthamr1312', '_blank')}
          >
            <Github className="h-5 w-5 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;