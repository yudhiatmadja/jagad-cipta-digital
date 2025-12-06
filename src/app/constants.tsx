import { Code, Layout, Smartphone, Globe, Rocket, BarChart3 } from 'lucide-react';
import { Service, Project, NavItem, Testimonial } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'web-dev',
    title: 'Custom Web Development',
    description: 'High-performance websites tailored to your brand using modern frameworks like React and Next.js.',
    icon: Globe,
    features: ['SPA & PWA', 'E-commerce Solutions', 'CMS Integration', 'API Development']
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Applications',
    description: 'Native-feeling mobile experiences for iOS and Android built with React Native and Flutter.',
    icon: Smartphone,
    features: ['Cross-platform', 'Offline Capable', 'Push Notifications', 'App Store Optimization']
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'User-centric designs that convert visitors into loyal customers through intuitive interfaces.',
    icon: Layout,
    features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems']
  },
  {
    id: 'digital-strategy',
    title: 'Digital Transformation',
    description: 'Modernize your business operations with custom software and automated workflows.',
    icon: BarChart3,
    features: ['Process Automation', 'Cloud Migration', 'Data Analytics', 'AI Integration']
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'FinTech Dashboard Pro',
    category: 'Web App',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    description: 'A comprehensive financial analytics dashboard for enterprise clients.'
  },
  {
    id: '2',
    title: 'E-Learning Platform',
    category: 'Education',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    description: 'Interactive learning management system connecting students and tutors.'
  },
  {
    id: '3',
    title: 'EcoMarket Mobile',
    category: 'Mobile App',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    description: 'Sustainable marketplace application for iOS and Android.'
  },
  {
    id: '4',
    title: 'Healthcare Connect',
    category: 'Web Platform',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    description: 'Telemedicine platform facilitating remote doctor consultations.'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote: "Jagad Cipta Digitaltransformed our outdated legacy system into a sleek, high-performance web platform. The team's attention to detail and technical expertise is unmatched in the region.",
    name: "Sarah Wijaya",
    role: "CTO",
    company: "FinTech Indonesia",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  {
    id: '2',
    quote: "We needed a mobile app that could handle thousands of concurrent users. CJD delivered a robust solution that hasn't faltered once. Their post-launch support is also incredible.",
    name: "Budi Santoso",
    role: "Product Manager",
    company: "RetailGo",
    avatarUrl: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    id: '3',
    quote: "The UI/UX design process was an eye-opener. They really took the time to understand our users. Our conversion rate increased by 40% within two months of the new site launch.",
    name: "Amanda Chen",
    role: "Marketing Director",
    company: "Lifestyle Brand Co.",
    avatarUrl: "https://i.pravatar.cc/150?u=a04258114e29026302d"
  }
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We dive deep into your business goals, target audience, and technical requirements.'
  },
  {
    number: '02',
    title: 'Design',
    description: 'Our creative team crafts visual prototypes and user journeys for your approval.'
  },
  {
    number: '03',
    title: 'Development',
    description: 'We write clean, scalable code using the latest technologies to build your solution.'
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description: 'We handle deployment and provide ongoing support to help you grow.'
  }
];
