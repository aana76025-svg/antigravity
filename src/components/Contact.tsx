import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import React, { useState } from "react";

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name') {
      if (!value.trim()) error = 'Full name is required';
      else if (value.trim().length < 2) error = 'Name is too short';
    } else if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) error = 'Email address is required';
      else if (!emailRegex.test(value)) error = 'Invalid email format';
    } else if (name === 'message') {
      if (!value.trim()) error = 'Message is required';
      else if (value.trim().length < 10) error = 'Message is too short (min 10 characters)';
    }
    return error;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    Object.entries(formData).forEach(([key, value]) => {
      const error = validateField(key, value as string);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ name: true, email: true, message: true });
      return;
    }

    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
      setTouched({});
      setTimeout(() => setFormState('idle'), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const inputClass = (field: string) =>
    `input-line text-sm font-display ${errors[field] && touched[field] ? 'input-error' : ''}`;

  return (
    <section id="contact" className="section-padding bg-brand-surface border-b border-brand-border relative">
      <div className="glow-orb w-[400px] h-[400px] bg-brand-accent/3 top-[30%] right-[10%]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-[10px] uppercase tracking-[0.3em] text-brand-accent mb-8 font-display font-bold">Interaction</h3>
            <h2 className="text-6xl md:text-7xl tagline mb-12 text-white">Let's Connect</h2>
            <p className="text-brand-secondary/70 leading-relaxed mb-12 max-w-md tagline">
              Whether you are interested in a commission, musical mentorship, or simply wish to discuss
              art and philosophy, I welcome the conversation.
            </p>

            <div className="space-y-10">
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2 font-display">Primary Inquiry</p>
                <a
                  href="mailto:rahuladhikary.belakoba@gmail.com"
                  className="text-lg md:text-xl font-display group block text-white font-medium"
                >
                  rahuladhikary.belakoba@gmail.com
                  <div className="h-px w-0 group-hover:w-full bg-brand-accent transition-all duration-500 mt-2" />
                </a>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2 font-display">Location</p>
                <p className="text-lg md:text-xl font-display text-white font-medium">Jalpaiguri, WB, India</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
            className="bg-brand-primary p-8 md:p-12 border border-brand-border"
          >
            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center py-20">
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <div className="w-16 h-16 rounded-full border border-brand-accent flex items-center justify-center mb-6">
                    <ChevronRight className="text-brand-accent rotate-[-90deg]" size={32} />
                  </div>
                </motion.div>
                <h4 className="text-2xl tagline mb-4 text-white">Message Sent</h4>
                <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 font-display">I will respond to your inquiry shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase tracking-[0.3em] text-brand-accent font-display font-bold">Contact Form</h4>
                  <div className="h-px w-12 bg-brand-accent/30 mt-2" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-[10px] uppercase tracking-widest opacity-40 font-display">Full Name</label>
                  <input
                    type="text" id="contact-name" name="name"
                    value={formData.name} onChange={handleChange} onBlur={handleBlur}
                    className={inputClass('name')} placeholder="Enter your name"
                  />
                  {errors.name && touched.name && <p className="text-[9px] text-brand-danger uppercase tracking-widest font-display mt-1">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-[10px] uppercase tracking-widest opacity-40 font-display">Email Address</label>
                  <input
                    type="email" id="contact-email" name="email"
                    value={formData.email} onChange={handleChange} onBlur={handleBlur}
                    className={inputClass('email')} placeholder="Enter your email"
                  />
                  {errors.email && touched.email && <p className="text-[9px] text-brand-danger uppercase tracking-widest font-display mt-1">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-[10px] uppercase tracking-widest opacity-40 font-display">Message</label>
                  <textarea
                    id="contact-message" name="message" rows={4}
                    value={formData.message} onChange={handleChange} onBlur={handleBlur}
                    className={`${inputClass('message')} resize-none`} placeholder="How can I help you?"
                  />
                  {errors.message && touched.message && <p className="text-[9px] text-brand-danger uppercase tracking-widest font-display mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit" disabled={formState === 'submitting'}
                  className="w-full py-5 bg-black border border-brand-border text-[10px] uppercase tracking-[0.3em] font-display font-bold hover:bg-brand-accent hover:text-black hover:border-brand-accent transition-all duration-500 disabled:opacity-50"
                >
                  {formState === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
