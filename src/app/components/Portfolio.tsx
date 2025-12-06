'use client'
import React from 'react';
import { PROJECTS } from '../constants';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-page">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="w-full">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-main">
                Selected Works
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-xl text-muted">
                A gallery of digital universes we've created.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <button className="text-brand hover:text-main transition-colors flex items-center gap-2 group whitespace-nowrap">
              View All Projects 
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.1} width="100%">
              <div 
                className="group relative overflow-hidden rounded-3xl aspect-[4/3] bg-card cursor-pointer border border-border"
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-page via-page/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-brand text-sm font-medium uppercase tracking-wider mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-bold text-main mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {project.title}
                  </h3>
                  <p className="text-muted translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                    {project.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;