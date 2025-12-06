'use client'
import React, { useState } from 'react';
import { Send, Mail, MapPin, Phone, Loader2, CheckCircle2 } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';
import { saveContactMessage } from '../services/dbService';
import { ContactFormData } from '../types';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    
    try {
      const result = await saveContactMessage(formData);
      
      if (result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', company: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-page relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-main">
                Let's Build Something <br />
                <span className="text-brand">
                  Extraordinary
                </span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xl text-muted mb-12 leading-relaxed">
                Whether you need a custom enterprise system or an AI-powered mobile app, we are ready to transform your vision into code.
              </p>
            </Reveal>

            <div className="space-y-8">
              <Reveal delay={0.2}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-faint rounded-xl">
                    <Mail className="text-brand" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-main mb-1">Email Us</h4>
                    <p className="text-muted">hello@ciptajagad.id</p>
                    <p className="text-muted">careers@ciptajagad.id</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-faint rounded-xl">
                    <MapPin className="text-brand" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-main mb-1">Visit HQ</h4>
                    <p className="text-muted">Cyber 2 Tower, Level 33</p>
                    <p className="text-muted">Jl. H.R. Rasuna Said X5, Jakarta Selatan</p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.4}>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-brand-faint rounded-xl">
                    <Phone className="text-brand" size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-main mb-1">Call Us</h4>
                    <p className="text-muted">+62 21 5555 8888</p>
                    <p className="text-xs text-muted mt-1">Mon - Fri, 09:00 - 18:00 WIB</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Contact Form */}
          <Reveal width="100%" delay={0.2}>
            <div className="bg-card border border-border rounded-3xl p-8 md:p-10 backdrop-blur-sm relative overflow-hidden">
               {status === 'success' ? (
                  <div className="absolute inset-0 z-10 bg-page flex flex-col items-center justify-center text-center p-8 animate-fade-in">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 className="text-green-500" size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-main mb-2">Message Sent!</h3>
                    <p className="text-muted">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <Button 
                      variant="outline" 
                      className="mt-8"
                      onClick={() => setStatus('idle')}
                    >
                      Send Another Message
                    </Button>
                  </div>
               ) : null}

              <form onSubmit={handleSubmit} className="space-y-6 relative z-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted mb-2">Email</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Company (Optional)</label>
                  <input 
                    type="text" 
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all"
                    placeholder="Your Company Ltd."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Message</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main focus:ring-2 focus:ring-brand focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <Button 
                  variant="secondary"
                  type="submit" 
                  className="w-full justify-center" 
                  size="lg"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2" size={18} />
                    </>
                  )}
                </Button>
                
                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center">
                    Something went wrong. Please try again or email us directly.
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;