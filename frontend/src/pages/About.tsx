import React from "react";
import NavHeader from "@/components/blocks/nav-header";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Shield, Target, Users, Code2, Globe, Link, Mail, Phone } from "lucide-react";

export function About() {
  return (
    <AuroraBackground showRadialGradient={true} className="h-auto min-h-screen">
      <div className="z-50 relative w-full pt-8 px-4 flex flex-col items-center pb-20">
        <NavHeader />
        
        <div className="mt-20 max-w-4xl w-full">
          <div className="bg-white/40 shadow-2xl backdrop-blur-2xl p-12 rounded-[2.5rem] border border-white/20 text-center">
            <h1 className="text-6xl font-black text-gray-900 mb-8 tracking-tight">Our Mission</h1>
            <p className="text-gray-700 text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
              Hisab Kitab was born from a simple need: To make financial tracking less clinical and more atmospheric. 
              We believe that managing your wealth should be as beautiful as growing it.
            </p>

            <div className="grid md:grid-cols-3 gap-8 text-left mb-20">
              <div className="p-6 bg-white/50 rounded-3xl border border-white/10">
                <Target className="w-10 h-10 text-indigo-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Clarity First</h3>
                <p className="text-sm text-gray-600">Eliminating the noise to provide you with the most essential metrics of your finance.</p>
              </div>
              <div className="p-6 bg-white/50 rounded-3xl border border-white/10">
                <Shield className="w-10 h-10 text-indigo-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Private by Design</h3>
                <p className="text-sm text-gray-600">Your financial data belongs to you. We focus on local-first security principles.</p>
              </div>
              <div className="p-6 bg-white/50 rounded-3xl border border-white/10">
                <Users className="w-10 h-10 text-indigo-600 mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">User Focused</h3>
                <p className="text-sm text-gray-600">Every feature is designed around the friction points of traditional ledger apps.</p>
              </div>
            </div>

            {/* Meet the Developer Section */}
            <div className="border-t border-gray-200 pt-16">
              <h2 className="text-4xl font-black text-gray-900 mb-8">Meet the Developer</h2>
              <div className="flex flex-col md:flex-row items-center gap-10 text-left bg-white/60 p-10 rounded-[2rem] border border-white/20 shadow-xl">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-4xl font-black shadow-lg flex-shrink-0">
                  AK
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900 mb-2">Azhar Khan</h3>
                  <p className="text-indigo-600 font-bold mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5" /> Full-Stack Developer
                  </p>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    I'm Azhar, the creator of Hisab Kitab. My passion lies in building functional tools that don't just solve problems, but also provide a delightful aesthetic experience. This project represents my vision of modern financial management.
                  </p>
                  <div className="flex flex-col gap-3 mt-4">
                    <p className="text-gray-600 flex items-center gap-2 text-sm">
                      <Mail className="w-4 h-4 text-red-500" /> azharkhan.ak2303@gmail.com
                    </p>
                    <p className="text-gray-600 flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-green-500" /> +91 7067289757
                    </p>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <a href="https://github.com/azharkhan-ak" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-900 text-white rounded-2xl hover:scale-110 transition-transform shadow-md">
                      <Globe className="w-6 h-6" />
                    </a>
                    <a href="#" className="p-3 bg-blue-600 text-white rounded-2xl hover:scale-110 transition-transform shadow-md">
                      <Link className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}

export default About;
