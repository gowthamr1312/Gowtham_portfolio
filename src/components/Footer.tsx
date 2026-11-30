import { Github, Linkedin } from 'lucide-react';

const Footer = () => (
  <footer className="border-t border-white/10 px-4 py-8">
    <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row justify-between items-center gap-5 text-sm text-slate-500">
      <p>© {new Date().getFullYear()} Gowtham R.</p>
      <div className="flex gap-3">
        <a href="https://github.com/gowthamr1312" target="_blank" rel="noreferrer" aria-label="GitHub" className="social-link"><Github className="h-4 w-4" /></a>
        <a href="https://www.linkedin.com/in/gowtham-r-79ab2a243" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="social-link"><Linkedin className="h-4 w-4" /></a>
      </div>
    </div>
  </footer>
);

export default Footer;
