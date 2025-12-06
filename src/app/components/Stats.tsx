'use client'
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Reveal from './Reveal';
import { useTheme } from '../context/ThemeContext';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 1100 },
  { name: 'Jul', value: 1300 },
];

const Stats: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section className="py-24 border-y border-border bg-page">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-bold mb-6 text-main">
                Data-Driven Results
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted text-lg mb-8 leading-relaxed">
                We focus on metrics that matter. Our clients typically see a 300% increase in digital engagement within the first 6 months of launching their new platform.
              </p>
            </Reveal>
            
            <div className="grid grid-cols-2 gap-8">
              {[
                { val: '50+', label: 'Enterprise Projects' },
                { val: '98%', label: 'Client Retention' },
                { val: '24/7', label: 'Support System' },
                { val: '4.9', label: 'Avg Rating' },
              ].map((stat, idx) => (
                <Reveal key={stat.label} delay={0.2 + (idx * 0.1)}>
                  <div>
                    <div className="text-4xl font-bold text-brand mb-2">{stat.val}</div>
                    <div className="text-sm text-muted uppercase tracking-wider">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal width="100%" delay={0.3}>
            {/* ✅ FIX: Outer container dengan height eksplisit */}
            <div className="bg-card border border-border rounded-3xl p-6 h-[400px] flex flex-col">
              <h3 className="text-lg font-medium mb-4 text-main/80">Average Client Traffic Growth</h3>
              
              {/* ✅ FIX: Chart container dengan flex-1 agar mengisi sisa ruang */}
              <div className="flex-1 w-full min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--bg-card)', 
                        borderColor: 'var(--border-color)', 
                        borderRadius: '8px', 
                        color: 'var(--text-main)' 
                      }}
                      itemStyle={{ color: 'var(--primary)' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Stats;