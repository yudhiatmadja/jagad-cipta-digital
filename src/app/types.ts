import { LucideIcon } from 'lucide-react';

export type Theme = 'cosmos' | 'light' | 'matrix' | 'luxury';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
}

export enum ChatState {
  IDLE,
  THINKING,
  ERROR,
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
}

export interface ProjectEstimationParams {
  type: string;
  features: string;
  deadline: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}