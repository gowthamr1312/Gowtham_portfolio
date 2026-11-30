import type { FormEvent } from 'react';
import { MapPin, Phone } from 'lucide-react';

const emailAddress = 'gowthamgowda1804@gmail.com';

const Contact = () => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const subject = `Portfolio message from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section-shell contact-section border-t border-white/10">
      <div className="contact-starfield" aria-hidden="true" />
      <div className="container relative z-10 mx-auto max-w-3xl text-center">
        <p className="section-kicker justify-center">Contact</p>
        <h2 className="text-5xl font-bold tracking-tight text-white md:text-7xl">Let’s connect!</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
          You can contact me directly at{' '}
          <a
            href={`mailto:${emailAddress}`}
            className="text-slate-200 underline decoration-cyan-400/60 underline-offset-4 transition-colors hover:text-cyan-300"
          >
            {emailAddress}
          </a>
          . Or send me a message here.
        </p>

        <form className="contact-form mt-8 text-left" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Name"
            required
            className="contact-field"
          />

          <label className="sr-only" htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            required
            className="contact-field"
          />

          <label className="sr-only" htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Message"
            rows={5}
            required
            className="contact-field contact-message"
          />

          <button type="submit" className="contact-submit">
            Send message
          </button>
          <p className="text-center text-xs text-slate-500">
            Submitting opens your email app so you can review and send the message.
          </p>
        </form>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-slate-400">
          <a href="tel:+919448722427" className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300">
            <Phone className="h-4 w-4 text-cyan-400" />
            +91 94487 22427
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-cyan-400" />
            Bengaluru, Karnataka, India
          </span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
