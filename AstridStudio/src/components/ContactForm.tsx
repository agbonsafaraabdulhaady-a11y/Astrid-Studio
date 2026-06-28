import React, { useState, useEffect } from 'react';
import { LeadForm } from '../types';
import { 
  CheckCircle, 
  Send, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  Lock, 
  User, 
  Mail, 
  PhoneCall, 
  Building2, 
  FileText,
  AlertTriangle,
  History,
  MapPin
} from 'lucide-react';

interface ContactFormProps {
  prefilledEstimate?: string;
  onFormSubmitSuccess?: () => void;
}

export default function ContactForm({ prefilledEstimate = '', onFormSubmitSuccess }: ContactFormProps) {
  const [form, setForm] = useState<LeadForm>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    projectBrief: '',
    estimateSelected: '',
  });

  const [errors, setErrors] = useState<Partial<LeadForm>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<any[]>([]);
  const [showInquiryHistory, setShowInquiryHistory] = useState(false);

  // Sync pre-filled estimate when user locks a quote from the calculator
  useEffect(() => {
    if (prefilledEstimate) {
      setForm((prev) => ({
        ...prev,
        estimateSelected: prefilledEstimate,
        projectBrief: prev.projectBrief || `Hi, we locked a custom estimate. Please consult us on this:\n${prefilledEstimate}`,
      }));
    }
  }, [prefilledEstimate]);

  // Load local enquiries history for authentic persistence
  useEffect(() => {
    try {
      const existing = localStorage.getItem('astrid_inquiries');
      if (existing) {
        setSavedInquiries(JSON.parse(existing));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof LeadForm]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<LeadForm> = {};
    if (!form.fullName.trim()) newErrors.fullName = 'Full Name is required.';
    
    if (!form.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (form.phone.length < 8) {
      newErrors.phone = 'Enter a valid phone number.';
    }

    if (!form.projectBrief.trim()) {
      newErrors.projectBrief = 'Please provide a small brief about your project.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate submission latency
    setTimeout(() => {
      const newInquiry = {
        ...form,
        id: Date.now(),
        date: new Date().toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        status: 'Awaiting Call / Email'
      };

      const updatedHistory = [newInquiry, ...savedInquiries];
      localStorage.setItem('astrid_inquiries', JSON.stringify(updatedHistory));
      setSavedInquiries(updatedHistory);

      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onFormSubmitSuccess) {
        onFormSubmitSuccess();
      }
    }, 1200);
  };

  const resetForm = () => {
    setForm({
      fullName: '',
      email: '',
      phone: '',
      company: '',
      projectBrief: '',
      estimateSelected: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="bg-[#071426] border border-white/10 rounded-2xl p-6 md:p-8 relative shadow-xl shadow-[#071426]/20 text-white" id="contact-panel">
      {/* Absolute top glowing line */}
      <div className="absolute top-0 left-10 right-10 h-[2px] bg-gradient-to-r from-transparent via-[#00CFFF] to-transparent" />
      
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="text-center mb-6">
            <h3 className="text-xl font-display font-medium text-white">
              Start Your Digital Solution Project
            </h3>
            <p className="text-xs text-[#D9E3EA]/60 mt-1 max-w-md mx-auto font-light">
              Fill out this quick form, and one of our key specialists will reach out with a direct quote within 2 hours.
            </p>
          </div>

          {/* Form Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#D9E3EA]/70 uppercase tracking-wider flex items-center gap-1">
                <User className="w-3 h-3 text-[#00CFFF]" /> Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="e.g. Kolawole Ibrahim"
                className={`w-full bg-[#071426]/60 text-white text-xs p-3 rounded-lg border focus:outline-none transition-all placeholder:text-[#D9E3EA]/35 ${
                  errors.fullName ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#00CFFF] focus:ring-1 focus:ring-[#00CFFF]'
                }`}
              />
              {errors.fullName && (
                <span className="text-[10px] text-red-500 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> {errors.fullName}
                </span>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#D9E3EA]/70 uppercase tracking-wider flex items-center gap-1">
                <Mail className="w-3 h-3 text-[#00CFFF]" /> Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. kolawoles@agency.ng"
                className={`w-full bg-[#071426]/60 text-white text-xs p-3 rounded-lg border focus:outline-none transition-all placeholder:text-[#D9E3EA]/35 ${
                  errors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#00CFFF] focus:ring-1 focus:ring-[#00CFFF]'
                }`}
              />
              {errors.email && (
                <span className="text-[10px] text-red-500 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> {errors.email}
                </span>
              )}
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#D9E3EA]/70 uppercase tracking-wider flex items-center gap-1">
                <PhoneCall className="w-3 h-3 text-[#00CFFF]" /> Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. +234 701 611 9427"
                className={`w-full bg-[#071426]/60 text-white text-xs p-3 rounded-lg border focus:outline-none transition-all placeholder:text-[#D9E3EA]/35 ${
                  errors.phone ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#00CFFF] focus:ring-1 focus:ring-[#00CFFF]'
                }`}
              />
              {errors.phone && (
                <span className="text-[10px] text-red-500 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> {errors.phone}
                </span>
              )}
            </div>

            {/* Company / Business Name */}
            <div className="space-y-1">
              <label className="text-[11px] font-mono text-[#D9E3EA]/70 uppercase tracking-wider flex items-center gap-1">
                <Building2 className="w-3 h-3 text-[#00CFFF]" /> Company Name (Optional)
              </label>
              <input
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="e.g. Oyo Ventures Ltd"
                className="w-full bg-[#071426]/60 text-white text-xs p-3 rounded-lg border border-white/10 focus:border-[#00CFFF] focus:outline-none focus:ring-1 focus:ring-[#00CFFF] transition-all placeholder:text-[#D9E3EA]/35"
              />
            </div>

          </div>

          {/* Locked estimate indicator (if any) */}
          {form.estimateSelected && (
            <div className="bg-[#00CFFF]/5 border border-[#00CFFF]/25 p-3 rounded-xl flex items-center justify-between text-xs animate-fade-in">
              <div className="flex items-center gap-2 text-[#00CFFF]">
                <Sparkles className="w-4 h-4 shrink-0 animate-pulse" />
                <span className="font-mono leading-tight text-[#D9E3EA]">Locked Proposal Estimate pre-loaded!</span>
              </div>
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, estimateSelected: '' }))}
                className="text-[10px] text-white/60 hover:text-[#00CFFF] font-mono underline"
              >
                Clear
              </button>
            </div>
          )}

          {/* Project Brief */}
          <div className="space-y-1">
            <label className="text-[11px] font-mono text-[#D9E3EA]/70 uppercase tracking-wider flex items-center gap-1">
              <FileText className="w-3 h-3 text-[#00CFFF]" /> Project Brief & Goals <span className="text-red-500">*</span>
            </label>
            <textarea
              name="projectBrief"
              value={form.projectBrief}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us what you want to achieve, standard deadlines, payment plans, target customer details..."
              className={`w-full bg-[#071426]/60 text-white text-xs p-3 rounded-lg border focus:outline-none transition-all resize-none placeholder:text-[#D9E3EA]/35 ${
                errors.projectBrief ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-white/10 focus:border-[#00CFFF] focus:ring-1 focus:ring-[#00CFFF]'
              }`}
            />
            {errors.projectBrief && (
              <span className="text-[10px] text-red-500 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> {errors.projectBrief}
              </span>
            )}
          </div>

          {/* Trust badges footer */}
          <div className="grid grid-cols-2 gap-2 text-[10px] text-[#D9E3EA]/50 font-mono py-1">
            <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5 text-[#00CFFF]" /> Secure 256-bit Encrypted</span>
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-[#00CFFF]" /> 100% Privacy Protected</span>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#00CFFF] to-[#7DE3FF] text-[#071426] font-medium text-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#00CFFF]/5 disabled:opacity-50 disabled:pointer-events-none"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-[#071426]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Deploying Enquiry...
              </>
            ) : (
              <>
                Submit Consultation Request
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      ) : (
        /* Form Success State */
        <div className="text-center py-8 px-4 space-y-6 animate-fade-in">
          <div className="inline-flex p-4 rounded-full bg-[#00CFFF]/10 border border-[#00CFFF]/30 text-[#00CFFF] mb-2 animate-bounce">
            <CheckCircle className="w-12 h-12" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-semibold text-white">Consultation Deployed!</h3>
            <p className="text-xs text-[#D9E3EA]/70 mt-2 max-w-md mx-auto">
              Your strategy proposal request has been logged successfully. A senior engineering manager from our Ibadan team will phone or email you in under 2 hours.
            </p>
          </div>

          <div className="bg-white/[0.03] p-4 rounded-xl border border-white/5 text-left text-xs max-w-sm mx-auto space-y-2 font-mono text-white animate-fade-in">
            <div className="text-[10px] text-[#00CFFF] uppercase tracking-wider mb-2">Submission Details:</div>
            <div><span className="text-white/60">Partner:</span> {form.fullName}</div>
            <div><span className="text-white/60">Email:</span> {form.email}</div>
            <div><span className="text-white/60">Phone:</span> {form.phone}</div>
            {form.company && <div><span className="text-white/60">Company:</span> {form.company}</div>}
            {form.estimateSelected && (
              <div className="pt-2 border-t border-white/5 mt-2 text-[#7DE3FF]">
                <span className="text-white/60">Locked Quote:</span> {form.estimateSelected}
              </div>
            )}
          </div>

          <div className="flex justify-center gap-4">
            <button
              onClick={resetForm}
              className="py-2.5 px-6 rounded-lg border border-[#00CFFF]/30 text-white text-xs font-semibold hover:bg-white/5 transition-all cursor-pointer"
            >
              Submit Another Inquiry
            </button>
          </div>
        </div>
      )}

      {/* Inquiry History Log Section (Trust & Transparency USP) */}
      {savedInquiries.length > 0 && (
        <div className="mt-8 pt-6 border-t border-white/10">
          <button
            type="button"
            onClick={() => setShowInquiryHistory(!showInquiryHistory)}
            className="flex items-center justify-between w-full text-xs font-mono text-[#00CFFF] hover:text-white transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-1.5 uppercase tracking-wider">
              <History className="w-4 h-4 text-[#00CFFF]" />
              Your Local Inquiry Session History ({savedInquiries.length})
            </span>
            <span className="underline text-white/80">{showInquiryHistory ? 'Hide' : 'Show'}</span>
          </button>

          {showInquiryHistory && (
            <div className="mt-4 space-y-3 max-h-48 overflow-y-auto pr-1">
              {savedInquiries.map((inq: any) => (
                <div key={inq.id} className="bg-white/[0.02] border border-white/10 p-3 rounded-xl flex items-center justify-between text-[11px] font-mono text-white">
                  <div className="space-y-1">
                    <div className="font-semibold text-white">{inq.fullName}</div>
                    <div className="text-[#D9E3EA]/50 flex items-center gap-3">
                      <span>{inq.date}</span>
                      <span className="flex items-center gap-1 text-[#D9E3EA]/80">
                        <MapPin className="w-3 h-3 text-[#00CFFF]" /> Ibadan Oyo State
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-[#00CFFF]/10 border border-[#00CFFF]/25 text-[#00CFFF] px-2 py-0.5 rounded text-[10px] font-semibold flex items-center gap-1">
                      <Clock className="w-3 h-3 animate-pulse" /> {inq.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
