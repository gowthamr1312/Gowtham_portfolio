import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profileImage from '@/assets/profile-image.jpg';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-16 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
          <div className="hero-copy space-y-7">
            <p className="text-cyan-400 font-semibold tracking-[0.25em] uppercase text-sm">Cloud & DevOps Engineer</p>
            <h1 className="text-6xl md:text-8xl font-bold leading-[0.92] tracking-tight text-white">
              Gowtham
              <span className="block text-slate-400">R.</span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed text-slate-300 max-w-xl">
              Certified Kubernetes Administrator building reliable cloud infrastructure,
              secure delivery pipelines, and cost-efficient systems across AWS and Azure.
            </p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold rounded-full px-7"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View my work
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 border-slate-700 text-white hover:bg-white/10"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get in touch
              </Button>
            </div>
            <div className="hero-socials flex items-center gap-3 pt-3">
              <a href="https://www.linkedin.com/in/gowtham-r-79ab2a243" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin className="h-5 w-5" /></a>
              <a href="https://github.com/gowthamr1312" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github className="h-5 w-5" /></a>
              <a href="mailto:gowthamgowda1804@gmail.com" aria-label="Email" className="social-link"><Mail className="h-5 w-5" /></a>
            </div>
          </div>

          <div className="hero-portrait relative mx-auto w-full max-w-[390px] lg:ml-auto">
            <img
              src={profileImage}
              alt="Gowtham R"
              className="hero-portrait-fade hero-portrait-float block h-auto w-full"
            />
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#11151d] px-5 py-2 text-sm text-cyan-300">
              CKA Certified
            </div>
          </div>
        </div>

        <button onClick={scrollToAbout} aria-label="Scroll to about" className="mt-14 mx-auto block animate-bounce text-slate-500 hover:text-cyan-300">
          <ArrowDown className="h-6 w-6" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
