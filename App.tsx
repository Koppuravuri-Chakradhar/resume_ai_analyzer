
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InputSection from './components/InputSection';
import ResultsDashboard from './components/ResultsDashboard';
import { analyzeResumeWithGemini } from './services/geminiService';
import { AtsAnalysisResult, AppState, ResumeFile } from './types';
import { AlertCircle, Linkedin } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LANDING);
  const [results, setResults] = useState<AtsAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStartAnalysis = () => {
    setAppState(AppState.INPUT);
    setError(null);
  };

  const handleAnalyze = async (resumeFile: ResumeFile, jdText: string) => {
    try {
      setAppState(AppState.ANALYZING);
      setError(null);
      const data = await analyzeResumeWithGemini(resumeFile, jdText);
      setResults(data);
      setAppState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setAppState(AppState.INPUT);
      setError(err instanceof Error ? err.message : "Something went wrong. Please check your API Key and try again.");
    }
  };

  const handleReset = () => {
    setResults(null);
    setAppState(AppState.INPUT);
    setError(null);
  };

  const handleNavigate = (state: AppState) => {
    setAppState(state);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-violet-200 selection:text-violet-900">
      <Navbar onNavigate={handleNavigate} currentState={appState} />

      <main className="flex-grow relative">
        {appState === AppState.LANDING && (
          <Hero onStart={handleStartAnalysis} />
        )}

        {(appState === AppState.INPUT || appState === AppState.ANALYZING) && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 pt-10">
             {error && (
              <div className="max-w-4xl mx-auto mb-8 px-4">
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-4 rounded-xl flex items-center shadow-sm">
                  <AlertCircle className="w-5 h-5 mr-3 text-red-600" />
                  <span className="font-medium">{error}</span>
                </div>
              </div>
            )}
            <InputSection 
              onSubmit={handleAnalyze} 
              isLoading={appState === AppState.ANALYZING} 
            />
          </div>
        )}

        {appState === AppState.RESULTS && results && (
          <ResultsDashboard 
            result={results} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
           <div className="mb-6 flex justify-center items-center gap-2">
             <div className="h-8 w-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold">AI</div>
             <span className="font-bold text-slate-800 text-xl">ResumeAI</span>
           </div>
          
          <div className="mb-6 space-y-2">
            <p className="text-slate-700 font-semibold text-lg">
              Designed & Developed by <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold">Koppuravuri Chakradhar</span>
            </p>
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap justify-center items-center gap-6 mt-6 text-sm text-slate-500 font-medium">
            <a href="#" className="hover:text-violet-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-violet-600 transition-colors">Terms of Service</a>
            <a 
              href="https://www.linkedin.com/in/koppuravuri-chakradhar/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-violet-600 bg-violet-50 px-4 py-2 rounded-full hover:bg-violet-100 hover:text-violet-800 transition-all duration-300"
            >
              <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
