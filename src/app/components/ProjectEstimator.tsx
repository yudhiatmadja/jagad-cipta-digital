'use client'
import React, { useState } from 'react';
import { Sparkles, Calculator, Clock, Code2, ArrowRight, Loader2, RefreshCw } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';
import { generateProjectEstimation } from '../services/geminiService';
import { saveProjectEstimation } from '../services/dbService';
import { ProjectEstimationParams } from '../types';

const ProjectEstimator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProjectEstimationParams>({
    type: 'Web Application',
    features: '',
    deadline: '1-3 Months'
  });

  const handleEstimate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.features.trim()) return;

    setLoading(true);
    setResult(null);

    // Artificial delay for "Scanning" effect
    const minTime = new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      const apiCall = generateProjectEstimation(formData);
      const [response] = await Promise.all([apiCall, minTime]);
      
      setResult(response);
      
      saveProjectEstimation(formData, response).catch(err => console.error("Failed to save estimation", err));
      
    } catch (error) {
      console.error(error);
      setResult("Error generating estimation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const projectTypes = [
    "Web Application",
    "Mobile App (iOS/Android)",
    "Company Profile / Landing Page",
    "E-Commerce Platform",
    "AI/Machine Learning Solution",
    "Game Development"
  ];

  const timelines = [
    "ASAP (< 1 Month)",
    "1-3 Months",
    "3-6 Months",
    "6+ Months",
    "Flexible"
  ];

  return (
    <section className="py-24 bg-page relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-faint rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal width="100%">
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-faint border border-brand/20">
                <Sparkles size={16} className="text-brand" />
                <span className="text-sm font-medium text-brand">AI-Powered Analysis</span>
              </div>
            </div>
          </Reveal>
          <Reveal width="100%" delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-main">
              Project Estimator
            </h2>
          </Reveal>
          <Reveal width="100%" delay={0.2}>
            <p className="text-xl text-muted max-w-2xl mx-auto">
              Get a preliminary cost, timeline, and tech stack recommendation in 10 seconds.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Input Form */}
          <Reveal width="100%">
            <div className="bg-card border border-border rounded-3xl p-8 backdrop-blur-sm h-full">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-main">
                <Calculator className="text-brand" />
                Project Details
              </h3>
              
              <form onSubmit={handleEstimate} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Project Type</label>
                  <div className="relative">
                    <select 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                      className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main appearance-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all outline-none"
                    >
                      {projectTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                      ▼
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">
                    Key Features & Requirements
                    <span className="text-brand ml-1">*</span>
                  </label>
                  <textarea 
                    value={formData.features}
                    onChange={(e) => setFormData({...formData, features: e.target.value})}
                    placeholder="e.g. Login system, payment gateway, admin dashboard, multilingual support..."
                    required
                    rows={4}
                    className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main focus:ring-2 focus:ring-brand focus:border-transparent transition-all outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-muted mb-2">Desired Timeline</label>
                  <div className="relative">
                    <select 
                      value={formData.deadline}
                      onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                      className="w-full bg-page border border-border rounded-xl px-4 py-3 text-main appearance-none focus:ring-2 focus:ring-brand focus:border-transparent transition-all outline-none"
                    >
                      {timelines.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
                      ▼
                    </div>
                  </div>
                </div>

                <Button 
                  variant="secondary"
                  type="submit" 
                  disabled={loading || !formData.features}
                  className="w-full justify-center group"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin mr-2" size={20} />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Calculate Estimate
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </Reveal>

          {/* Results Display */}
          <Reveal width="100%" delay={0.2}>
            <div className={`relative rounded-3xl p-1 bg-gradient-to-br from-brand/20 via-purple-500/20 to-brand/20 h-full ${loading ? 'animate-pulse' : ''}`}>
               <div className="absolute inset-0 bg-gradient-to-r from-brand/10 to-purple-500/10 blur-xl"></div>
               
               <div className="relative h-full bg-page/80 rounded-[22px] overflow-hidden flex flex-col border border-border">
                  {/* Header terminal style */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-border">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                    <div className="ml-2 text-xs text-muted font-mono">jagad-ai-estimator — v1.0.0</div>
                  </div>

                  <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    {!result && !loading && (
                      <div className="h-full flex flex-col items-center justify-center text-muted space-y-4 min-h-[300px]">
                        <Code2 size={48} />
                        <p className="text-center max-w-xs">
                          Enter your project details on the left to generate an AI estimation.
                        </p>
                      </div>
                    )}

                    {loading && (
                      <div className="h-full flex flex-col items-center justify-center space-y-6 min-h-[300px]">
                        <div className="relative">
                          <div className="w-16 h-16 border-4 border-brand-faint border-t-brand rounded-full animate-spin"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles size={20} className="text-brand animate-pulse" />
                          </div>
                        </div>
                        <div className="space-y-2 text-center">
                          <p className="text-brand font-mono animate-pulse">Analyzing Requirements...</p>
                          <p className="text-xs text-muted">Calculating market rates • Architecting solution</p>
                        </div>
                      </div>
                    )}

                    {result && !loading && (
                      <div className="animate-fade-in space-y-6 font-mono text-sm md:text-base leading-relaxed text-main/90 whitespace-pre-wrap">
                        {result.split('\n').map((line, i) => {
                          if (line.includes('💰') || line.includes('⏱️') || line.includes('🛠️') || line.includes('🏗️') || line.includes('🔄') || line.includes('⚠️')) {
                            return (
                              <div key={i} className="text-brand font-bold text-lg mt-6 mb-2 border-b border-border pb-1">
                                {line}
                              </div>
                            );
                          }
                          return <div key={i}>{line}</div>;
                        })}
                        
                        <div className="mt-8 pt-6 border-t border-border">
                           <Button 
                             variant="outline" 
                             size="sm" 
                             className="w-full"
                             onClick={() => document.getElementById('contact')?.scrollIntoView()}
                           >
                             Book Consultation for Exact Quote
                           </Button>
                        </div>
                      </div>
                    )}
                  </div>
               </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;