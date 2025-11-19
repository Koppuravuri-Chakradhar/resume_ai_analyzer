
import React, { useState, useRef } from 'react';
import { FileText, Briefcase, Loader2, AlertCircle, UploadCloud, X, FileType, ArrowRight, Sparkles } from 'lucide-react';
import { ResumeFile } from '../types';

interface InputSectionProps {
  onSubmit: (resume: ResumeFile, jd: string) => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [resumeFile, setResumeFile] = useState<ResumeFile | null>(null);
  const [jd, setJd] = useState('');
  const [error, setError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File) => {
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain'
    ];
    
    if (!validTypes.includes(file.type)) {
      setError("Please upload a PDF, DOCX, or TXT file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("File size should be less than 5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const base64 = result.split(',')[1];
      
      setResumeFile({
        base64,
        mimeType: file.type,
        name: file.name
      });
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeFile) {
      setError("Please upload your resume.");
      return;
    }
    if (!jd.trim()) {
      setError("Please provide the job description.");
      return;
    }
    setError('');
    onSubmit(resumeFile, jd);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Ready to Optimize?</h2>
        <p className="text-slate-600 text-lg">Upload your details below to unlock AI-powered insights.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Resume Upload */}
        <div className="group bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-1 overflow-hidden hover:border-violet-200 transition-colors">
           <div className="h-full bg-slate-50/50 rounded-[20px] p-6 flex flex-col">
              <div className="flex items-center mb-4 gap-3">
                <div className="p-2 bg-violet-100 rounded-lg text-violet-600">
                  <FileText className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-xl text-slate-800">Resume Upload</h3>
              </div>
              
              <div 
                className={`flex-1 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isDragging 
                    ? 'border-violet-500 bg-violet-50/50 scale-[0.99]' 
                    : resumeFile 
                      ? 'border-emerald-400 bg-emerald-50/30' 
                      : 'border-slate-300 hover:border-violet-400 hover:bg-white'
                }`}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => !resumeFile && fileInputRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept=".pdf,.docx,.txt"
                  onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
                />

                {resumeFile ? (
                  <div className="text-center p-6 animate-in fade-in zoom-in duration-300 relative z-10">
                    <div className="w-20 h-20 bg-white shadow-lg shadow-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileType size={40} />
                    </div>
                    <p className="font-bold text-slate-800 text-lg truncate max-w-[200px] mx-auto">{resumeFile.name}</p>
                    <div className="flex items-center justify-center text-emerald-600 mt-2 text-sm font-medium bg-emerald-100 px-3 py-1 rounded-full w-fit mx-auto">
                      <Check size={14} className="mr-1" /> Uploaded Successfully
                    </div>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setResumeFile(null);
                        setError('');
                      }}
                      className="mt-6 px-5 py-2.5 bg-white border border-red-100 text-red-500 rounded-xl text-sm font-bold hover:bg-red-50 hover:border-red-200 transition-all flex items-center mx-auto shadow-sm"
                    >
                      <X size={16} className="mr-2" /> Replace File
                    </button>
                  </div>
                ) : (
                  <div className="text-center p-8 relative z-10">
                    <div className="w-20 h-20 bg-white shadow-lg shadow-violet-100 text-violet-500 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                      <UploadCloud size={40} />
                    </div>
                    <p className="font-bold text-slate-700 text-lg mb-2">Click or Drag Resume</p>
                    <p className="text-slate-400 text-sm">PDF, Word, or TXT (Max 5MB)</p>
                  </div>
                )}
              </div>
           </div>
        </div>

        {/* Job Description Input */}
        <div className="group bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 p-1 overflow-hidden hover:border-indigo-200 transition-colors">
           <div className="h-full bg-slate-50/50 rounded-[20px] p-6 flex flex-col">
             <div className="flex items-center mb-4 gap-3">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <Briefcase className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-xl text-slate-800">Job Description</h3>
            </div>
            <div className="relative flex-1">
              <textarea
                className="w-full h-full min-h-[300px] p-6 rounded-2xl bg-white border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 resize-none text-slate-700 leading-relaxed transition-all shadow-inner text-sm scrollbar-hide"
                placeholder="Paste the full job description here..."
                value={jd}
                onChange={(e) => setJd(e.target.value)}
              ></textarea>
              <div className="absolute bottom-4 right-4 text-xs text-slate-400 bg-white px-2 py-1 rounded-md border border-slate-100 shadow-sm pointer-events-none">
                {jd.length > 0 ? `${jd.length} characters` : 'Waiting for text...'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="max-w-md mx-auto mt-8 bg-red-50 border-l-4 border-red-500 text-red-700 p-4 rounded-r-lg flex items-center shadow-sm animate-in slide-in-from-bottom-2">
          <AlertCircle className="h-5 w-5 mr-3 flex-shrink-0" />
          <p className="font-medium">{error}</p>
        </div>
      )}

      <div className="mt-12 text-center">
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className={`relative px-12 py-5 rounded-2xl text-white font-bold text-lg shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 overflow-hidden group ${
            isLoading 
            ? 'bg-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-violet-600 to-indigo-600 hover:shadow-indigo-400/40'
          }`}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <Loader2 className="animate-spin mr-3 h-6 w-6" /> Analyzing...
            </span>
          ) : (
            <span className="flex items-center justify-center">
              <Sparkles className="mr-2 h-5 w-5 animate-pulse" /> Run Smart Scan <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

function Check({ size, className }: { size: number, className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
    )
}

export default InputSection;
