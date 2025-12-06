'use client'
import React from 'react';
import { ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-page">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand/10 rounded-full blur-[100px] animate-blob mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-hover/10 rounded-full blur-[100px] animate-blob animation-delay-2000 mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-faint rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <Reveal width="100%">
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border backdrop-blur-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium tracking-wide text-muted uppercase">Accepting New Projects for 2025</span>
              </div>
            </div>
          </Reveal>
          
          <Reveal width="100%" delay={0.1}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8 tracking-tight text-main">
              Weaving Code into <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-hover">
                Digital Reality
              </span>
            </h1>
          </Reveal>
          
          <Reveal width="100%" delay={0.2}>
            <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
              Jagad Cipta Digitalis a premier software house crafting bespoke websites, mobile apps, and digital experiences that propel businesses into the future.
            </p>
          </Reveal>

          <Reveal width="100%" delay={0.3}>
            <div className="flex flex-col items-center">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 min-[450px]:gap-6 w-full">
                {/* Primary CTA */}
                <Button 
                  variant="secondary"
                  size="lg" 
                  className="w-full sm:w-auto min-w-[220px] shadow-[0_0_20px_-5px_var(--primary)] hover:shadow-[0_0_30px_-5px_var(--primary)] hover:-translate-y-1 transition-all duration-300"
                  onClick={() => document.getElementById('contact')?.scrollIntoView()}
                >
                  <MessageSquare className="mr-2" size={20} />
                  Book Free Consultation
                </Button>

                {/* Secondary CTA */}
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full sm:w-auto min-w-[220px] group border-muted/30 hover:bg-card hover:border-brand/50" 
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView()}
                >
                  View Case Studies
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-muted/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand" />
                  <span>Reply within 2 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand" />
                  <span>Free Technical Assessment</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand" />
                  <span>NDA Protected</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute bottom-0 left-0 right-0 h-[150px] bg-gradient-to-t from-page to-transparent z-10 pointer-events-none" />
      <div 
        className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
    </section>
  );
};

export default Hero;