import { GraduationCap, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            About{' '}
            <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
              Me
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate about automation, cloud infrastructure, and building scalable DevOps solutions
            that drive innovation and efficiency.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-lg">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">My Passion</h3>
                  <p className="text-muted-foreground">
                    I'm driven by the challenge of automating complex infrastructure and creating
                    seamless CI/CD pipelines that enable teams to deploy with confidence. Cloud
                    technologies fascinate me because they offer infinite possibilities for
                    scalability and innovation.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-lg">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Career Goals</h3>
                  <p className="text-muted-foreground">
                    My goal is to become a leading DevOps/Cloud Engineer who designs and implements
                    robust, secure, and scalable infrastructure solutions. I aim to help organizations
                    achieve faster deployment cycles while maintaining high reliability and security standards.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-center mb-8">Education</h3>
            
            <div className="space-y-6">
              <div className="card-gradient p-6 rounded-2xl shadow-soft hover-lift">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold">Bachelor of Engineering</h4>
                    <p className="text-primary font-medium">Computer Science</p>
                    <p className="text-muted-foreground">MVJ College Of Engineering</p>
                    <p className="text-sm text-muted-foreground">Dec 2020 – Jun 2024 | Bengaluru, Karnataka</p>
                  </div>
                </div>
              </div>

              <div className="card-gradient p-6 rounded-2xl shadow-soft hover-lift">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-lg">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold">Pre-University</h4>
                    <p className="text-primary font-medium">Computer Science (PCMC)</p>
                    <p className="text-muted-foreground">New Horizon PU College</p>
                    <p className="text-sm text-muted-foreground">June 2018 – March 2020 | Bengaluru, Karnataka</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;