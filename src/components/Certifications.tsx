import { Award, Download, ExternalLink } from 'lucide-react';

const certificateUrl = '/Gowtham-R-CKA-Certificate.pdf';

const Certifications = () => (
  <section id="certifications" className="section-shell border-t border-white/10">
    <div className="container mx-auto max-w-6xl">
      <p className="section-kicker justify-center">Credentials</p>
      <h2 className="mb-12 text-center text-4xl font-bold tracking-tight text-white md:text-5xl">
        Certifications &amp; Achievements
      </h2>

      <article className="mx-auto grid max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d1017] md:grid-cols-[1.4fr_0.8fr]">
        <div className="relative min-h-[260px] overflow-hidden bg-white md:min-h-[380px]">
          <iframe
            src={`${certificateUrl}#toolbar=0&navpanes=0&view=Fit`}
            title="Certified Kubernetes Administrator certificate preview"
            loading="lazy"
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>

        <div className="flex flex-col justify-center p-7 md:p-9">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10">
            <Award className="h-6 w-6 text-cyan-300" />
          </div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-300">
            Cloud Native Computing Foundation
          </p>
          <h3 className="text-2xl font-bold text-white">Certified Kubernetes Administrator</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Issued July 16, 2026
            <br />
            Certificate ID: LF-rl28at6ecr
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ExternalLink className="h-4 w-4" />
              Open certificate
            </a>
            <a
              href={certificateUrl}
              download="Gowtham-R-CKA-Certificate.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300"
            >
              <Download className="h-4 w-4" />
              Download
            </a>
          </div>
        </div>
      </article>
    </div>
  </section>
);

export default Certifications;
