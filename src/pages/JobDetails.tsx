import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useJobStore } from '../store/jobStore';
import { useAuthStore } from '../store/authStore';
import { useApplicationStore } from '../store/applicationStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  ArrowLeft, 
  Bookmark, 
  MapPin, 
  Briefcase, 
  DollarSign, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  Share2, 
  Check, 
  X,
  FileText,
  UploadCloud,
  CheckCircle,
  Award
} from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function JobDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { jobs, savedJobs, toggleSaveJob, addRecentlyViewed, incrementViews } = useJobStore();
  const { currentUser } = useAuthStore();
  const { applications, applyForJob, loading: applyLoading } = useApplicationStore();
  const { addNotification } = useNotificationStore();

  // Selected job
  const job = jobs.find((j) => j.id === id);

  // States
  const [isShareCopied, setIsShareCopied] = useState(false);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [coverLetterText, setCoverLetterText] = useState('');
  const [selectedResumeName, setSelectedResumeName] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (job) {
      incrementViews(job.id);
      addRecentlyViewed(job.id);
    }
  }, [id]);

  if (!job) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-lg font-bold text-gray-900 dark:text-white">Listing not found</p>
        <p className="text-xs text-gray-450">The job listing you are looking for does not exist or has been archived.</p>
        <Link to="/jobs" className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold">Back to Jobs</Link>
      </div>
    );
  }

  // Check if seeker already applied
  const hasApplied = currentUser 
    ? applications.some((app) => app.jobId === job.id && app.seekerId === currentUser.id)
    : false;

  const isBookmarked = savedJobs.includes(job.id);

  // Auto-fill user cover letter if seeker
  useEffect(() => {
    if (currentUser?.role === 'seeker' && currentUser.profile?.coverLetter) {
      setCoverLetterText(currentUser.profile.coverLetter);
    }
    if (currentUser?.role === 'seeker' && currentUser.profile?.resumeFileName) {
      setSelectedResumeName(currentUser.profile.resumeFileName);
    }
  }, [currentUser]);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setIsShareCopied(true);
    setTimeout(() => setIsShareCopied(false), 2000);
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      navigate('/login');
      return;
    }

    try {
      await applyForJob(
        job.id,
        job.title,
        job.companyId,
        job.companyName,
        currentUser.id,
        currentUser.name,
        currentUser.email,
        currentUser.profile?.title || 'Job Seeker',
        '#uploaded-resume',
        selectedResumeName || 'John_Doe_React_Resume.pdf',
        coverLetterText
      );

      // Trigger alerts
      addNotification(
        currentUser.id,
        'Application Submitted',
        `Your application for ${job.title} at ${job.companyName} was received successfully.`,
        'application'
      );

      // Notify Employer Jane Smith
      addNotification(
        'employer-1',
        'New Applicant Registered',
        `${currentUser.name} applied for ${job.title}.`,
        'application'
      );

      setApplyModalOpen(false);
      setToastMessage('Success! Your application has been dispatched to the employer.');
      setTimeout(() => setToastMessage(null), 4000);
    } catch (err: any) {
      alert(err.message || 'Application submission failed.');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="job-details-page-root">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 flex items-center space-x-2 p-4 bg-emerald-500 text-white rounded-2xl shadow-xl animate-bounce">
          <CheckCircle className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Back button */}
      <Link to="/jobs" className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Browse Listings</span>
      </Link>

      {/* Top Main Hero block */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-4">
            <img
              src={job.companyLogo}
              alt={job.companyName}
              className="h-16 w-16 rounded-2xl object-cover ring-2 ring-gray-100 dark:ring-gray-800"
            />
            <div>
              <h1 className="font-display text-2xl font-extrabold text-gray-900 dark:text-white">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mt-1">
                <span className="font-semibold text-indigo-600 dark:text-indigo-400">{job.companyName}</span>
                <span>&bull;</span>
                <span className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </span>
                <span>&bull;</span>
                <span className="flex items-center space-x-1">
                  <Briefcase className="h-4 w-4" />
                  <span>{job.employmentType}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full md:w-auto self-stretch md:self-auto pt-4 md:pt-0 border-t md:border-t-0 border-gray-100 dark:border-gray-800">
            {currentUser && currentUser.role === 'seeker' && (
              <button
                onClick={() => toggleSaveJob(job.id)}
                className={`p-3 rounded-xl border transition-colors ${
                  isBookmarked
                    ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border-indigo-200'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-400'
                }`}
                aria-label="Save vacancy"
                id="details-bookmark-button"
              >
                <Bookmark className="h-5 w-5 fill-current" />
              </button>
            )}

            <button
              onClick={handleShare}
              className="p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-xl transition-colors flex items-center justify-center space-x-1"
              title="Copy Listing link"
            >
              {isShareCopied ? <Check className="h-5 w-5 text-emerald-500" /> : <Share2 className="h-5 w-5" />}
              <span className="text-xs font-semibold hidden md:inline">{isShareCopied ? 'Link Copied' : 'Share'}</span>
            </button>

            {hasApplied ? (
              <span className="flex-1 md:flex-none py-3 px-6 rounded-xl text-center bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 font-bold text-sm border border-indigo-100">
                Applied
              </span>
            ) : currentUser && currentUser.role !== 'seeker' ? (
              <div className="text-xs text-gray-400 dark:text-gray-500">
                LoggedIn as {currentUser.role}
              </div>
            ) : (
              <button
                onClick={() => setApplyModalOpen(true)}
                className="flex-1 md:flex-none py-3 px-6 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center space-x-1"
                id="details-apply-button"
              >
                <span>Apply for Job</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Dynamic details bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-gray-50 dark:border-gray-800">
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase font-semibold">Salary Range</p>
            <p className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center">
              <DollarSign className="h-4 w-4 text-emerald-500 shrink-0" />
              <span>{formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}</span>
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase font-semibold">Experience Level</p>
            <p className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center space-x-1">
              <Award className="h-4 w-4 text-indigo-500 shrink-0" />
              <span>{job.experienceLevel}</span>
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase font-semibold">Job Category</p>
            <p className="text-sm font-extrabold text-gray-900 dark:text-white truncate">{job.category}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-400 uppercase font-semibold">Date Posted</p>
            <p className="text-sm font-extrabold text-gray-900 dark:text-white flex items-center space-x-1">
              <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
              <span>{job.postedAt}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main specification content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: job specs */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Description */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-4">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Role Overview</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">{job.description}</p>
          </div>

          {/* Responsibilities */}
          {job.responsibilities && job.responsibilities.length > 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-4">
              <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Core Responsibilities</h2>
              <ul className="space-y-3">
                {job.responsibilities.map((resp, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-gray-600 dark:text-gray-300">
                    <span className="h-5 w-5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">{idx + 1}</span>
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-4">
              <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Role Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-gray-600 dark:text-gray-300">
                    <Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Benefits */}
          {job.benefits && job.benefits.length > 0 && (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-4">
              <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Company Benefits & Perks</h2>
              <ul className="space-y-3">
                {job.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-gray-600 dark:text-gray-300">
                    <div className="p-1 bg-purple-50 dark:bg-purple-950/40 rounded-lg text-purple-600 dark:text-purple-400 shrink-0">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <span className="leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right 1 Column: Company details + Skills sidebar */}
        <div className="space-y-8">
          
          {/* Required Skills list */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.skillsRequired.map((skill, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl text-xs font-semibold border border-gray-100 dark:border-gray-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* AI recommendations CTA */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-950 text-white p-6 rounded-2xl space-y-4 shadow-md border border-indigo-950">
            <div className="flex justify-between items-center">
              <Sparkles className="h-6 w-6 text-yellow-300 animate-pulse" />
              <span className="text-[10px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-full uppercase">AI Co-Pilot</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display font-bold text-base">Generate Interview Prep Guide</h3>
              <p className="text-xs text-indigo-200">
                Let our AI Career Assistant build custom study cards, behavioral interview strategies, and salary negotiations specifically for this {job.title} vacancy.
              </p>
            </div>
            <Link
              to="/ai-assistant"
              className="w-full flex justify-center items-center space-x-1 py-2 bg-white text-indigo-900 font-bold text-xs rounded-xl hover:bg-indigo-50 transition-colors"
            >
              <span>Launch Prep Guide</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Polish sliding Apply Drawer / Modal */}
      {applyModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setApplyModalOpen(false)}
              className="absolute top-6 right-6 p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl text-gray-500 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>

            <div>
              <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">Apply for Vacancy</h3>
              <p className="text-xs text-gray-500 mt-0.5">Submit your resume and cover letter to {job.companyName}</p>
            </div>

            <form onSubmit={handleApplySubmit} className="space-y-4">
              
              {/* Seeker Resume selection block */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Resume File</label>
                {selectedResumeName ? (
                  <div className="flex items-center justify-between p-3 bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/30 rounded-xl text-xs">
                    <span className="flex items-center space-x-2 text-indigo-700 dark:text-indigo-400 font-semibold">
                      <FileText className="h-5 w-5" />
                      <span>{selectedResumeName}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedResumeName('')}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl p-4 text-center cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-400 transition-colors">
                    <UploadCloud className="h-6 w-6 text-gray-400 mx-auto" />
                    <p className="text-xs font-semibold mt-1">Select / Drag PDF Resume</p>
                    <p className="text-[10px] text-gray-400">PDF up to 5MB</p>
                  </div>
                )}
              </div>

              {/* Cover Letter */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <label htmlFor="coverLetter" className="text-gray-700 dark:text-gray-300">Cover Letter</label>
                  <span className="text-[10px] text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-2 py-0.5 rounded flex items-center space-x-1 font-bold">
                    <Sparkles className="h-3 w-3" />
                    <span>Loaded from profile</span>
                  </span>
                </div>
                <textarea
                  id="coverLetter"
                  rows={6}
                  value={coverLetterText}
                  onChange={(e) => setCoverLetterText(e.target.value)}
                  placeholder="Draft your introduction here..."
                  className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-450 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs leading-relaxed"
                />
              </div>

              <div className="flex space-x-3 pt-4 border-t border-gray-50 dark:border-gray-800">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="flex-1 py-3 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={applyLoading}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white rounded-xl text-sm font-semibold shadow-md transition-colors disabled:opacity-50"
                  id="details-apply-submit"
                >
                  {applyLoading ? 'Submitting Application...' : 'Send Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
