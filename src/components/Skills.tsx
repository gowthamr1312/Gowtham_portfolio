import { useEffect, useState } from 'react';
import { 
  Cloud, 
  Container, 
  Settings, 
  Monitor, 
  Code, 
  Database,
  Shield,
  Zap
} from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const skillCategories = [
    {
      title: 'DevOps Engineering',
      icon: Settings,
      skills: [
        { name: 'CI/CD Pipelines', level: 65 },
        { name: 'Jenkins', level: 60 },
        { name: 'GitHub Actions', level: 70 }
      ]
    },
    {
      title: 'Cloud Platforms',
      icon: Cloud,
      skills: [
        { name: 'AWS Services', level: 70 },
        { name: 'AWS Lambda', level: 65 },
        { name: 'EC2 & S3', level: 75 },
        { name: 'RDS & DynamoDB', level: 60 }
      ]
    },
    {
      title: 'Containerization',
      icon: Container,
      skills: [
        { name: 'Docker', level: 70 },
        { name: 'Kubernetes', level: 65 },
        { name: 'EKS', level: 50 },
        { name: 'Container Orchestration', level: 65 }
      ]
    },
    {
      title: 'Infrastructure as Code',
      icon: Code,
      skills: [
        { name: 'Terraform', level: 65 },
        { name: 'Ansible', level: 60 }
      ]
    },
    {
      title: 'Monitoring & Observability',
      icon: Monitor,
      skills: [
        { name: 'Prometheus', level: 65 },
        { name: 'Grafana', level: 60 },
        { name: 'CloudWatch', level: 70 }
      ]
    },
    {
      title: 'Programming & Scripting',
      icon: Zap,
      skills: [
        { name: 'Python', level: 75 },
        { name: 'Shell Scripting', level: 70 },
        { name: 'YAML', level: 70 },
        { name: 'Linux/Unix', level: 70 }
      ]
    },
    {
      title: 'Databases',
      icon: Database,
      skills: [
        { name: 'MySQL', level: 65 },
        { name: 'MongoDB', level: 60 },
        { name: 'DynamoDB', level: 65 }
      ]
    },
    {
      title: 'Security & Compliance',
      icon: Shield,
      skills: [
        { name: 'AWS IAM', level: 65 },
        { name: 'Secret Management', level: 60 },
        { name: 'Security Scanning', level: 55 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Skills &{' '}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive skill set spanning DevOps, cloud technologies, and modern infrastructure management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card-gradient p-6 rounded-2xl shadow-soft hover-lift">
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-full flex items-center justify-center">
                  <category.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className={`skill-progress ${isVisible ? 'animate-in' : ''}`}
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          animationDelay: `${(categoryIndex * 200) + (skillIndex * 100)}ms`
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Strengths */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8">Key Strengths</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Serverless Architecture Design',
              'Real-time Monitoring Solutions',
              'Workflow Optimization',
              'Secure Hybrid Cloud Setup'
            ].map((strength, index) => (
              <div
                key={index}
                className="text-center p-6 card-gradient rounded-xl shadow-soft hover-lift"
              >
                <div className="w-12 h-12 mx-auto mb-4 bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-gradient-to-br from-primary to-primary-glow rounded-full"></div>
                </div>
                <p className="font-medium">{strength}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;