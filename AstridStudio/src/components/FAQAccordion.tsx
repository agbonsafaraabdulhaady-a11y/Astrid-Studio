import React, { useState } from 'react';
import { FAQItem } from '../types';
import { ChevronDown, Plus, Minus } from 'lucide-react';

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<number | null>(1); // Default keep first item open for nice UX

  const toggleAccordion = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto" id="faq-section">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border rounded-xl transition-all duration-300 overflow-hidden ${
              isOpen
                ? 'border-[#00CFFF]/40 bg-[#071426] shadow-md shadow-[#00CFFF]/5'
                : 'border-white/10 hover:border-white/20 bg-[#071426]'
            }`}
          >
            <button
              onClick={() => toggleAccordion(item.id)}
              className="w-full flex items-center justify-between p-5 text-left font-display font-medium text-white hover:text-[#00CFFF] transition-colors focus:outline-none cursor-pointer"
            >
              <span className="text-sm md:text-base leading-snug">{item.question}</span>
              <div className={`p-1.5 rounded-full transition-all duration-300 ${
                isOpen ? 'bg-[#00CFFF] text-[#071426] rotate-180' : 'bg-white/5 text-[#D9E3EA]'
              }`}>
                <ChevronDown className="w-4 h-4" />
              </div>
            </button>
            
            {/* Smooth height transition wrapper */}
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-96 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'
              }`}
            >
              <div className="p-5 text-xs md:text-sm text-[#D9E3EA]/80 leading-relaxed bg-white/[0.01]">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
