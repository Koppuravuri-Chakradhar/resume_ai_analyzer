
import React from 'react';
import { AtsAnalysisResult } from '../types';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, 
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import { 
  CheckCircle, XCircle, AlertTriangle, 
  Sparkles, Zap, FileOutput, Copy, Award, Layout, Target, Layers, ArrowLeft
} from 'lucide-react';

interface ResultsDashboardProps {
  result: AtsAnalysisResult;
  onReset: () => void;
}

const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onReset }) => {
  
  const scoreData = [
    { name: 'Score', value: result.score },
    { name: 'Gap', value: 100 - result.score },
  ];

  const breakdownData = [
    { name: 'Keywords', score: result.scoreBreakdown.keywords },
    { name: 'Experience', score: result.scoreBreakdown.experience },
    { name: 'Format', score: result.scoreBreakdown.formatting },
    { name: 'Impact', score: result.scoreBreakdown.impact },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981'; // emerald-500
    if (score >= 60) return '#f59e0b'; // amber-500
    return '#ef4444'; // red-500
  };

  const scoreColor = getScoreColor(result.score);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-violet-100 text-violet-700 text-xs font-bold uppercase tracking-wider">AI Report</span>
            <span className="text-slate-400 text-xs">|</span>
            <span className="text-slate-400 text-xs">{new Date().toLocaleDateString()}</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Analysis Results</h2>
        </div>
        <div className="flex gap-3 mt-4 md:mt-0">
          <button 
            onClick={onReset}
            className="px-5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl font-bold text-sm transition-colors flex items-center border border-slate-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> New Scan
          </button>
          <button className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold text-sm flex items-center shadow-lg shadow-violet-200 transition-all hover:-translate-y-0.5">
            <FileOutput className="w-4 h-4 mr-2" /> Export PDF
          </button>
        </div>
      </div>

      {/* Top Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-8">
        {/* Score Card */}
        <div className="md:col-span-4 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-500 to-fuchsia-500"></div>
           <h3 className="text-slate-500 font-semibold mb-4 uppercase tracking-widest text-xs">Overall ATS Score</h3>
           <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scoreData}
                    cx="50%"
                    cy="50%"
                    innerRadius={75}
                    outerRadius={95}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={10}
                    paddingAngle={2}
                  >
                    <Cell key="cell-0" fill={scoreColor} />
                    <Cell key="cell-1" fill="#f1f5f9" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-6xl font-extrabold text-slate-800" style={{ color: scoreColor }}>{result.score}</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full mt-2 uppercase tracking-wide ${
                  result.matchLevel === 'High' || result.matchLevel === 'Perfect' 
                    ? 'bg-emerald-100 text-emerald-700' 
                    : result.matchLevel === 'Medium'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {result.matchLevel} Match
                </span>
              </div>
           </div>
        </div>

        {/* Breakdown Chart */}
        <div className="md:col-span-5 bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col">
           <h3 className="text-slate-500 font-semibold mb-6 uppercase tracking-widest text-xs">Score Breakdown</h3>
           <div className="flex-1 w-full min-h-[180px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={breakdownData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{fontSize: 11, fill: '#94a3b8', fontWeight: 600}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontFamily: 'sans-serif'}} 
                  />
                  <Bar dataKey="score" radius={[6, 6, 6, 6]} barSize={40}>
                    {breakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={getScoreColor(entry.score)} opacity={0.9} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Quick Stats / Key Issues */}
        <div className="md:col-span-3 grid grid-rows-2 gap-6">
             {/* Stat 1 */}
             <div className="bg-white p-6 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-red-50 rounded-full z-0"></div>
                <div className="relative z-10">
                   <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-red-500" />
                      <span className="text-xs font-bold text-slate-400 uppercase">Missing Keywords</span>
                   </div>
                   <span className="text-4xl font-extrabold text-slate-800">{result.missingKeywords.length}</span>
                   <p className="text-xs text-slate-500 mt-1">Critical skills missing</p>
                </div>
             </div>

             {/* Stat 2 */}
             <div className="bg-white p-6 rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-20 h-20 bg-amber-50 rounded-full z-0"></div>
                <div className="relative z-10">
                   <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-5 h-5 text-amber-500" />
                      <span className="text-xs font-bold text-slate-400 uppercase">Issues Found</span>
                   </div>
                   <span className="text-4xl font-extrabold text-slate-800">{result.formattingIssues.length + result.improvements.length}</span>
                   <p className="text-xs text-slate-500 mt-1">Formatting & Content</p>
                </div>
             </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Skills & Keywords */}
        <div className="lg:col-span-1 space-y-6">
          {/* Skills Analysis */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center">
              <Layers className="w-5 h-5 text-violet-500 mr-2" />
              Skills Detected
            </h3>
            
            <div className="mb-6">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Hard Skills</p>
              <div className="flex flex-wrap gap-2">
                {result.skills.hard.length > 0 ? result.skills.hard.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold border border-slate-200">
                    {skill}
                  </span>
                )) : <span className="text-sm text-slate-400 italic">No hard skills detected.</span>}
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Soft Skills</p>
              <div className="flex flex-wrap gap-2">
                {result.skills.soft.length > 0 ? result.skills.soft.map((skill, i) => (
                  <span key={i} className="px-2.5 py-1 bg-violet-50 text-violet-700 rounded-md text-xs font-semibold border border-violet-100">
                    {skill}
                  </span>
                )) : <span className="text-sm text-slate-400 italic">No soft skills detected.</span>}
              </div>
            </div>
          </div>

           {/* Missing Keywords Detail */}
           <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-4 -mt-4"></div>
            <h3 className="font-bold text-slate-800 mb-4 flex items-center relative z-10">
              <Target className="w-5 h-5 text-red-500 mr-2" />
              Missing Keywords
            </h3>
            <p className="text-sm text-slate-600 mb-4 relative z-10">Add these to your resume to boost your match score:</p>
            <div className="flex flex-wrap gap-2 relative z-10">
              {result.missingKeywords.map((keyword, i) => (
                <span key={i} className="px-2.5 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-semibold border border-red-100 flex items-center">
                  <XCircle className="w-3 h-3 mr-1.5" /> {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Analysis & Improvements */}
        <div className="lg:col-span-2 space-y-6">
           
           {/* Summary Analysis */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4 flex items-center">
              <Sparkles className="w-5 h-5 text-fuchsia-500 mr-2" />
              Executive Summary
            </h3>
            <p className="text-slate-700 leading-relaxed text-sm bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              {result.summaryAnalysis}
            </p>
          </div>

          {/* Tailored Summary */}
          <div className="bg-gradient-to-br from-violet-600 to-indigo-600 p-8 rounded-3xl text-white shadow-lg shadow-indigo-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg flex items-center">
                <Zap className="w-5 h-5 text-yellow-300 mr-2 fill-yellow-300" />
                Suggested Profile Summary
              </h3>
              <button 
                onClick={() => navigator.clipboard.writeText(result.tailoredSummary)}
                className="text-xs bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3 py-1.5 rounded-lg flex items-center transition-colors font-semibold backdrop-blur-sm"
              >
                <Copy className="w-3 h-3 mr-2" /> Copy
              </button>
            </div>
            <div className="p-6 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
               <p className="text-sm text-indigo-50 leading-relaxed italic">
                "{result.tailoredSummary}"
              </p>
            </div>
          </div>

          {/* Improvements List */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 flex items-center text-xl px-2">
              <Award className="w-6 h-6 text-amber-500 mr-2" />
              Recommended Improvements
            </h3>
            
            {result.improvements.map((imp, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 group">
                <div className={`px-6 py-3 border-b border-slate-50 flex justify-between items-center ${
                  imp.priority === 'High' ? 'bg-red-50/30' : 'bg-slate-50/50'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-700 text-sm">{imp.section}</span>
                    {imp.priority === 'High' && (
                      <span className="text-[10px] font-bold bg-red-100 text-red-600 px-2 py-0.5 rounded-full uppercase tracking-wide flex items-center gap-1">
                         High Priority
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="p-6 grid md:grid-cols-1 gap-6">
                  <div className="space-y-6">
                    {/* Comparison Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <div className="space-y-2">
                         <div className="flex items-center justify-between">
                           <span className="text-xs font-bold text-red-400 uppercase">Original</span>
                         </div>
                         <div className="p-4 bg-red-50/30 rounded-xl text-slate-600 text-sm border border-red-100/50 min-h-[80px]">
                           {imp.original}
                         </div>
                       </div>
                       
                       <div className="space-y-2">
                         <div className="flex items-center justify-between">
                           <span className="text-xs font-bold text-emerald-600 uppercase flex items-center">
                             <Sparkles className="w-3 h-3 mr-1" /> AI Rewrite
                           </span>
                         </div>
                         <div className="p-4 bg-emerald-50/50 rounded-xl text-slate-800 text-sm border border-emerald-100/50 shadow-sm font-medium min-h-[80px]">
                           {imp.improved}
                         </div>
                       </div>
                    </div>

                    <div className="flex items-start gap-3 text-sm text-slate-500 bg-slate-50 p-4 rounded-xl">
                      <div className="p-1 bg-indigo-100 rounded-full text-indigo-600 mt-0.5">
                        <Layout className="w-3 h-3" />
                      </div>
                      <div>
                        <span className="font-bold text-slate-700 text-xs uppercase block mb-1">The Fix:</span>
                        {imp.explanation}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsDashboard;
