'use client'
import React from 'react';
import { Hexagon, Instagram, Twitter, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-page border-t border-border pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <Hexagon className="text-brand fill-brand-faint" size={32} />
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight text-main leading-none">
                  CIPTA JAGAD
                </span>
                <span className="text-[10px] tracking-[0.2em] text-brand uppercase">
                  Digital
                </span>
              </div>
            </a>
            <p className="text-muted leading-relaxed">
              Weaving code into digital realities. Your partner in navigating the digital universe.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all duration-300 text-muted">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all duration-300 text-muted">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all duration-300 text-muted">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand hover:text-white transition-all duration-300 text-muted">
                <Github size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-main">Contact Us</h4>
            <div className="space-y-4 text-muted">
              <p>Malang, Jawa Timur, Indonesia</p>
              <p>admin@jagadciptadigital.com</p>
              <p>+62 823-3717-2201</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-main">Company</h4>
            <ul className="space-y-3 text-muted">
              <li><a href="#services" className="hover:text-brand transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-brand transition-colors">Portfolio</a></li>
              <li><a href="#about" className="hover:text-brand transition-colors">About Us</a></li>
              <li><a href="#careers" className="hover:text-brand transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-main">Stay Updated</h4>
            <p className="text-muted mb-4 text-sm">Subscribe to our newsletter for the latest tech insights.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-white/5 border border-border rounded-lg px-4 py-2 text-sm text-main focus:outline-none focus:border-brand"
              />
              <button className="px-4 py-2 bg-brand rounded-lg font-medium text-white hover:bg-brand-hover transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted/70">
          <p>&copy; {new Date().getFullYear()} Cipta Jagad Digital. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-main transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-main transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;