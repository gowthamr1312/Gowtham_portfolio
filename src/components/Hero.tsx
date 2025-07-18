import { ChevronDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileImage from '@/assets/profile-image.jpg';

const Hero = () => {
  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/gowthamr1312',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/gowtham-r-79ab2a243',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:gowthamgowda1804@gmail.com',
      label: 'Email'
    },
    {
      icon: Phone,
      href: 'tel:+919448722427',
      label: 'Phone'
    }
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4"
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-card rounded-full hover-lift shadow-soft hover:shadow-medium"
                >
                  <social.icon className="h-5 w-5 text-primary" />
                </a>
              ))}
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Hello, I'm{' '}
                <span className="bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                  Gowtham R
                </span>
                <br />
                An DevOps/Cloud Engineer
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Aspiring DevOps/Cloud Engineer with hands-on experience in
                automation, infrastructure management, and CI/CD pipelines.
                Passionate about building scalable and secure cloud solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="hero-gradient hover:shadow-medium transition-smooth"
                  onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Browse Projects
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="hover-lift"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get In Touch
                </Button>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Background Shapes */}
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-64 h-64 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-2xl"></div>
              
              {/* Profile Image Container */}
              <div className="relative z-10 w-80 h-100 lg:w-96 lg:h-96">
                <div className="w-full h-100 rounded-3xl overflow-hidden shadow-strong hover-lift">
                  <img
                    src={profileImage}
                    alt="Gowtham R - DevOps/Cloud Engineer"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating Elements */}
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl rotate-12 shadow-medium"></div>
                <div className="absolute -bottom-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg -rotate-12 shadow-medium"></div>
                <div className="absolute top-1/2 -right-8 w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full shadow-medium"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button
            onClick={scrollToAbout}
            className="animate-bounce p-2 text-muted-foreground hover:text-primary transition-smooth"
          >
            <ChevronDown className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;