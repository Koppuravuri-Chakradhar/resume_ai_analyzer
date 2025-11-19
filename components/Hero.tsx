
import React from 'react';
import { ArrowRight, CheckCircle, Star, Zap, Shield } from 'lucide-react';

interface HeroProps {
  onStart: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart }) => {
  return (
    <div className="relative overflow-hidden pb-20">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-violet-50/80 via-fuchsia-50/50 to-transparent pointer-events-none"></div>
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-indigo-300/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-fuchsia-300/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 border border-violet-100 shadow-sm backdrop-blur-sm text-violet-700 text-sm font-semibold mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <Star className="h-4 w-4 text-yellow-400 mr-2 fill-yellow-400" />
            Ranked #1 AI Resume Analyzer in 2025
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Land Your Dream Job <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600">
              With AI Precision.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Don't let bots reject you. Our <strong>Gemini 2.5</strong> powered agent scans your resume against job descriptions to give you the unfair advantage.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <button 
              onClick={onStart}
              className="group relative inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 shadow-lg shadow-violet-200 hover:shadow-violet-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 group-hover:translate-x-full transition-transform duration-500 -skew-x-12 -translate-x-full"></span>
              Analyze Resume Free <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="inline-flex justify-center items-center px-8 py-4 text-lg font-bold rounded-2xl text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-violet-200 hover:text-violet-700 shadow-sm hover:shadow-md transition-all duration-300">
              View Sample Report
            </button>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
            {[
              { 
                title: "Instant ATS Scoring", 
                desc: "Get a 0-100 score based on real ATS algorithms.",
                icon: <Zap className="h-6 w-6 text-white" />,
                color: "bg-orange-500"
              },
              { 
                title: "Keyword Optimization", 
                desc: "Identify missing hard & soft skills instantly.",
                icon: <CheckCircle className="h-6 w-6 text-white" />,
                color: "bg-green-500"
              },
              { 
                title: "Smart Rewrites", 
                desc: "AI rewrites your bullets for maximum impact.",
                icon: <Shield className="h-6 w-6 text-white" />,
                color: "bg-blue-500"
              }
            ].map((feature, i) => (
              <div key={i} className="group bg-white/60 backdrop-blur-md p-6 rounded-2xl border border-white shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-violet-100/50 transition-all duration-300 hover:-translate-y-1">
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 shadow-lg rotate-3 group-hover:rotate-6 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
