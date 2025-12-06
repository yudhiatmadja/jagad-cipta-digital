'use client'
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import Reveal from './Reveal';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-24 bg-page relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-brand-faint rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-main">
              What Our Clients Say
            </h2>
          </Reveal>
          <Reveal width="100%" delay={0.1}>
            <div className="w-20 h-1 bg-brand mx-auto mb-6" />
          </Reveal>
          <Reveal width="100%" delay={0.2}>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              We build long-term partnerships. Here is what our partners have to say about working with Cipta Jagad Digital.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <Reveal key={testimonial.id} delay={idx * 0.1} width="100%">
              <div 
                className="group h-full p-8 rounded-3xl bg-card border border-border hover:border-brand/30 transition-all duration-300 relative"
              >
                <div className="absolute -top-4 -left-2 bg-brand rounded-full p-3 text-page shadow-lg group-hover:scale-110 transition-transform">
                  <Quote size={20} fill="currentColor" />
                </div>
                
                <div className="pt-4 flex flex-col h-full justify-between">
                  <p className="text-muted leading-relaxed italic mb-8">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center gap-4 border-t border-border pt-6">
                    <img 
                      src={testimonial.avatarUrl} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-brand/20"
                    />
                    <div>
                      <h4 className="font-bold text-main">{testimonial.name}</h4>
                      <p className="text-sm text-brand">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;