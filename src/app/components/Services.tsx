'use client' 
import React from 'react'; 
import { SERVICES } from '../constants'; 
import { CheckCircle2 } from 'lucide-react'; 
import Reveal from './Reveal'; 
 
const Services: React.FC = () => { 
  return ( 
    <section id="services" className="py-24 bg-page relative"> 
      <div className="container mx-auto px-6"> 
        <div className="mb-16 md:mb-24"> 
          <Reveal> 
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-main"> 
              Our Expertise 
            </h2> 
          </Reveal> 
          <Reveal delay={0.1}> 
            <div className="w-20 h-1 bg-brand mb-6" /> 
          </Reveal> 
          <Reveal delay={0.2}> 
            <p className="text-xl text-muted max-w-2xl"> 
              We don't just write code; we solve complex business problems through innovative technology solutions. 
            </p> 
          </Reveal> 
        </div> 
 
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr"> 
          {SERVICES.map((service, index) => ( 
            <Reveal key={service.id} delay={index * 0.1} width="100%">
              <div  
                className="group flex flex-col h-full min-h-[480px] p-8 rounded-3xl bg-card border border-border hover:border-brand/30 transition-all duration-300 hover:-translate-y-2" 
                > 
                  <div className="w-14 h-14 rounded-2xl bg-brand-faint flex items-center justify-center mb-6 group-hover:bg-brand/20 transition-colors"> 
                    <service.icon className="text-brand group-hover:text-brand-hover transition-colors" size={32} /> 
                  </div> 
                   
                  <h3 className="text-2xl font-bold mb-4 font-display text-main">{service.title}</h3> 
                  <p className="text-muted mb-8 leading-relaxed text-sm flex-grow"> 
                    {service.description} 
                  </p> 
 
                  <ul className="space-y-3"> 
                    {service.features.map((feature) => ( 
                      <li key={feature} className="flex items-center gap-2 text-sm text-main/80"> 
                        <CheckCircle2 size={16} className="text-brand" /> 
                        {feature} 
                      </li> 
                    ))} 
                  </ul> 
                </div>
              </Reveal> 
          ))} 
        </div> 
      </div> 
    </section> 
  ); 
}; 
 
export default Services;