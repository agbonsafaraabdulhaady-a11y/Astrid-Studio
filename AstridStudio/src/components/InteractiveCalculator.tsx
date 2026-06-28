import React, { useState, useEffect } from 'react';
import { CalculatorState, ProjectType } from '../types';
import { SERVICES, calculateQuote } from '../data';
import { 
  Check, 
  HelpCircle, 
  Sparkles, 
  Zap, 
  Clock, 
  TrendingUp, 
  ArrowRight,
  Globe,
  ShoppingBag,
  Smartphone,
  Layers,
  Cpu,
  Palette,
  Award,
  Search,
  Database,
  CheckSquare,
  PenTool,
  MessageSquare
} from 'lucide-react';

interface InteractiveCalculatorProps {
  onQuoteLocked: (quoteSummary: string) => void;
  selectedServicePreset?: ProjectType | null;
}

export default function InteractiveCalculator({
  onQuoteLocked,
  selectedServicePreset,
}: InteractiveCalculatorProps) {
  const [state, setState] = useState<CalculatorState>({
    projectType: 'website',
    complexity: 'medium',
    urgency: 'standard',
    locationFocus: 'local',
  });

  // Keep in sync with user selecting pre-sets from the Services Grid
  useEffect(() => {
    if (selectedServicePreset) {
      setState((prev) => ({ ...prev, projectType: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const result = calculateQuote(state);

  const handleTypeChange = (type: ProjectType) => {
    setState((prev) => ({ ...prev, projectType: type }));
  };

  const handleComplexityChange = (comp: 'simple' | 'medium' | 'premium') => {
    setState((prev) => ({ ...prev, complexity: comp }));
  };

  const handleUrgencyChange = (urg: 'standard' | 'fast' | 'express') => {
    setState((prev) => ({ ...prev, urgency: urg }));
  };

  const handleLocationChange = (loc: 'local' | 'national' | 'global') => {
    setState((prev) => ({ ...prev, locationFocus: loc }));
  };

  const triggerQuoteLock = () => {
    const summary = `Locked Estimate: ${result.selectedServiceTitle} [Complexity: ${state.complexity.toUpperCase()}, Urgency: ${state.urgency.toUpperCase()}, Target: ${state.locationFocus.toUpperCase()}] -> Price: ₦${result.estimatedPriceNaira.toLocaleString()} (~$${result.estimatedPriceUSD.toLocaleString()}) | Est. Delivery: ${result.estimatedDays} Days.`;
    onQuoteLocked(summary);
  };

  // Helper to get service icon
  const getServiceIcon = (id: ProjectType) => {
    switch (id) {
      case 'graphics':
        return <Palette className="w-5 h-5" />;
      case 'website':
        return <Globe className="w-5 h-5" />;
      case 'branding':
        return <Award className="w-5 h-5" />;
      case 'marketing':
        return <TrendingUp className="w-5 h-5" />;
      case 'seo':
        return <Search className="w-5 h-5" />;
      case 'content_mgmt':
        return <Database className="w-5 h-5" />;
      case 'editing':
        return <CheckSquare className="w-5 h-5" />;
      case 'writing':
        return <PenTool className="w-5 h-5" />;
      case 'solutions':
        return <Cpu className="w-5 h-5" />;
      case 'freelancing':
        return <Zap className="w-5 h-5" />;
      case 'social_media':
        return <MessageSquare className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="quote-calculator">
      {/* Configuration Controls Side */}
      <div className="lg:col-span-7 bg-[#071426] border border-white/10 rounded-2xl p-6 md:p-8 space-y-8 shadow-xl shadow-[#071426]/10">
        
        {/* Step 1: Solutions Niche */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase flex items-center gap-2 font-medium">
              <span className="bg-[#00CFFF]/10 text-[#00CFFF] px-1.5 py-0.5 rounded text-[10px]">01</span>
              Select Solution Niche
            </label>
            <span className="text-xs text-[#D9E3EA]/50 font-light">Choose primary need</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICES.map((srv) => {
              const isSelected = state.projectType === srv.id;
              return (
                <button
                  key={srv.id}
                  onClick={() => handleTypeChange(srv.id)}
                  className={`flex items-start text-left gap-3 p-3 rounded-xl border transition-all duration-300 group cursor-pointer ${
                    isSelected
                      ? 'border-[#00CFFF] bg-[#00CFFF]/10 text-white shadow-md shadow-[#00CFFF]/5'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02] text-[#D9E3EA] hover:bg-white/[0.04]'
                  }`}
                >
                  <div className={`p-2 rounded-lg shrink-0 ${
                    isSelected ? 'bg-[#00CFFF] text-[#071426]' : 'bg-white/5 text-[#D9E3EA]/85 group-hover:text-white'
                  }`}>
                    {getServiceIcon(srv.id)}
                  </div>
                  <div>
                    <h4 className="font-medium text-sm leading-tight mb-1 text-white">{srv.title}</h4>
                    <span className="text-[11px] text-[#D9E3EA]/70 line-clamp-2 leading-tight font-light">
                      {srv.description}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Complexity Scope */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase flex items-center gap-2 font-medium">
              <span className="bg-[#00CFFF]/10 text-[#00CFFF] px-1.5 py-0.5 rounded text-[10px]">02</span>
              Project Complexity & Scale
            </label>
            <span className="text-xs text-[#D9E3EA]/50 font-light">Influences features</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'simple', label: 'Startup Launch', desc: 'Core MVPs' },
              { id: 'medium', label: 'Astrid Studio Growth', desc: 'Custom CMS' },
              { id: 'premium', label: 'Enterprise Suite', desc: 'Highly Complex' },
            ].map((comp) => {
              const isSelected = state.complexity === comp.id;
              return (
                <button
                  key={comp.id}
                  onClick={() => handleComplexityChange(comp.id as any)}
                  className={`p-3 text-center rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#00CFFF] bg-[#00CFFF]/10 text-white'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02] text-[#D9E3EA]'
                  }`}
                >
                  <span className="block font-medium text-xs mb-0.5 text-white">{comp.label}</span>
                  <span className="block text-[10px] text-[#D9E3EA]/50 font-light">{comp.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Urgency / Fast Turnaround */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase flex items-center gap-2 font-medium">
              <span className="bg-[#00CFFF]/10 text-[#00CFFF] px-1.5 py-0.5 rounded text-[10px]">03</span>
              Delivery Turnaround Urgency
            </label>
            <span className="text-xs text-[#D9E3EA]/50 font-light">Express delivery options</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'standard', label: 'Standard', desc: 'Balanced pace' },
              { id: 'fast', label: 'Fast Track', desc: 'Priority queue' },
              { id: 'express', label: 'Express Delivery', desc: 'Critical rush' },
            ].map((urg) => {
              const isSelected = state.urgency === urg.id;
              return (
                <button
                  key={urg.id}
                  onClick={() => handleUrgencyChange(urg.id as any)}
                  className={`p-3 text-center rounded-xl border transition-all relative cursor-pointer ${
                    isSelected
                      ? 'border-[#00CFFF] bg-[#00CFFF]/10 text-white'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02] text-[#D9E3EA]'
                  }`}
                >
                  {urg.id !== 'standard' && (
                    <span className="absolute -top-2 right-2 bg-[#00CFFF] text-[#071426] text-[8px] font-semibold px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                      <Zap className="w-2 h-2 fill-current" /> Rush
                    </span>
                  )}
                  <span className="block font-medium text-xs mb-0.5 text-white">{urg.label}</span>
                  <span className="block text-[10px] text-[#D9E3EA]/50 font-light">{urg.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Audience Target Market */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-mono text-[#00CFFF] tracking-widest uppercase flex items-center gap-2 font-medium">
              <span className="bg-[#00CFFF]/10 text-[#00CFFF] px-1.5 py-0.5 rounded text-[10px]">04</span>
              Geographic & Target Scale
            </label>
            <span className="text-xs text-[#D9E3EA]/50 font-light">Database / Server scaling</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'local', label: 'Oyo State Local', desc: 'Ibadan focus' },
              { id: 'national', label: 'National Nigeria', desc: 'Wider audiences' },
              { id: 'global', label: 'Global Scale', desc: 'Multi-region nodes' },
            ].map((loc) => {
              const isSelected = state.locationFocus === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => handleLocationChange(loc.id as any)}
                  className={`p-3 text-center rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#00CFFF] bg-[#00CFFF]/10 text-white'
                      : 'border-white/10 hover:border-white/20 bg-white/[0.02] text-[#D9E3EA]'
                  }`}
                >
                  <span className="block font-medium text-xs mb-0.5 text-white">{loc.label}</span>
                  <span className="block text-[10px] text-[#D9E3EA]/50 font-light">{loc.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Dynamic Quotation Output Side */}
      <div className="lg:col-span-5 bg-[#071426] border border-[#00CFFF]/20 rounded-2xl p-6 md:p-8 relative overflow-hidden flex flex-col justify-between h-full min-h-[500px] backdrop-blur-sm shadow-xl shadow-[#071426]/15">
        {/* Subtle decorative grid background inside receipt */}
        <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />
        
        <div>
          {/* Header */}
          <div className="border-b border-white/10 pb-4 mb-6">
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#00CFFF] tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              DYNAMIC PROPOSAL ESTIMATE
            </div>
            <h3 className="text-xl font-display font-medium text-white leading-tight">
              {result.selectedServiceTitle}
            </h3>
            <p className="text-xs text-[#D9E3EA]/60 font-mono mt-1">
              Ref: AST-{(1000 + SERVICES.findIndex(s => s.title === result.selectedServiceTitle) * 115).toString(16).toUpperCase()}
            </p>
          </div>

          {/* Pricing Display */}
          <div className="space-y-1 mb-6 bg-white/[0.02] p-4 rounded-xl border border-white/5">
            <div className="text-[11px] font-mono text-[#7DE3FF] tracking-wider uppercase font-medium">Estimated Investment</div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-display font-medium text-white">
                ₦{result.estimatedPriceNaira.toLocaleString()}
              </span>
              <span className="text-sm font-medium text-[#D9E3EA]/50">NGN</span>
            </div>
            <div className="text-xs text-[#D9E3EA]/70 flex items-center gap-1.5 pt-1.5 border-t border-white/5 font-light">
              <span>≈ <strong className="text-white font-medium">${result.estimatedPriceUSD.toLocaleString()}</strong> USD</span>
              <span className="text-[10px] bg-white/5 px-1.5 py-0.2 rounded font-mono text-[#D9E3EA]/50">Rate: 1$=₦1,500</span>
            </div>
          </div>

          {/* Project Details Metrics */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/[0.01] p-3 rounded-lg border border-white/5 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#00CFFF]" />
              <div>
                <span className="block text-[10px] font-mono text-[#D9E3EA]/40 uppercase tracking-wider font-light">Turnaround Time</span>
                <span className="font-display font-medium text-sm text-white">{result.estimatedDays} Days</span>
              </div>
            </div>
            <div className="bg-white/[0.01] p-3 rounded-lg border border-white/5 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-[#00CFFF]" />
              <div>
                <span className="block text-[10px] font-mono text-[#D9E3EA]/40 uppercase tracking-wider font-light">Reliability Rating</span>
                <span className="font-display font-medium text-sm text-[#7DE3FF]">100% Guaranteed</span>
              </div>
            </div>
          </div>

          {/* Pricing Breakdown details (transparency USP focus) */}
          <div className="space-y-2 mb-6 text-xs border-t border-b border-white/10 py-4 font-light">
            <div className="flex justify-between">
              <span className="text-[#D9E3EA]/60">Base Engineering Cost:</span>
              <span className="font-mono text-white">₦{result.breakdown.basePrice.toLocaleString()}</span>
            </div>
            {result.breakdown.complexityAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-[#D9E3EA]/60 font-light">Complexity Scope Tier:</span>
                <span className="font-mono text-[#7DE3FF]">+₦{result.breakdown.complexityAdjustment.toLocaleString()}</span>
              </div>
            )}
            {result.breakdown.urgencyAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-[#D9E3EA]/60 font-light">Express Turnaround Allocation:</span>
                <span className="font-mono text-[#7DE3FF]">+₦{result.breakdown.urgencyAdjustment.toLocaleString()}</span>
              </div>
            )}
            {result.breakdown.scaleAdjustment > 0 && (
              <div className="flex justify-between">
                <span className="text-[#D9E3EA]/60 font-light">Database & Regional Scaling:</span>
                <span className="font-mono text-[#7DE3FF]">+₦{result.breakdown.scaleAdjustment.toLocaleString()}</span>
              </div>
            )}
          </div>

          {/* Technology Recommendations Stack */}
          <div className="mb-6">
            <span className="block text-[10px] font-mono text-[#D9E3EA]/40 uppercase tracking-wider mb-2 font-light">Recommended Modern Stack</span>
            <div className="flex flex-wrap gap-1.5">
              {result.technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="bg-[#00CFFF]/5 text-[#7DE3FF] border border-[#00CFFF]/10 text-[10px] font-mono px-2 py-0.5 rounded-full"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Lock Button */}
        <div>
          <button
            onClick={triggerQuoteLock}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] text-[#071426] font-medium text-sm hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer shadow-lg shadow-[#00CFFF]/5 group"
          >
            Claim This Custom Quote
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
          <span className="block text-[10px] text-center text-[#D9E3EA]/40 font-mono mt-2 flex items-center justify-center gap-1 font-light">
            <Check className="w-3 h-3 text-[#00CFFF]" /> Valid estimate under our Direct-To-Client strategy.
          </span>
        </div>

      </div>
    </div>
  );
}
