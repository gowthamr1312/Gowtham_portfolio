import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Download, ExternalLink, Menu, X } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Skills', href: '#skills' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const cvDialogRef = useRef<HTMLDivElement>(null);
  const closeCvButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const resumeUrl = '/Gowtham_R Resume.pdf';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(() => {
      const focusLine = window.innerHeight * 0.35;
      const currentSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= focusLine && bounds.bottom > focusLine;
      });

      setActiveSection(currentSection ? `#${currentSection.id}` : '');
    }, { rootMargin: '-30% 0px -60% 0px' });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isCvOpen) return;

    const dialog = cvDialogRef.current;
    closeCvButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCvOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !dialog) return;

      const focusableElements = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), iframe')
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isCvOpen]);

  const openCvPreview = () => {
    previousFocusRef.current = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    setIsCvOpen(true);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-smooth ${
        isScrolled
          ? 'bg-[#090b10]/95 backdrop-blur-md border-white/10'
          : 'bg-[#090b10]/70 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection('#home')}
            className="text-xl font-bold tracking-tight text-white"
          >
            Gowtham<span className="text-cyan-400">.R</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                aria-current={activeSection === item.href ? 'location' : undefined}
                className={`border-b pb-1 text-sm transition-smooth ${
                  activeSection === item.href
                    ? 'border-cyan-400 text-cyan-300'
                    : 'border-transparent text-slate-300 hover:border-white/30 hover:text-cyan-300'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              type="button"
              onClick={openCvPreview}
              className="hero-gradient hover:shadow-medium transition-smooth px-4 py-2 rounded text-white font-medium"
            >
              View CV
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 py-4 bg-card rounded-lg shadow-medium">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                aria-current={activeSection === item.href ? 'location' : undefined}
                className={`block w-full border-l-2 px-4 py-2 text-left transition-smooth ${
                  activeSection === item.href
                    ? 'border-primary bg-secondary text-primary'
                    : 'border-transparent text-foreground hover:bg-secondary hover:text-primary'
                }`}
              >
                {item.name}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  openCvPreview();
                }}
                className="w-full block text-center hero-gradient px-4 py-2 rounded text-white font-medium"
              >
                View CV
              </button>
            </div>
          </nav>
        )}
      </div>

      {isCvOpen && createPortal(
        <div
          ref={cvDialogRef}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-3 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-dialog-title"
          tabIndex={-1}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsCvOpen(false);
          }}
        >
          <div className="flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#10131a] shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
              <div>
                <p id="cv-dialog-title" className="font-semibold text-white">Gowtham R - CV</p>
                <p className="text-xs text-slate-400">PDF document</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open
                </a>
                <a
                  href={resumeUrl}
                  download="Gowtham-R-CV.pdf"
                  className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  Download
                </a>
                <button
                  ref={closeCvButtonRef}
                  type="button"
                  onClick={() => setIsCvOpen(false)}
                  className="ml-1 rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white"
                  aria-label="Close CV preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <iframe
              src={resumeUrl}
              title="Gowtham R CV preview"
              className="h-full w-full flex-1 border-0 bg-white"
            />
          </div>
        </div>,
        document.body
      )}
    </header>
  );
};

export default Header;