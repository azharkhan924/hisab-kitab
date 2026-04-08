import React from 'react';
import { useAuth } from '@/context/AuthContext';
import NavHeader from '@/components/blocks/nav-header';
import { AuroraBackground } from '@/components/ui/aurora-background';
import { User, Mail, Calendar, Settings, ShieldCheck } from 'lucide-react';

export function Profile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <AuroraBackground showRadialGradient={true} className="h-auto min-h-screen">
      <div className="z-50 relative w-full pt-8 px-4 sm:px-6 lg:px-8 pb-20">
        <NavHeader />
        
        <div className="max-w-4xl mx-auto mt-12 bg-white/30 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-5xl font-bold shadow-lg border-4 border-white/50">
              {user.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
                {user.name}
              </h1>
              <p className="text-indigo-600 font-medium text-lg">Account Holder</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 border-b border-gray-200 pb-2">
                <User className="w-6 h-6 text-indigo-500" /> Personal Details
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/50 p-4 rounded-2xl border border-white/40 shadow-sm">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Email Address</p>
                    <p className="text-gray-800 font-medium">{user.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 bg-white/50 p-4 rounded-2xl border border-white/40 shadow-sm">
                  <Calendar className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Member Since</p>
                    <p className="text-gray-800 font-medium">April 2026</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2 border-b border-gray-200 pb-2">
                <ShieldCheck className="w-6 h-6 text-indigo-500" /> Security
              </h2>
              
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between gap-4 bg-white/50 p-4 rounded-2xl border border-white/40 shadow-sm hover:bg-white/70 transition-colors group">
                  <div className="flex items-center gap-4">
                    <Settings className="w-5 h-5 text-gray-400 group-hover:rotate-45 transition-transform" />
                    <div className="text-left">
                      <p className="text-gray-800 font-medium">Account Settings</p>
                      <p className="text-xs text-gray-500 font-medium">Manage your privacy and account</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-indigo-600/10 border border-indigo-200 p-6 rounded-2xl text-center">
            <p className="text-indigo-700 font-medium">Your financial data is encrypted and stored securely.</p>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}

export default Profile;
