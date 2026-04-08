import React from "react";
import { motion } from "framer-motion";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Feature108 } from "@/components/blocks/shadcnblocks-com-feature108";
import NavHeader from "@/components/blocks/nav-header";
import { Zap, Shield, BarChart3, Receipt, Globe, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export function Home() {
  const customTabs = [
    {
      value: "tab-1",
      icon: <BarChart3 className="h-auto w-4 shrink-0" />,
      label: "Real-time Analytics",
      content: {
        badge: "Insights",
        title: "Visualize Your Spending Patterns",
        description:
          "Get instant clarity on where your money goes. Our real-time dashboard provides intuitive breakdowns of your income and expenses, helping you make smarter financial decisions effortlessly.",
        buttonText: "View Dashboard",
        buttonLink: "/dashboard",
        imageSrc: "https://images.unsplash.com/photo-1551288049-bbbda536ad34?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "Data Visualization",
      },
    },
    {
      value: "tab-2",
      icon: <Receipt className="h-auto w-4 shrink-0" />,
      label: "Smart Tracking",
      content: {
        badge: "Management",
        title: "Effortless Transaction Logging",
        description:
          "Log your daily transactions in seconds. Whether it's a quick coffee or a major investment, Hisab Kitab makes it easy to categorize and store every financial move with date-accurate precision.",
        buttonText: "Start Tracking",
        buttonLink: "/login",
        imageSrc: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2011&auto=format&fit=crop",
        imageAlt: "Expense Management",
      },
    },
    {
      value: "tab-3",
      icon: <Shield className="h-auto w-4 shrink-0" />,
      label: "Secure & Private",
      content: {
        badge: "Privacy First",
        title: "Your Data, Your Control",
        description:
          "Your financial information is sensitive. Hisab Kitab is built with a focus on local security and data integrity, ensuring your 'hisab' stays private and accessible only to you.",
        buttonText: "Learn More",
        buttonLink: "/about",
        imageSrc: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop",
        imageAlt: "Security Background",
      },
    },
  ];

  return (
    <AuroraBackground showRadialGradient={true} className="h-auto min-h-screen overflow-x-hidden">
      <div className="z-50 relative w-full pt-8 px-4">
        <NavHeader />
        
        <motion.div
          initial={{ opacity: 0.0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="relative flex flex-col gap-6 items-center justify-center px-4 py-24 text-center"
        >
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-2">
            <Heart className="w-4 h-4 text-indigo-500 fill-indigo-500" />
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Trusted by Modern Savers</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 drop-shadow-sm tracking-tighter">
            Smart Savings with <br /> <span className="text-indigo-600 italic">Hisab Kitab</span>
          </h1>
          <p className="font-medium text-lg md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Revolutionize how you manage your daily expenses. Experience the blend of simplicity and powerful data visualization in one elegant platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Link to="/login" className="bg-black text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-transform shadow-2xl flex items-center gap-2">
              Start Your Journey <Zap className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            </Link>
            <Link to="/about" className="bg-white/50 backdrop-blur-md border border-gray-200 text-black px-10 py-5 rounded-2xl font-bold hover:bg-white transition-colors">
              How It Works
            </Link>
          </div>
          
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl font-black text-gray-900">0%</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Commission</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl font-black text-gray-900">100%</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Privacy</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl font-black text-gray-900">24/7</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Accessibility</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl font-black text-gray-900">∞</span>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Insights</span>
            </div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto py-20">
          <Feature108 
            badge="Master Your Money"
            heading="Seamless Financial Control"
            description="Hisab Kitab simplifies the complexity of finance. Track, analyze, and optimize your money with ease."
            tabs={customTabs}
          />
        </div>

        {/* Why Choose Us Section */}
        <div className="max-w-6xl mx-auto py-32 px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black text-gray-900 mb-6 leading-tight">
                Why thousands of users <br /> choose Hisab Kitab.
              </h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex-shrink-0 flex items-center justify-center">
                    <Zap className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-1">Blazing Fast Entry</h4>
                    <p className="text-gray-600">No complex forms. Just type the amount and description, and you're done.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex-shrink-0 flex items-center justify-center">
                    <BarChart3 className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-1">Visual Summaries</h4>
                    <p className="text-gray-600">See your net balance at a glance with color-coded summaries for income and expense.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex-shrink-0 flex items-center justify-center">
                    <Globe className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-gray-900 mb-1">Available Everywhere</h4>
                    <p className="text-gray-600">Access your ledger from any device with our fully responsive web platform.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full"></div>
              <img 
                src="https://images.unsplash.com/photo-1580519542036-c47de6196ba5?q=80&w=2071&auto=format&fit=crop" 
                alt="Happy Financial Management" 
                className="relative rounded-3xl shadow-2xl border border-white/20 z-10"
              />
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="max-w-4xl mx-auto py-24 text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight">Ready to take control?</h2>
          <p className="text-gray-600 text-lg mb-8">Join the elite who manage their money the smart way.</p>
          <Link to="/login" className="bg-indigo-600 text-white px-12 py-5 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl inline-block">
            Get Started Now
          </Link>
          <div className="mt-20 pt-10 border-t border-gray-200 opacity-60">
            <p className="text-sm font-bold text-gray-500 uppercase tracking-[0.2em]">Designed & Developed with ❤️ by Azhar Khan</p>
          </div>
        </div>
      </div>
    </AuroraBackground>
  );
}

export default Home;
