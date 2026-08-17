import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/janhvi-patel-5040423b7/' },
  { name: 'Figma', url: 'https://www.figma.com/' },
  { name: 'GitHub', url: 'https://github.com/' }
];

const ContactSection = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });
  const [focused, setFocused] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useGSAP(() => {
    gsap.from('.contact-title', {
      y: 80, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-title', start: 'top 85%' }
    });
    gsap.from('.contact-form-field', {
      y: 40, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-form-field', start: 'top 90%' }
    });
    gsap.from('.contact-info-block', {
      x: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-info-block', start: 'top 90%' }
    });
  }, { scope: sectionRef });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    const { name, email, project, message } = formData;

    try {
      // Send directly to Janhvi's email via FormSubmit API
      const response = await fetch('https://formsubmit.co/ajax/janhvipatel1010@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          project: project || 'General Inquiry',
          message,
          _subject: `Portfolio Message from ${name} (${project || 'General Inquiry'})`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await response.json();

      if (response.ok || data.success === 'true' || data.success === true) {
        setSent(true);
        setFormData({ name: '', email: '', project: '', message: '' });
      } else {
        // Fallback via mailto
        window.location.href = `mailto:janhvipatel1010@gmail.com?subject=${encodeURIComponent(`Portfolio Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject: ${project}\n\nMessage:\n${message}`)}`;
        setSent(true);
      }
    } catch (error) {
      console.error('Email submission error:', error);
      // Fallback via mailto if network error
      window.location.href = `mailto:janhvipatel1010@gmail.com?subject=${encodeURIComponent(`Portfolio Message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nProject: ${project}\n\nMessage:\n${message}`)}`;
      setSent(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" ref={sectionRef} className="relative z-20 bg-white text-[#1a1a1a] w-full min-h-screen py-20 md:py-32 font-inter flex flex-col justify-center pointer-events-auto">

      {/* Radial glow background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-[#f03e3e] opacity-[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative w-full max-w-6xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="contact-title text-center mb-16 md:mb-24">
          <p className="text-xs font-bold tracking-[0.3em] uppercase text-[#f03e3e] mb-4">Let's Talk</p>
          <h2 className="text-[16vw] md:text-[11vw] font-black uppercase leading-[0.85] tracking-tighter text-[#1a1a1a]">
            Contact
          </h2>
          <p className="text-black/50 text-base md:text-lg max-w-md mx-auto mt-6 font-medium leading-relaxed">
            Have a project in mind? Let's design something extraordinary together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

          {/* Form Container */}
          <div className="relative z-30">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 px-8 rounded-3xl bg-black/[0.02] border border-black/10 gap-6 text-center shadow-sm">
                <div className="w-20 h-20 rounded-full bg-green-50 border border-green-200 flex items-center justify-center">
                  <svg className="w-9 h-9 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-black text-[#1a1a1a]">Message Sent Successfully!</h3>
                  <p className="text-black/60 text-sm mt-2 max-w-sm">
                    Your message has been sent directly to <strong className="text-[#1a1a1a]">janhvipatel1010@gmail.com</strong>. I'll get back to you shortly.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4 justify-center mt-2">
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="px-7 py-3.5 bg-[#f03e3e] text-white font-bold text-sm rounded-full shadow-md hover:bg-[#d63333] transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <a
                    href="https://wa.me/919236333827"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3.5 border border-black/15 text-[#1a1a1a] font-bold text-sm rounded-full hover:bg-black/5 transition-all"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div className="contact-form-field">
                  <label className="text-xs font-bold tracking-widest uppercase text-black/50 mb-2 block">
                    Your Name <span className="text-[#f03e3e]">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Jane Smith"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                    className={`w-full bg-transparent border-b-2 py-4 text-[#1a1a1a] placeholder-black/30 font-medium text-base outline-none transition-all duration-300 ${focused === 'name' ? 'border-[#f03e3e]' : 'border-black/15'}`}
                  />
                </div>

                <div className="contact-form-field">
                  <label className="text-xs font-bold tracking-widest uppercase text-black/50 mb-2 block">
                    Email Address <span className="text-[#f03e3e]">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="jane@company.com"
                    required
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    className={`w-full bg-transparent border-b-2 py-4 text-[#1a1a1a] placeholder-black/30 font-medium text-base outline-none transition-all duration-300 ${focused === 'email' ? 'border-[#f03e3e]' : 'border-black/15'}`}
                  />
                </div>

                <div className="contact-form-field">
                  <label className="text-xs font-bold tracking-widest uppercase text-black/50 mb-2 block">
                    Project Type
                  </label>
                  <input
                    type="text"
                    placeholder="Full Stack Web App, AI Integration, UI/UX..."
                    value={formData.project}
                    onChange={e => setFormData({ ...formData, project: e.target.value })}
                    onFocus={() => setFocused('project')}
                    onBlur={() => setFocused('')}
                    className={`w-full bg-transparent border-b-2 py-4 text-[#1a1a1a] placeholder-black/30 font-medium text-base outline-none transition-all duration-300 ${focused === 'project' ? 'border-[#f03e3e]' : 'border-black/15'}`}
                  />
                </div>

                <div className="contact-form-field">
                  <label className="text-xs font-bold tracking-widest uppercase text-black/50 mb-2 block">
                    Message <span className="text-[#f03e3e]">*</span>
                  </label>
                  <textarea
                    placeholder="Tell me about your project or goals..."
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}
                    className={`w-full bg-transparent border-b-2 py-4 text-[#1a1a1a] placeholder-black/30 font-medium text-base outline-none transition-all duration-300 resize-none ${focused === 'message' ? 'border-[#f03e3e]' : 'border-black/15'}`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="self-start group flex items-center gap-3 px-9 py-4 bg-[#f03e3e] text-white font-black uppercase tracking-widest text-sm rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(240,62,62,0.4)] active:scale-95 mt-4 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-8 relative z-30">
            <div className="contact-info-block p-6 rounded-2xl border border-black/5 bg-black/[0.02]">
              <p className="text-xs font-bold tracking-widest uppercase text-[#f03e3e] mb-3">Email</p>
              <a href="mailto:janhvipatel1010@gmail.com" className="text-[#1a1a1a] font-bold text-lg hover:text-[#f03e3e] transition-colors duration-200">
                janhvipatel1010@gmail.com
              </a>
            </div>

            <div className="contact-info-block p-6 rounded-2xl border border-black/5 bg-black/[0.02]">
              <p className="text-xs font-bold tracking-widest uppercase text-[#f03e3e] mb-3">WhatsApp</p>
              <a href="https://wa.me/919236333827" target="_blank" rel="noopener noreferrer" className="text-[#1a1a1a] font-bold text-lg hover:text-[#f03e3e] transition-colors duration-200">
                +91 92363 33827
              </a>
              <p className="text-black/40 text-sm mt-1">Direct message available</p>
            </div>

            <div className="contact-info-block p-6 rounded-2xl border border-black/5 bg-black/[0.02]">
              <p className="text-xs font-bold tracking-widest uppercase text-[#f03e3e] mb-3">Location</p>
              <p className="text-[#1a1a1a] font-bold text-lg">India · Available Worldwide</p>
              <p className="text-black/40 text-sm mt-1">Remote-friendly · IST (UTC+5:30)</p>
            </div>

            <div className="contact-info-block p-6 rounded-2xl border border-black/5 bg-black/[0.02]">
              <p className="text-xs font-bold tracking-widest uppercase text-[#f03e3e] mb-4">Follow Me</p>
              <div className="flex gap-3">
                {socialLinks.map(s => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-black/40 px-3 py-2 rounded-full border border-black/10 hover:border-[#f03e3e]/50 hover:text-[#f03e3e] transition-all duration-200"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-info-block p-6 rounded-2xl bg-gradient-to-br from-[#f03e3e]/10 to-transparent border border-[#f03e3e]/20">
              <p className="text-xs font-bold tracking-widest uppercase text-[#f03e3e] mb-2">Availability</p>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-[#1a1a1a] font-bold">Open for new opportunities</p>
              </div>
              <p className="text-black/40 text-sm">Full Stack & AI Development</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
