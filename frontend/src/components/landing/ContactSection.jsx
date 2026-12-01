import React, { useState } from 'react';
import { Wrench, Factory, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { publicAPI } from '../../utils/apiService';

export default function ContactSection() {
  const [contactFormStep, setContactFormStep] = useState(1);
  const [contactFormSubmitting, setContactFormSubmitting] = useState(false);
  const [contactFormData, setContactFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [contactFormError, setContactFormError] = useState('');

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white/35 border-t border-white/75">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE9FF] text-[#5145E5] text-[11px] font-extrabold uppercase tracking-[0.22em]">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#20264A] tracking-tight leading-tight">
                Ready to build your team or find your next opportunity?
              </h2>
              <p className="text-base sm:text-lg text-[#47507A] font-normal leading-relaxed">
                Send us a message.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: Wrench, label: 'Technical & Skilled Staffing', val: 'Technicians, engineers, and specialists', href: '#services' },
                { icon: Factory, label: 'Industrial Workforce', val: 'Manufacturing, logistics, maintenance, construction & plant ops', href: '#services' },
                { icon: Users, label: 'Staffing Solutions', val: 'Short-term staffing or permanent workforce integration', href: '#why-choose-us' }
              ].map((item, i) => (
                <a
                  href={item.href}
                  key={i}
                  className="flex items-center gap-4 group p-4 rounded-2xl bg-white/75 backdrop-blur-xl border border-white/90 hover:border-[#5145E5]/35 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="p-3 bg-[#EDE9FF] text-[#5145E5] rounded-xl group-hover:bg-gradient-to-br group-hover:from-[#5B4DF0] group-hover:to-[#2639C8] group-hover:text-white transition-all shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-extrabold text-[#5C648D] uppercase tracking-widest">{item.label}</p>
                    <p className="text-sm font-bold text-[#20264A] mt-0.5">{item.val}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white/90 backdrop-blur-2xl p-8 sm:p-10 lg:p-12 rounded-3xl border border-white shadow-[0_24px_60px_-16px_rgba(38,57,200,0.18)] h-full flex flex-col justify-center">
              {contactFormStep === 1 ? (
                <form onSubmit={async (e) => {
                  e.preventDefault();
                  setContactFormSubmitting(true);
                  setContactFormError('');
                  try {
                    await publicAPI.submitContact(contactFormData);
                    setContactFormStep(2);
                  } catch (err) {
                    setContactFormError(err.response?.data?.error?.message || 'Failed to submit inquiry. Please try again.');
                  } finally {
                    setContactFormSubmitting(false);
                  }
                }} className="space-y-6">
                  <div className="pb-4 border-b border-[#5145E5]/10">
                    <h3 className="text-xl font-extrabold text-[#20264A] tracking-tight">Send Us a Message</h3>
                    <p className="text-xs text-[#5C648D] mt-1">Fill out the details below and our team will respond promptly.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-[#20264A] uppercase tracking-wider ml-0.5 form-label">Your Name</label>
                      <input
                        type="text"
                        required
                        value={contactFormData.name}
                        onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                        placeholder="Alex Rivera"
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#5145E5]/20 shadow-sm font-medium text-[#20264A] placeholder:text-slate-400 outline-none focus:border-[#5145E5] focus:ring-2 focus:ring-[#5145E5]/20 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[11px] font-bold text-[#20264A] uppercase tracking-wider ml-0.5 form-label">Email Address</label>
                      <input
                        type="email"
                        required
                        value={contactFormData.email}
                        onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#5145E5]/20 shadow-sm font-medium text-[#20264A] placeholder:text-slate-400 outline-none focus:border-[#5145E5] focus:ring-2 focus:ring-[#5145E5]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-[#20264A] uppercase tracking-wider ml-0.5 form-label">Inquiry Topic</label>
                    <select
                      value={contactFormData.subject}
                      onChange={(e) => setContactFormData({ ...contactFormData, subject: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#5145E5]/20 shadow-sm font-medium text-[#20264A] outline-none focus:border-[#5145E5] focus:ring-2 focus:ring-[#5145E5]/20 transition-all"
                    >
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Technical & Skilled Staffing">Technical &amp; Skilled Staffing</option>
                      <option value="Industrial Workforce">Industrial Workforce</option>
                      <option value="Partnerships">Partnership Inquiry</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-[#20264A] uppercase tracking-wider ml-0.5 form-label">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={contactFormData.message}
                      onChange={(e) => setContactFormData({ ...contactFormData, message: e.target.value })}
                      placeholder="How can we help your team?"
                      className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#5145E5]/20 shadow-sm font-medium text-[#20264A] placeholder:text-slate-400 resize-none outline-none focus:border-[#5145E5] focus:ring-2 focus:ring-[#5145E5]/20 transition-all"
                    />
                  </div>

                  {contactFormError && (
                    <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-bold text-rose-600">
                      {contactFormError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={contactFormSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-[#5B4DF0] via-[#5145E5] to-[#2639C8] hover:brightness-110 text-white font-extrabold text-sm rounded-xl transition-all shadow-[0_12px_26px_-6px_rgba(81,69,229,0.45)] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {contactFormSubmitting ? "Sending..." : "Send Message"} <ArrowRight size={16} />
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-6 py-6">
                  <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto text-emerald-600">
                    <CheckCircle2 size={42} />
                  </div>
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">Inquiry Dispatched</span>
                    <h3 className="text-3xl font-extrabold text-[#20264A] tracking-tight leading-none">
                      Thank you, {contactFormData.name}!
                    </h3>
                    <p className="text-sm font-medium text-[#47507A] max-w-md mx-auto leading-relaxed">
                      We've received your request regarding <strong>{contactFormData.subject}</strong>. A confirmation has been recorded for <strong>{contactFormData.email}</strong>.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setContactFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
                      setContactFormStep(1);
                    }}
                    className="px-6 py-3 bg-[#20264A] hover:bg-[#2639C8] text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
