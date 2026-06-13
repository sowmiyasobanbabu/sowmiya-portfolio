import { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import { FiMail, FiSend, FiFileText, FiMapPin } from 'react-icons/fi';
import { socials } from '../data/portfolio';

export default function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState('idle');

  const sendEmail = async (event) => {
    event.preventDefault();
    setStatus('sending');
    const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!service || !template || !publicKey) {
      setStatus('missing');
      return;
    }

    try {
      await emailjs.sendForm(service, template, formRef.current, publicKey);
      formRef.current.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-wrap pb-24">
      <div className="contact-shell">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-700 dark:text-cyan-200">Contact</p>
          <h2>Let's turn the next idea into something real.</h2>
          <p className="mt-5 text-slate-700 dark:text-slate-300">
            Open to full stack roles, internships, collaborative builds and product-minded engineering conversations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {socials.map(([label, Icon, url]) => (
              <a href={url} key={label} className="social-link"><Icon /> {label}</a>
            ))}
            <a className="social-link" href={import.meta.env.VITE_RESUME_URL || '/resume.pdf'}><FiFileText /> Resume</a>
            <a className="social-link" href="mailto:sowmiyasobanbabu449@gmail.com"><FiMail /> Email</a>
            <span className="social-link"><FiMapPin /> Chennai, India</span>
          </div>
        </div>
        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
          <label>
            Name
            <input name="from_name" type="text" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="reply_to" type="email" required placeholder="you@company.com" />
          </label>
          <label>
            Message
            <textarea name="message" required rows="5" placeholder="Tell me about the opportunity or idea..." />
          </label>
          <button type="submit" disabled={status === 'sending'} className="primary-button justify-center">
            <FiSend /> {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>
          {status === 'sent' && <p className="form-note success">Message sent successfully.</p>}
          {status === 'missing' && <p className="form-note">EmailJS keys are missing. Add them in Vercel environment variables or a local .env file.</p>}
          {status === 'error' && <p className="form-note">Something went wrong. Please try again or email directly.</p>}
        </form>
      </div>
    </section>
  );
}
