import { ServiceDetail, Testimonial, FAQItem, CalculatorState } from './types';

export const SERVICES: ServiceDetail[] = [
  {
    id: 'graphics',
    title: 'Graphics Designs',
    description: 'Stunning brand identities, logos, brochures, social posts, and high-impact digital graphics customized around you.',
    basePriceNaira: 120000,
    baseDays: 5,
    icon: 'Palette',
    technologies: ['Figma', 'Adobe Illustrator', 'Photoshop', 'Canva Pro']
  },
  {
    id: 'website',
    title: 'Website Designs',
    description: 'Responsive Astrid Studio websites, landing pages, and interactive web presences optimized to convert visitors into loyal customers.',
    basePriceNaira: 280000,
    baseDays: 8,
    icon: 'Globe',
    technologies: ['React/Vite', 'Tailwind CSS', 'Framer Motion', 'Wordpress']
  },
  {
    id: 'branding',
    title: 'Branding',
    description: 'Comprehensive brand strategies, design guidelines, tone of voice, and visual assets built to establish market authority.',
    basePriceNaira: 250000,
    baseDays: 7,
    icon: 'Award',
    technologies: ['Brand Systems', 'Figma', 'Color Psychology', 'Brand Guidelines']
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'High-ROAS search and social marketing campaigns built to secure lead pipelines and drive recurring sales.',
    basePriceNaira: 180000,
    baseDays: 10,
    icon: 'TrendingUp',
    technologies: ['Google Ads', 'Facebook Ads Manager', 'Marketing Funnels', 'Analytics']
  },
  {
    id: 'seo',
    title: 'SEO',
    description: 'Advanced on-page, technical, and local search engine optimization to rank page #1 on search queries.',
    basePriceNaira: 150000,
    baseDays: 12,
    icon: 'Search',
    technologies: ['Google Search Console', 'Ahrefs', 'Technical Audits', 'Schema Markup']
  },
  {
    id: 'content_mgmt',
    title: 'Content Management',
    description: 'Seamless deployment of Headless CMS, content models, and custom administration panels to manage media easily.',
    basePriceNaira: 220000,
    baseDays: 7,
    icon: 'Database',
    technologies: ['Strapi', 'Sanity.io', 'Markdown', 'PostgreSQL']
  },
  {
    id: 'editing',
    title: 'Editing',
    description: 'Polishing, proofreading, and optimizing corporate copies, scripts, blogs, and marketing assets for maximum impact.',
    basePriceNaira: 80000,
    baseDays: 3,
    icon: 'CheckSquare',
    technologies: ['Proofreading', 'SEO Writing', 'Copy Editing', 'Grammarly Pro']
  },
  {
    id: 'writing',
    title: 'Writing',
    description: 'High-converting Astrid Studio copy, blogs, whitepapers, email newsletter flows, and business profiles.',
    basePriceNaira: 95000,
    baseDays: 4,
    icon: 'PenTool',
    technologies: ['Creative Copywriting', 'SEO Research', 'Storytelling', 'Technical Writing']
  },
  {
    id: 'solutions',
    title: 'Digital Solutions',
    description: 'End-to-end consulting, payment portal configurations, and systems architecture mapping for workflow productivity.',
    basePriceNaira: 320000,
    baseDays: 10,
    icon: 'Cpu',
    technologies: ['Paystack SDK', 'Flutterwave API', 'Automated Integrations', 'Consultancy']
  },
  {
    id: 'freelancing',
    title: 'Freelancing',
    description: 'Flexible, on-demand specialist hire for ad-hoc coding projects, design sprints, or quick maintenance updates.',
    basePriceNaira: 70000,
    baseDays: 2,
    icon: 'Zap',
    technologies: ['Hourly Support', 'Code Hotfixes', 'Design Sprints', 'Consultation']
  },
  {
    id: 'social_media',
    title: 'Social Media Management',
    description: 'Strategic social planning, design creation, analytics tracking, and direct community engagement across channels.',
    basePriceNaira: 160000,
    baseDays: 15,
    icon: 'MessageSquare',
    technologies: ['Buffer', 'Meta Suite', 'Grid Planning', 'Content Calendars']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Adeola Bakare',
    role: 'Managing Director',
    company: 'OyoAgritech Logistics',
    location: 'Ibadan, Oyo State',
    quote: 'Astrid Studio turned our logistics platform around in record time. Finding reliable local specialists was a massive headache until we partnered with them. Exceptional speed, absolute transparency, and clean, high-performance code.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 2,
    name: 'Funmi Alao',
    role: 'Founder & CEO',
    company: 'Bodija Wellness Hub',
    location: 'Bodija, Ibadan',
    quote: 'The interactive solution calculator on their site gave us an accurate breakdown upfront. True to their word, the team delivered our patients booking portal in exactly 12 days. The turnaround time is incredibly fast.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200'
  },
  {
    id: 3,
    name: 'Chinedu Okafor',
    role: 'Head of Growth',
    company: 'NexaRetail West Africa',
    location: 'Nigeria',
    quote: 'Astrid Studio stands out for their custom Astrid Studio designs and robust engineering. They did not dump a generic template on us—instead, they crafted a highly customized digital solution that integrated Paystack flawlessly.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200&h=200'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'How does Astrid Studio ensure such fast turnaround times?',
    answer: 'We operate with dedicated specialists and pre-optimized developer workflows. By bypassing bulky agency red tape, our engineers in Ibadan work in direct sync with clients, ensuring swift milestones and immediate updates.'
  },
  {
    id: 2,
    question: 'Do you offer physical meetings or consultation in Oyo State?',
    answer: 'Yes, absolutely! While we deliver robust cloud solutions worldwide, our physical core is in Ibadan. We are happy to meet at your office or a co-working space in Ibadan for high-alignment strategy sessions.'
  },
  {
    id: 3,
    question: 'Can we integrate local payment solutions like Paystack or Flutterwave?',
    answer: 'Yes, integration is a primary core capability. We specialize in configuring local credit card, bank transfer, and USSD gateways to ensure local and national customers can buy or book securely.'
  },
  {
    id: 4,
    question: 'What happens after the project is deployed?',
    answer: 'Every deployment is backed by a 30-day post-launch hyper-support window. We also offer continuous optimization retainers covering security audits, speed boosts, and feature upgrades.'
  },
  {
    id: 5,
    question: 'Are there any hidden costs in the quote estimates?',
    answer: 'Zero. We build our brand on transparency and direct communication. The custom quote you receive details the precise deliverables, tools, and labor hours, meaning what you see is exactly what you get.'
  }
];

