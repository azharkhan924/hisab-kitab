import React, { useState } from "react";
import NavHeader from "@/components/blocks/nav-header";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Mail, MessageCircle, Phone, Send, CheckCircle2 } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <AuroraBackground showRadialGradient={true} className="h-auto min-h-screen">
      <div className="z-50 relative w-full pt-8 px-4 flex flex-col items-center pb-20">
        <NavHeader />
        
        <div className="mt-20 max-w-5xl w-full grid md:grid-cols-5 gap-8">
          {/* Contact Info Card */}
          <div className="md:col-span-2 bg-white/40 shadow-2xl backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/20 flex flex-col justify-between">
            <div>
              <h1 className="text-5xl font-black text-gray-900 mb-6 tracking-tight leading-none">Get in Touch</h1>
              <p className="text-gray-700 text-lg leading-relaxed mb-10">
                Have questions or feedback? Azhar is here to help you master your 'Hisab'. 
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Email Azhar</h4>
                    <p className="font-bold text-gray-900">azharkhan.ak2303@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-green-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Call Directly</h4>
                    <p className="font-bold text-gray-900">+91 7067289757</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-2xl bg-black flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Location</h4>
                    <p className="font-bold text-gray-900">India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 bg-indigo-50 border border-indigo-100 rounded-3xl">
              <p className="text-sm text-indigo-900 font-medium leading-relaxed">
                "I aim to respond to all inquiries within 24 hours. Your financial journey matters." 
                <br /> <span className="block mt-2 font-black">— Azhar Khan</span>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 bg-white/60 shadow-2xl backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/20">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Message Sent!</h2>
                <p className="text-gray-600">Thanks for reaching out. Azhar will get back to you soon.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm font-bold text-indigo-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest ml-1">Your Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      required 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all" 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-widest ml-1">Subject</label>
                  <select className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all appearance-none cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Feature Request</option>
                    <option>Technical Support</option>
                    <option>Collaboration</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-500 uppercase tracking-widest ml-1">Your Message</label>
                  <textarea 
                    required 
                    rows={4} 
                    placeholder="How can Azhar help you today?" 
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-100 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-black text-white py-5 rounded-2xl font-black text-lg hover:bg-gray-800 transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  Send Message <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}

export default Contact;
