'use client'

import React, { useState } from 'react';
import { Palette, Moon, Sun, Terminal, Gem } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Theme } from '../types';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themes: { id: Theme; icon: any; label: string }[] = [
    { id: 'cosmos', icon: Moon, label: 'Cosmos' },
    { id: 'light', icon: Sun, label: 'Light' },
    { id: 'matrix', icon: Terminal, label: 'Matrix' },
    { id: 'luxury', icon: Gem, label: 'Luxury' },
  ];

  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="flex flex-col gap-2 mb-2 animate-fade-in">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setTheme(t.id);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md shadow-lg transition-all border border-border ${
                theme === t.id 
                  ? 'bg-brand text-white' 
                  : 'bg-card text-muted hover:text-main hover:bg-white/10'
              }`}
            >
              <t.icon size={16} />
              <span className="text-sm font-medium">{t.label}</span>
            </button>
          ))}
        </div>
      )}
      
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full shadow-lg bg-card border border-border text-brand hover:scale-110 transition-all backdrop-blur-md"
        aria-label="Change Theme"
      >
        <Palette size={24} />
      </button>
    </div>
  );
};

export default ThemeSwitcher;