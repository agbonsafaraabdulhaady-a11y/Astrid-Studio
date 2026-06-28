export type ProjectType = 
  | 'graphics' 
  | 'website' 
  | 'branding' 
  | 'marketing' 
  | 'seo' 
  | 'content_mgmt' 
  | 'editing' 
  | 'writing' 
  | 'solutions' 
  | 'freelancing' 
  | 'social_media';

export interface ServiceDetail {
  id: ProjectType;
  title: string;
  description: string;
  basePriceNaira: number;
  baseDays: number;
  icon: string;
  technologies: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface CalculatorState {
  projectType: ProjectType;
  complexity: 'simple' | 'medium' | 'premium';
  urgency: 'standard' | 'fast' | 'express';
  locationFocus: 'local' | 'national' | 'global';
}

export interface LeadForm {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectBrief: string;
  estimateSelected: string;
}
