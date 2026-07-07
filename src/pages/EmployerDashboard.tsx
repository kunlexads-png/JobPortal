import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';
import { useApplicationStore } from '../store/applicationStore';
import { useCompanyStore } from '../store/companyStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  Briefcase, 
  Users, 
  Video, 
  Plus, 
  Trash, 
  Calendar, 
  Clock, 
  Check, 
  X, 
  Sparkles, 
  FileText, 
  Sliders, 
  ChevronRight, 
  TrendingUp,
  AlertCircle,
  Building
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency, getStatusColor, getStatusLabel } from '../utils/helpers';
import { ApplicationStatus, Job } from '../types';

export default function EmployerDashboard() {
  const { currentUser } = useAuthStore();
  const { jobs, postJob, deleteJob } = useJobStore();
  const { applications, updateApplicationStatus, scheduleInterview } = useApplicationStore();
  const { companies, updateCompany } = useCompanyStore();
  const { addNotification } = useNotificationStore();

  if (!currentUser) return null;

  // Tabs: 'overview' | 'post' | 'applicants' | 'company'
  const [activeTab, setActiveTab] = useState('overview');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Filters
  const employerJobs = jobs.filter((j) => j.companyId === currentUser.companyId);
  const employerJobIds = employerJobs.map((j) => j.id);
  const employerApps = applications.filter((app) => employerJobIds.includes(app.jobId));
  const pendingInterviews = employerApps.filter((app) => app.status === 'interview_scheduled');

  // Find company
  const company = companies.find((c) => c.id === currentUser.companyId) || {
    id: currentUser.companyId || 'company-1',
    name: 'Stripe',
    logo: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=120&auto=format&fit=crop&q=60',
    description: 'Financial infrastructure provider for the internet.',
    industry: 'Financial Technology (FinTech)',
    size: '10,000+ Employees',
    website: 'https://stripe.com'
  };

  // Recharts candidate analytics
  const analyticsData = employerJobs.map((job) => {
    const appCount = applications.filter((app) => app.jobId === job.id).length;
    return {
      name: job.title.slice(0, 15),
      applicants: appCount
    };
  });

  // Create Job Form States
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Software Development');
  const [newEmpType, setNewEmpType] = useState('Full-time');
  const [newExpLevel, setNewExpLevel] = useState('Senior Level');
  const [newSalaryMin, setNewSalaryMin] = useState(100000);
  const [newSalaryMax, setNewSalaryMax] = useState(150000);
  const [newLocation, setNewLocation] = useState('San Francisco, CA');
  const [newDesc, setNewDesc] = useState('');
  const [newSkillsStr, setNewSkillsStr] = useState('React, TypeScript, Redux, Tailwind');

  // Company Settings form state
  const [compName, setCompName] = useState(company.name);
  const [compLogo, setCompLogo] = useState(company.logo);
  const [compDesc, setCompDesc] = useState(company.description);
  const [compIndustry, setCompIndustry] = useState(company.industry);
  const [compSize, setCompSize] = useState(company.size);
  const [compWebsite, setCompWebsite] = useState(company.website);

  // Interview Scheduler Modal / Form states
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [interviewDate, setInterviewDate] = useState('2026-10-15');
  const [interviewTime, setInterviewTime] = useState('10:00 AM');
  const [interviewNotes, setInterviewNotes] = useState('Technical live-coding session');
  const [interviewUrl, setInterviewUrl] = useState('https://meet.google.com/mock-id');

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const skillsArray = newSkillsStr.split(',').map((s) => s.trim()).filter(Boolean);

    postJob({
      title: newTitle,
      companyId: company.id,
      companyName: company.name,
      companyLogo: company.logo,
      category: newCategory,
      location: newLocation,
      salaryMin: Number(newSalaryMin),
      salaryMax: Number(newSalaryMax),
      employmentType: newEmpType as any,
      experienceLevel: newExpLevel as any,
      description: newDesc,
      skillsRequired: skillsArray,
      responsibilities: ['Architect high-quality web pages', 'Provide mentorship to coworkers', 'Integrate stable API models'],
      requirements: ['BS in Computer Science or similar experience', 'Excellent grasp of TS & React', 'Ability to communicate concepts clearly'],
      benefits: ['Premium coverage health insurance', '401k with 4% corporate matching', 'Unlimited paid family leave'],
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    });

    setSuccessMessage('Job listing published and synchronized successfully.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Clear
    setNewTitle('');
    setNewDesc('');
    setNewSkillsStr('React, TypeScript');
    
    setTimeout(() => {
      setSuccessMessage(null);
      setActiveTab('overview');
    }, 2000);
  };

  const handleUpdateCompany = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompany(company.id, {
      name: compName,
      logo: compLogo,
      description: compDesc,
      industry: compIndustry,
      size: compSize,
      website: compWebsite
    });

    setSuccessMessage('Corporate company profile updated successfully.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const handleUpdateApplicantStatus = (appId: string, status: ApplicationStatus, name: string, title: string) => {
    updateApplicationStatus(appId, status);

    // Notify applicant Seeker John
    addNotification(
      'seeker-1',
      `Application Status Change`,
      `Your application for ${title} is now under "${getStatusLabel(status)}".`,
      'application'
    );

    setSuccessMessage(`Applicant status updated successfully.`);
    setTimeout(() => setSuccessMessage(null), 2500);
  };

  const handleTriggerScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppId) return;

    const targetApp = employerApps.find((app) => app.id === selectedAppId);
    if (!targetApp) return;

    scheduleInterview(selectedAppId, {
      date: interviewDate,
      time: interviewTime,
      method: 'video',
      notes: interviewNotes,
      joinUrl: interviewUrl
    });

    // Alert candidate Seeker John
    addNotification(
      targetApp.seekerId,
      'Interview Panel Booked',
      `Stripe has scheduled your video technical interview on ${interviewDate} at ${interviewTime}.`,
      'application'
    );

    setSelectedAppId(null);
    setSuccessMessage('Interview panel successfully scheduled and applicant notified.');
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="employer-dashboard-root">
      
      {/* Toast feedback */}
      {successMessage && (
        <div className="fixed top-20 right-6 z-50 flex items-center space-x-2 p-4 bg-emerald-500 text-white rounded-2xl shadow-xl animate-bounce">
          <Check className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold">{successMessage}</span>
        </div>
      )}

      {/* Corporate header block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-900 text-white p-6 md:p-8 rounded-3xl border border-gray-800 shadow-md">
        <div className="flex items-center space-x-4">
          <img
            src={company.logo}
            alt={company.name}
            className="h-16 w-16 rounded-2xl object-cover ring-2 ring-indigo-500/20 bg-white"
          />
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">{company.name}</h1>
            <p className="text-xs text-indigo-300 font-semibold">{company.industry} &bull; {company.size}</p>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex space-x-2 shrink-0">
          <button
            onClick={() => setActiveTab('post')}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-md flex items-center space-x-1"
          >
            <Plus className="h-4 w-4" />
            <span>Create Vacancy</span>
          </button>
        </div>
      </div>

      {/* 3 Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
            <Briefcase className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{employerJobs.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Active Vacancies</p>
          </div>
        </div>

        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl">
            <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{employerApps.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Candidates Applied</p>
          </div>
        </div>

        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-xl">
            <Video className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{pendingInterviews.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Scheduled Interviews</p>
          </div>
        </div>
      </div>

      {/* Tab controls */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 gap-2">
        {[
          { id: 'overview', label: 'Overview & Postings' },
          { id: 'post', label: 'Publish New Job' },
          { id: 'applicants', label: 'Candidates Pipeline' },
          { id: 'company', label: 'Company Profile' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-3 px-4 font-semibold text-xs border-b-2 rounded-t-lg -mb-[2px] transition-all ${
              activeTab === tab.id
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart on Left */}
          <div className="lg:col-span-2 space-y-6">
            <div className="dashboard-card space-y-6">
              <div>
                <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Candidates Applied per Vacancy</h2>
                <p className="text-xs text-gray-400">Comparing applicant counts across your active job postings</p>
              </div>

              <div className="h-64 w-full">
                {analyticsData.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-12">No data to display. Publish a vacancy first.</p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                      <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                      <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px' }} />
                      <Bar dataKey="applicants" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>

            {/* Active Postings Table */}
            <div className="dashboard-card space-y-4">
              <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Active Postings</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800 text-xs">
                  <thead className="bg-gray-50/50 dark:bg-gray-850 text-gray-400 font-bold uppercase">
                    <tr>
                      <th className="px-4 py-3 text-left">Vacancy Title</th>
                      <th className="px-4 py-3 text-left">Category</th>
                      <th className="px-4 py-3 text-left">Salary Range</th>
                      <th className="px-4 py-3 text-left">Applicants</th>
                      <th className="px-4 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-55 dark:divide-gray-800 text-gray-700 dark:text-gray-300">
                    {employerJobs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-xs text-gray-400">No vacancies published. Use the "Publish Job" tab.</td>
                      </tr>
                    ) : (
                      employerJobs.map((job) => {
                        const count = applications.filter((a) => a.jobId === job.id).length;
                        return (
                          <tr key={job.id} className="hover:bg-gray-50/20 dark:hover:bg-gray-800/25">
                            <td className="px-4 py-3 font-bold text-gray-900 dark:text-white">{job.title}</td>
                            <td className="px-4 py-3">{job.category}</td>
                            <td className="px-4 py-3 font-medium">{formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}</td>
                            <td className="px-4 py-3"><span className="px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 font-bold rounded-lg">{count} applicants</span></td>
                            <td className="px-4 py-3 text-right">
                              <button
                                onClick={() => deleteJob(job.id)}
                                className="p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-lg"
                                title="Delete Listing"
                                id={`delete-job-button-${job.id}`}
                              >
                                <Trash className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column (Notifications or quick summary) */}
          <div className="space-y-6">
            <div className="dashboard-card space-y-4">
              <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5">
                <Video className="h-5 w-5 text-indigo-500" />
                <span>Upcoming Interviews</span>
              </h2>

              <div className="space-y-3">
                {pendingInterviews.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center py-6">No scheduled technical interview loops today.</p>
                ) : (
                  pendingInterviews.map((app) => (
                    <div key={app.id} className="p-3 bg-gray-50 dark:bg-gray-800/40 rounded-xl border border-gray-100 dark:border-gray-800 space-y-2 text-xs">
                      <div className="flex justify-between font-semibold">
                        <span className="text-gray-900 dark:text-white">{app.seekerName}</span>
                        <span className="text-indigo-600">{app.interview?.time}</span>
                      </div>
                      <p className="text-[11px] text-gray-500">{app.jobTitle}</p>
                      <div className="flex items-center space-x-2 text-[10px] text-gray-400 pt-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{app.interview?.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'post' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm">
          <div className="border-b pb-4 mb-6">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Publish a Brand New Job Listing</h2>
            <p className="text-xs text-gray-500 mt-0.5">Define salary rates, job titles, and necessary keywords</p>
          </div>

          <form onSubmit={handlePostJob} className="space-y-6 text-sm" id="create-job-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Vacancy Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lead Full Stack Software Developer"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  id="create-job-title"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Job Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-950 dark:text-white"
                >
                  <option value="Software Development">Software Development</option>
                  <option value="Product Design">Product Design</option>
                  <option value="Marketing & Brand">Marketing & Brand</option>
                  <option value="Finance & Operations">Finance & Operations</option>
                  <option value="Customer Experience">Customer Experience</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Employment Type</label>
                <select
                  value={newEmpType}
                  onChange={(e) => setNewEmpType(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-950"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Remote">Remote</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Experience Level</label>
                <select
                  value={newExpLevel}
                  onChange={(e) => setNewExpLevel(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-905"
                >
                  <option value="Entry Level">Entry Level</option>
                  <option value="Mid Level">Mid Level</option>
                  <option value="Senior Level">Senior Level</option>
                  <option value="Lead / Executive">Lead / Executive</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Office Location</label>
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Salary Minimum ($)</label>
                <input
                  type="number"
                  value={newSalaryMin}
                  onChange={(e) => setNewSalaryMin(Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Salary Maximum ($)</label>
                <input
                  type="number"
                  value={newSalaryMax}
                  onChange={(e) => setNewSalaryMax(Number(e.target.value))}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Skills Required (Comma separated)</label>
              <input
                type="text"
                placeholder="React, TypeScript, Node.js, REST"
                value={newSkillsStr}
                onChange={(e) => setNewSkillsStr(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Job Description Summary</label>
              <textarea
                rows={5}
                required
                placeholder="Provide a detailed overview of what candidate expectations entail..."
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs leading-relaxed"
                id="create-job-description"
              />
            </div>

            <div className="pt-4 border-t border-gray-50 dark:border-gray-800 flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-colors"
                id="create-job-submit"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {activeTab === 'applicants' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Corporate Candidates Pipeline</h2>
            <p className="text-xs text-gray-500 mt-0.5">Manage statuses and organize technical interview sessions for active applicants</p>
          </div>

          <div className="space-y-6">
            {employerApps.length === 0 ? (
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center text-xs text-gray-400">
                No job applications received yet for your postings.
              </div>
            ) : (
              employerApps.map((app) => (
                <div key={app.id} className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white">{app.seekerName}</h3>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{app.seekerTitle} &bull; <span className="text-gray-400 font-medium">Applied for {app.jobTitle}</span></p>
                    </div>

                    <div className="flex items-center space-x-2 text-xs">
                      <span className={`px-2.5 py-1 rounded-full border font-bold ${getStatusColor(app.status)}`}>
                        {getStatusLabel(app.status)}
                      </span>
                    </div>
                  </div>

                  {app.coverLetter && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-850 rounded-xl text-xs leading-relaxed text-gray-650 dark:text-gray-400 border border-gray-100 dark:border-gray-800">
                      <span className="font-bold block mb-1">Cover Letter Intro:</span>
                      &ldquo;{app.coverLetter}&rdquo;
                    </div>
                  )}

                  {/* Actions Bar */}
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50 dark:border-gray-850 text-xs">
                    <button
                      onClick={() => handleUpdateApplicantStatus(app.id, 'reviewing', app.seekerName, app.jobTitle)}
                      className="px-3 py-1.5 bg-gray-150 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-semibold"
                    >
                      Mark Under Review
                    </button>

                    <button
                      onClick={() => {
                        setSelectedAppId(app.id);
                        setInterviewNotes(`Technical live-coding loops for the ${app.jobTitle} position`);
                      }}
                      className="px-3 py-1.5 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950 dark:hover:bg-purple-900 text-purple-700 dark:text-purple-400 rounded-lg font-semibold flex items-center space-x-1"
                      id={`btn-sch-${app.id}`}
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span>Schedule Interview</span>
                    </button>

                    <button
                      onClick={() => handleUpdateApplicantStatus(app.id, 'accepted', app.seekerName, app.jobTitle)}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 rounded-lg font-semibold flex items-center space-x-1"
                      id={`btn-extend-${app.id}`}
                    >
                      <Sparkles className="h-3.5 w-3.5 text-yellow-500" />
                      <span>Extend Offer</span>
                    </button>

                    <button
                      onClick={() => handleUpdateApplicantStatus(app.id, 'rejected', app.seekerName, app.jobTitle)}
                      className="px-3 py-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 rounded-lg font-semibold"
                    >
                      Reject Candidate
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {activeTab === 'company' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm">
          <div className="border-b pb-4 mb-6">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2">
              <Building className="h-5 w-5 text-indigo-500" />
              <span>Modify Corporate profile details</span>
            </h2>
          </div>

          <form onSubmit={handleUpdateCompany} className="space-y-6 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Company Name</label>
                <input
                  type="text"
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Logo URL</label>
                <input
                  type="text"
                  value={compLogo}
                  onChange={(e) => setCompLogo(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Corporate Website</label>
                <input
                  type="url"
                  value={compWebsite}
                  onChange={(e) => setCompWebsite(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Industry Sector</label>
                <input
                  type="text"
                  value={compIndustry}
                  onChange={(e) => setCompIndustry(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Company Size</label>
                <input
                  type="text"
                  value={compSize}
                  onChange={(e) => setCompSize(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Corporate Pitch / Description</label>
              <textarea
                rows={5}
                value={compDesc}
                onChange={(e) => setCompDesc(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs leading-relaxed"
              />
            </div>

            <div className="flex justify-end pt-4 border-t border-gray-55 dark:border-gray-800">
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-colors"
              >
                Save Settings
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Scheduling Interview Overlay Form Modal */}
      {selectedAppId && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl max-w-sm w-full shadow-2xl relative space-y-4">
            <button
              onClick={() => setSelectedAppId(null)}
              className="absolute top-6 right-6 p-1 hover:bg-gray-100 rounded-xl"
            >
              <X className="h-5 w-5" />
            </button>

            <div>
              <h3 className="font-display text-base font-bold text-gray-900 dark:text-white">Schedule Technical Interview</h3>
              <p className="text-xs text-gray-500">Pick a calendar date, time, and link for virtual conference</p>
            </div>

            <form onSubmit={handleTriggerScheduleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-gray-400 font-bold mb-1">Meeting Date</label>
                <input
                  type="date"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-bold mb-1">Meeting Time</label>
                <input
                  type="text"
                  placeholder="e.g. 10:00 AM"
                  value={interviewTime}
                  onChange={(e) => setInterviewTime(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-bold mb-1">Conference Invitation URL</label>
                <input
                  type="url"
                  value={interviewUrl}
                  onChange={(e) => setInterviewUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-bold mb-1">Special Notes for Candidate</label>
                <textarea
                  rows={3}
                  value={interviewNotes}
                  onChange={(e) => setInterviewNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div className="flex space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedAppId(null)}
                  className="flex-1 py-2 text-gray-500 bg-gray-150 hover:bg-gray-200 dark:bg-gray-800 rounded-xl font-bold text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-center"
                  id="schedule-submit-modal"
                >
                  Book Interview
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
