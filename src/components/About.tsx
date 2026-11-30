import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Award, Download, ExternalLink, GraduationCap, MapPin, X } from 'lucide-react';

const About = () => {
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const certificateUrl = '/Gowtham-R-CKA-Certificate.pdf';

  useEffect(() => {
    if (!isCertificateOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsCertificateOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCertificateOpen]);

  return (
  <>
  <section id="about" className="section-shell border-t border-white/10">
    <div className="container mx-auto max-w-6xl">
      <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-12">
        <div>
          <p className="section-kicker">About</p>
          <h2 className="section-title">Building systems<br />that stay reliable.</h2>
        </div>
        <div className="space-y-8">
          <p className="text-xl md:text-2xl leading-relaxed text-slate-200">
            I am a results-driven DevOps and Cloud Engineer with one year of experience
            automating infrastructure and improving platform reliability across AWS and Azure.
          </p>
          <p className="text-base md:text-lg leading-relaxed text-slate-400">
            My work spans Kubernetes orchestration, OpenTofu and Terraform, CI/CD security,
            monitoring, database operations, and cloud cost governance. I enjoy reducing manual
            work and turning complex infrastructure into repeatable, measurable systems.
          </p>

          <div className="grid md:grid-cols-2 gap-4 pt-4">
            <div className="info-row">
              <GraduationCap className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="info-label">Education</p>
                <p className="info-value">B.E. Computer Science & Engineering</p>
                <p className="text-sm text-slate-500">MVJ College of Engineering · 8.87/10</p>
              </div>
            </div>
            <div className="info-row">
              <Award className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="info-label">Certification</p>
                <p className="info-value">Certified Kubernetes Administrator</p>
                <p className="text-sm text-slate-500">Cloud Native Computing Foundation</p>
                <p className="text-sm text-slate-500 mt-1">Issued July 16, 2026 · LF-rl28at6ecr</p>
                <button
                  type="button"
                  onClick={() => setIsCertificateOpen(true)}
                  className="inline-block mt-3 text-sm font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  View certificate
                </button>
              </div>
            </div>
            <div className="info-row md:col-span-2">
              <MapPin className="h-5 w-5 text-cyan-400" />
              <div>
                <p className="info-label">Location</p>
                <p className="info-value">Bengaluru, Karnataka, India</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {isCertificateOpen && createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-2 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Certified Kubernetes Administrator certificate"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsCertificateOpen(false);
      }}
    >
      <div className="flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#10131a] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
          <div>
            <p className="font-semibold text-white">CKA Certificate</p>
            <p className="text-xs text-slate-400">Issued July 16, 2026 · LF-rl28at6ecr</p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-sm text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ExternalLink className="h-4 w-4" />
              Open
            </a>
            <a
              href={certificateUrl}
              download="Gowtham-R-CKA-Certificate.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
            <button
              type="button"
              onClick={() => setIsCertificateOpen(false)}
              className="ml-1 rounded-md p-2 text-slate-300 hover:bg-white/10 hover:text-white"
              aria-label="Close certificate preview"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <iframe
          src={`${certificateUrl}#toolbar=1&navpanes=0&view=FitH`}
          title="Certified Kubernetes Administrator certificate"
          className="h-full w-full flex-1 border-0 bg-white"
        />
      </div>
    </div>,
    document.body
  )}
  </>
  );
};

export default About;