export interface CalculationResult {
  estimatedPriceNaira: number;
  estimatedPriceUSD: number;
  estimatedDays: number;
  selectedServiceTitle: string;
  technologies: string[];
  breakdown: {
    basePrice: number;
    complexityAdjustment: number;
    urgencyAdjustment: number;
    scaleAdjustment: number;
  };
}

export function calculateQuote(state: CalculatorState): CalculationResult {
  const service = SERVICES.find((s) => s.id === state.projectType) || SERVICES[0];
  
  let complexityMultiplier = 1.0;
  if (state.complexity === 'medium') complexityMultiplier = 1.35;
  if (state.complexity === 'premium') complexityMultiplier = 1.85;

  let urgencyMultiplier = 1.0;
  let urgencyDaysDivider = 1.0;
  if (state.urgency === 'fast') {
    urgencyMultiplier = 1.2;
    urgencyDaysDivider = 1.3; // 30% reduction in delivery days
  }
  if (state.urgency === 'express') {
    urgencyMultiplier = 1.45;
    urgencyDaysDivider = 1.7; // 70% reduction in delivery days
  }

  let locationScaleMultiplier = 1.0;
  if (state.locationFocus === 'national') locationScaleMultiplier = 1.1;
  if (state.locationFocus === 'global') locationScaleMultiplier = 1.25;

  // Formula Calculations
  const basePrice = service.basePriceNaira;
  const priceAfterComplexity = basePrice * complexityMultiplier;
  const priceAfterUrgency = priceAfterComplexity * urgencyMultiplier;
  const finalPriceNaira = Math.round(priceAfterUrgency * locationScaleMultiplier);
  
  // Convert Naira to USD (Roughly 1 USD = 1,500 NGN)
  const finalPriceUSD = Math.round(finalPriceNaira / 1500);

  // Delivery Days Calculation
  const finalDays = Math.max(
    3,
    Math.round((service.baseDays * complexityMultiplier) / urgencyDaysDivider)
  );

  return {
    estimatedPriceNaira: finalPriceNaira,
    estimatedPriceUSD: finalPriceUSD,
    estimatedDays: finalDays,
    selectedServiceTitle: service.title,
    technologies: service.technologies,
    breakdown: {
      basePrice: basePrice,
      complexityAdjustment: Math.round(basePrice * (complexityMultiplier - 1)),
      urgencyAdjustment: Math.round(priceAfterComplexity * (urgencyMultiplier - 1)),
      scaleAdjustment: Math.round(priceAfterUrgency * (locationScaleMultiplier - 1))
    }
  };
}
