import { useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { MapPin, Phone } from 'lucide-react';

const emailAddress = 'gowthamgowda1804@gmail.com';
const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailJsConfigured = Boolean(emailJsServiceId && emailJsTemplateId && emailJsPublicKey);

const Contact = () => {
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isEmailJsConfigured) {
      setSubmissionStatus({
        type: 'error',
        message: 'Direct sending is not configured yet. Please use the email link above.'
      });
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setIsSending(true);
    setSubmissionStatus(null);

    try {
      await emailjs.send(emailJsServiceId, emailJsTemplateId, {
        from_name: name,
        from_email: email,
        reply_to: email,
        message
      }, {
        publicKey: emailJsPublicKey
      });
      form.reset();
      setSubmissionStatus({
        type: 'success',
        message: 'Your message was sent successfully. Thank you for getting in touch!'
      });
    } catch (error) {
      console.error('EmailJS contact form submission failed:', error);
      setSubmissionStatus({
        type: 'error',
        message: 'Your message could not be sent. Please email me directly using the link above.'
      });
    } finally {
      setIsSending(false);
    }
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

          {!isEmailJsConfigured && (
            <p className="text-center text-sm text-amber-300" role="status">
              Direct form sending is not configured yet. Please use the email link above.
            </p>
          )}
          {submissionStatus && (
            <p
              className={`text-center text-sm ${
                submissionStatus.type === 'success' ? 'text-emerald-300' : 'text-rose-300'
              }`}
              role={submissionStatus.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
            >
              {submissionStatus.message}
            </p>
          )}
          <button type="submit" className="contact-submit" disabled={isSending || !isEmailJsConfigured}>
            {isSending ? 'Sending…' : 'Send message'}
          </button>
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
