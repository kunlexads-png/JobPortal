import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';
import { 
  Sparkles, 
  FileText, 
  Video, 
  DollarSign, 
  Award, 
  Compass, 
  Send, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function AICareerAssistantPage() {
  const { currentUser } = useAuthStore();
  const { jobs } = useJobStore();

  // Selected tool tab: 'resume' | 'cover' | 'interview' | 'salary' | 'gap' | 'match'
  const [activeTool, setActiveTool] = useState('resume');

  // Request variables
  const [targetJobTitle, setTargetJobTitle] = useState(currentUser?.profile?.title || 'React Developer');
  const [resumeText, setResumeText] = useState('');
  const [targetLocation, setTargetLocation] = useState('Remote');
  const [careerQuestion, setCareerQuestion] = useState('How can I transition from Frontend to Full-stack?');

  // Loading, success, error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiOutput, setAiOutput] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  // Prefill resume text from current user profile variables if available
  useEffect(() => {
    if (currentUser?.profile) {
      const prof = currentUser.profile;
      const skillsStr = prof.skills?.join(', ') || '';
      const expStr = prof.experience?.map((e: any) => `${e.title} at ${e.company} (${e.duration})`).join('\n') || '';
      const eduStr = prof.education?.map((e: any) => `${e.degree} at ${e.school} (${e.year})`).join('\n') || '';
      
      const constructedResume = `Name: ${currentUser.name}\nEmail: ${currentUser.email}\nJob Title: ${prof.title || ''}\n\n[SKILLS]\n${skillsStr}\n\n[WORK HISTORY]\n${expStr}\n\n[EDUCATION]\n${eduStr}`;
      setResumeText(constructedResume);
    }
  }, [currentUser]);

  // Copy to clipboard helper
  const handleCopyToClipboard = () => {
    if (aiOutput) {
      navigator.clipboard.writeText(aiOutput);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // API handler dispatcher
  const handleTriggerAI = async (endpoint: string, payload: any) => {
    setLoading(true);
    setError(null);
    setAiOutput(null);

    try {
      const response = await fetch(`/api/ai/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'The career assistant was unable to process your request.');
      }

      setAiOutput(data.text);
    } catch (err: any) {
      setError(err.message || 'The backend assistant returned a fatal timeout error.');
    } finally {
      setLoading(false);
    }
  };

  // Dispatchers
  const runResumeReview = () => {
    if (!resumeText.trim()) {
      setError('Please provide resume details to perform the keyword review.');
      return;
    }
    handleTriggerAI('resume-review', { resumeText, targetJobTitle });
  };

  const runCoverLetterGenerator = () => {
    const jobListingsStr = jobs.slice(0, 3).map(j => `${j.title} at ${j.companyName} in ${j.location}`).join('\n');
    const userSummary = `Applicant: ${currentUser?.name || 'Candidate'}. Title: ${targetJobTitle}. Skills: ${currentUser?.profile?.skills?.join(', ') || 'React'}`;
    handleTriggerAI('cover-letter', { jobDetails: jobListingsStr, userProfile: userSummary });
  };

  const runInterviewPrep = () => {
    handleTriggerAI('interview-prep', { 
      jobTitle: targetJobTitle, 
      companyName: 'Corporate Recruiter', 
      jobDescription: 'Seeking expert who is great in modern development stacks' 
    });
  };

  const runSalaryEstimates = () => {
    handleTriggerAI('salary-suggestions', { jobTitle: targetJobTitle, location: targetLocation });
  };

  const runSkillGapAnalysis = () => {
    handleTriggerAI('skill-recommendations', { 
      targetRole: targetJobTitle, 
      currentSkills: currentUser?.profile?.skills || ['React', 'CSS'] 
    });
  };

  const runJobMatchAdvise = () => {
    const resumeSummary = `Skills: ${currentUser?.profile?.skills?.join(', ') || 'React, JS'}. Target: ${targetJobTitle}`;
    handleTriggerAI('job-match', { resumeSummary, jobListings: jobs });
  };

  // Render basic custom Markdown to styled HTML helper
  const renderMarkdownText = (text: string) => {
    if (!text) return null;
    
    // Split by lines and render
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headers: # or ##
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-sm font-bold text-gray-900 dark:text-white mt-4 mb-2">{line.replace('### ', '')}</h4>;
      }
      if (line.startsWith('## ') || line.startsWith('**## ')) {
        const cleaned = line.replace('## ', '').replace('**## ', '').replace('**', '');
        return <h3 key={idx} className="text-base font-extrabold text-indigo-600 dark:text-indigo-400 mt-5 mb-2 border-b border-gray-100 dark:border-gray-800 pb-1">{cleaned}</h3>;
      }
      if (line.startsWith('# ')) {
        return <h2 key={idx} className="text-lg font-black text-gray-900 dark:text-white mt-6 mb-3">{line.replace('# ', '')}</h2>;
      }

      // Bullet items: - or *
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const cleaned = line.trim().substring(2);
        return (
          <li key={idx} className="ml-4 list-disc text-xs text-gray-650 dark:text-gray-300 leading-relaxed my-1">
            {cleaned}
          </li>
        );
      }

      // Standard text line with potential bold replacements
      let formattedLine: React.ReactNode = line;
      if (line.includes('**')) {
        const parts = line.split('**');
        formattedLine = parts.map((part, i) => {
          // Odd indices are bolded
          return i % 2 === 1 ? <strong key={i} className="font-extrabold text-gray-900 dark:text-white">{part}</strong> : part;
        });
      }

      return <p key={idx} className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed min-h-[1rem] my-1">{formattedLine}</p>;
    });
  };

  return (
    <div className="space-y-8 animate-fade-in" id="ai-assistant-page">
      
      {/* Page header */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 text-white rounded-3xl p-6 md:p-8 shadow-lg border border-indigo-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center space-x-1 px-2.5 py-1 bg-white/10 text-yellow-300 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5 text-yellow-300 animate-spin" />
            <span>Gemini AI Career Co-Pilot</span>
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">AI Career Coach Terminal</h1>
          <p className="text-xs text-indigo-200 max-w-xl font-medium">
            Generate custom cover letters, review CV metrics, prepare for technical system design loops, and matching active openings.
          </p>
        </div>
      </div>

      {/* Main Grid: Sidebar + Interactive pane */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar Tools Selector */}
        <aside className="space-y-3">
          {[
            { id: 'resume', label: 'Resume Auditor', icon: FileText, desc: 'Score resume and CV keywords' },
            { id: 'cover', label: 'Cover Letter Builder', icon: Compass, desc: 'Architect tailored intro documents' },
            { id: 'interview', label: 'Technical Interview Prep', icon: Video, desc: 'Generate STAR method guides' },
            { id: 'salary', label: 'Salary & Equity Estimator', icon: DollarSign, desc: 'Estimate geographic salary brackets' },
            { id: 'gap', label: 'Skill Gap Analysis', icon: Award, desc: 'Map skills against target roles' },
            { id: 'match', label: 'Market Matchmaker', icon: Sparkles, desc: 'Rank active platform listings' }
          ].map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => {
                  setActiveTool(tool.id);
                  setAiOutput(null);
                  setError(null);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start space-x-3 cursor-pointer ${
                  activeTool === tool.id
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/10'
                    : 'bg-white border-gray-150 dark:bg-gray-900 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/40'
                }`}
                id={`ai-tab-${tool.id}`}
              >
                <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${activeTool === tool.id ? 'text-white' : 'text-indigo-500'}`} />
                <div className="space-y-0.5">
                  <p className="text-xs font-bold leading-none">{tool.label}</p>
                  <p className={`text-[10px] leading-relaxed ${activeTool === tool.id ? 'text-indigo-150' : 'text-gray-400'}`}>{tool.desc}</p>
                </div>
              </button>
            );
          })}
        </aside>

        {/* Dynamic Tool Workspace */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            
            {/* Context Inputs depend on Active Tool */}
            {activeTool === 'resume' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">AI Resume Auditor & Scorer</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Scan your CV contents against any target role to find formatting bugs and missing skills</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold uppercase tracking-wider mb-1.5">Target Job Title</label>
                    <input
                      type="text"
                      value={targetJobTitle}
                      onChange={(e) => setTargetJobTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 font-bold uppercase tracking-wider mb-1.5">Resume / CV Draft Text</label>
                  <textarea
                    rows={8}
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume or professional profile outline here..."
                    className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs leading-relaxed"
                  />
                </div>

                <button
                  onClick={runResumeReview}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-resume"
                >
                  <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                  <span>{loading ? 'Analyzing Credentials...' : 'Audit Resume Now'}</span>
                </button>
              </div>
            )}

            {activeTool === 'cover' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Tailored Cover Letter Architect</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Synthesize professional introductions mapping your background to our active catalog vacancies</p>
                </div>

                <div className="p-4 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 rounded-2xl text-xs leading-relaxed space-y-2">
                  <p className="font-semibold text-gray-900 dark:text-white">Active Vacancies scanned:</p>
                  <ul className="list-disc pl-4 text-gray-450 space-y-1">
                    {jobs.slice(0, 3).map((j, idx) => (
                      <li key={idx}>{j.title} at {j.companyName} ({j.location})</li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={runCoverLetterGenerator}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-cover"
                >
                  <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                  <span>{loading ? 'Architecting Cover Letter...' : 'Synthesize Cover Letter'}</span>
                </button>
              </div>
            )}

            {activeTool === 'interview' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Technical Interview Practice Loop</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Generate customized behavioral prompts (STAR format), system design challenges, and candidate questions</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold uppercase tracking-wider mb-1.5">Target Job Title</label>
                    <input
                      type="text"
                      value={targetJobTitle}
                      onChange={(e) => setTargetJobTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  onClick={runInterviewPrep}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-interview"
                >
                  <Video className="h-4 w-4 text-purple-400" />
                  <span>{loading ? 'Formulating Interview Challenges...' : 'Generate Prep Material'}</span>
                </button>
              </div>
            )}

            {activeTool === 'salary' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Market Salary & Equity Estimator</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Evaluate average salary bands, stock option ranges, and demand trends for any role</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold uppercase tracking-wider mb-1.5">Job Title</label>
                    <input
                      type="text"
                      value={targetJobTitle}
                      onChange={(e) => setTargetJobTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-400 font-bold uppercase tracking-wider mb-1.5">Metropolitan Location</label>
                    <input
                      type="text"
                      value={targetLocation}
                      onChange={(e) => setTargetLocation(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  onClick={runSalaryEstimates}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-salary"
                >
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                  <span>{loading ? 'Calculating Salary Scales...' : 'Estimate Salary Brackets'}</span>
                </button>
              </div>
            )}

            {activeTool === 'gap' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">AI Skill Gap Analysis</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Perform structured gap analysis comparing your current skills against target industry requirements</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold uppercase tracking-wider mb-1.5">Target Job Title</label>
                    <input
                      type="text"
                      value={targetJobTitle}
                      onChange={(e) => setTargetJobTitle(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  onClick={runSkillGapAnalysis}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-gap"
                >
                  <Award className="h-4 w-4 text-yellow-400" />
                  <span>{loading ? 'Running Gap Analysis...' : 'Perform Skill Gap Audit'}</span>
                </button>
              </div>
            )}

            {activeTool === 'match' && (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Automated Marketplace Matchmaker</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Review current live vacancies in our system directory, rankings and calculating individual fit rates</p>
                </div>

                <button
                  onClick={runJobMatchAdvise}
                  disabled={loading}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-md transition-colors flex items-center space-x-1.5 disabled:opacity-50"
                  id="ai-submit-match"
                >
                  <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
                  <span>{loading ? 'Scanning Platform Database...' : 'Match My Profile Now'}</span>
                </button>
              </div>
            )}

            {/* Error alerts */}
            {error && (
              <div className="flex items-start space-x-2 p-3 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-400 text-xs rounded-xl">
                <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Loading Spinner */}
            {loading && (
              <div className="py-12 text-center space-y-3" id="ai-loading-spinner">
                <RefreshCw className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto animate-spin" />
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest animate-pulse">Consulting Gemini-3.5 Models...</p>
              </div>
            )}

            {/* Real AI markdown outputs panel */}
            {aiOutput && (
              <div className="bg-gray-50/50 dark:bg-gray-800/20 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 space-y-4 animate-slide-up" id="ai-output-panel">
                <div className="flex justify-between items-center border-b pb-3 border-gray-100 dark:border-gray-800">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center space-x-1">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Gemini Generated Strategy Report</span>
                  </span>

                  <button
                    onClick={handleCopyToClipboard}
                    className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors flex items-center space-x-1 text-xs"
                    title="Copy Report to Clipboard"
                    id="ai-copy-button"
                  >
                    {isCopied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                    <span className="font-semibold text-[10px]">{isCopied ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>

                {/* Formatted Markdown viewer */}
                <div className="space-y-2 prose prose-sm dark:prose-invert">
                  {renderMarkdownText(aiOutput)}
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
