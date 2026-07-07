import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApplicationStore } from '../store/applicationStore';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  Send, 
  MapPin, 
  Calendar, 
  Clock, 
  Video, 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  FileText,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { getStatusColor, getStatusLabel } from '../utils/helpers';
import { ApplicationStatus } from '../types';

export default function Applications() {
  const { applications, updateApplicationStatus } = useApplicationStore();
  const { currentUser } = useAuthStore();
  const { addNotification } = useNotificationStore();

  const [activeTab, setActiveTab] = useState<string>('all');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!currentUser) return null;

  // Filter seeker's applications
  const userApps = applications.filter((app) => app.seekerId === currentUser.id);

  // Tab categorization
  const filteredApps = userApps.filter((app) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'interviewing') return app.status === 'interview_scheduled';
    if (activeTab === 'offers') return app.status === 'accepted';
    if (activeTab === 'review') return app.status === 'reviewing' || app.status === 'applied';
    if (activeTab === 'closed') return app.status === 'rejected';
    return true;
  });

  const handleOfferDecision = (appId: string, companyName: string, title: string, accepted: boolean) => {
    const nextStatus: ApplicationStatus = accepted ? 'accepted' : 'rejected';
    const statusText = accepted ? 'Accepted' : 'Declined';

    updateApplicationStatus(appId, nextStatus);

    // Trigger local alerts
    addNotification(
      currentUser.id,
      `Offer ${statusText}`,
      `You successfully ${statusText.toLowerCase()} the job offer for ${title} at ${companyName}.`,
      'application'
    );

    setSuccessMsg(`Congratulations! You have successfully ${statusText.toLowerCase()} the offer for the ${title} role.`);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const getStepProgress = (status: ApplicationStatus) => {
    switch (status) {
      case 'applied': return 1;
      case 'reviewing': return 2;
      case 'interview_scheduled': return 3;
      case 'accepted': return 5;
      case 'rejected': return 5;
      default: return 1;
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="applications-tracker-page">
      
      {/* Top Title Banner */}
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Applications Tracker</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Track interview feedback, progress stages, and final offers</p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400 rounded-2xl flex items-center space-x-2 text-sm font-semibold">
          <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap border-b border-gray-150 dark:border-gray-800 gap-2">
        {[
          { id: 'all', label: 'All Applications' },
          { id: 'review', label: 'In Review' },
          { id: 'interviewing', label: 'Interviews' },
          { id: 'offers', label: 'Job Offers' },
          { id: 'closed', label: 'Archive' }
        ].map((tab) => {
          const count = userApps.filter(app => {
            if (tab.id === 'all') return true;
            if (tab.id === 'interviewing') return app.status === 'interview_scheduled';
            if (tab.id === 'offers') return app.status === 'accepted';
            if (tab.id === 'review') return app.status === 'reviewing' || app.status === 'applied';
            if (tab.id === 'closed') return app.status === 'rejected';
            return false;
          }).length;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-3 px-4 font-semibold text-xs transition-all border-b-2 rounded-t-lg -mb-[2px] ${
                activeTab === tab.id
                  ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                  : 'border-transparent text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
              <span className="ml-1.5 px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-full text-[10px]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered list content */}
      <div className="grid grid-cols-1 gap-6">
        {filteredApps.length === 0 ? (
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center space-y-4 shadow-sm max-w-xl mx-auto w-full">
            <Send className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-gray-900 dark:text-white">No matching entries found</p>
              <p className="text-xs text-gray-400">There are no applications matching the selected filter currently in your account pipeline.</p>
            </div>
            <Link
              to="/jobs"
              className="inline-block px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold"
            >
              Browse Active Jobs
            </Link>
          </div>
        ) : (
          filteredApps.map((app) => {
            const currentStep = getStepProgress(app.status);
            const isRejected = app.status === 'rejected';

            return (
              <div
                key={app.id}
                className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 space-y-6"
              >
                {/* 1. Header Row */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-display font-bold text-gray-900 dark:text-white">
                        <Link to={`/jobs/${app.jobId}`} className="hover:text-indigo-600 transition-colors">
                          {app.jobTitle}
                        </Link>
                      </h2>
                      <span className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full border ${getStatusColor(app.status)}`}>
                        {getStatusLabel(app.status)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold">
                      {app.companyName} &bull; Submitted on {app.appliedAt}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-gray-400 shrink-0">
                    <FileText className="h-4 w-4 text-gray-450" />
                    <span>Using resume: <strong className="text-gray-650 dark:text-gray-300 font-semibold">{app.resumeFileName || 'Resume.pdf'}</strong></span>
                  </div>
                </div>

                {/* 2. Progress Tracker visualization */}
                {!isRejected && (
                  <div className="bg-gray-50/50 dark:bg-gray-850 p-4 rounded-2xl border border-gray-100/40 dark:border-gray-800/40 space-y-4">
                    <div className="grid grid-cols-5 text-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <span className={currentStep >= 1 ? 'text-indigo-600 dark:text-indigo-400' : ''}>Applied</span>
                      <span className={currentStep >= 2 ? 'text-indigo-600 dark:text-indigo-400' : ''}>Reviewing</span>
                      <span className={currentStep >= 3 ? 'text-indigo-600 dark:text-indigo-400' : ''}>Interview</span>
                      <span className={currentStep >= 4 ? 'text-indigo-600 dark:text-indigo-400' : ''}>Offer</span>
                      <span className={currentStep >= 5 ? 'text-indigo-600 dark:text-indigo-400' : ''}>Completed</span>
                    </div>
                    
                    {/* Pipeline graphic bar */}
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden relative">
                      <div 
                        className="h-full bg-indigo-600 dark:bg-indigo-500 transition-all duration-500"
                        style={{ width: `${(currentStep / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* 3. Action Block depending on status */}
                {app.status === 'interview_scheduled' && app.interview && (
                  <div className="bg-indigo-950 dark:bg-gray-800/40 border border-indigo-900/60 p-4 rounded-2xl text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-bold flex items-center space-x-1">
                        <Video className="h-4 w-4 text-indigo-400 animate-pulse" />
                        <span>Technical Interview Scheduled</span>
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-indigo-200">
                        <span className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4 text-indigo-400" />
                          <span>{app.interview.date}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-indigo-400" />
                          <span>{app.interview.time} ({app.interview.method})</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex space-x-2 w-full md:w-auto">
                      {app.interview.joinUrl && (
                        <a
                          href={app.interview.joinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 md:flex-none px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold text-center transition-colors flex items-center justify-center space-x-1"
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>Join Video Meeting</span>
                        </a>
                      )}
                      <Link
                        to="/ai-assistant"
                        className="flex-1 md:flex-none px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold text-center transition-colors flex items-center justify-center space-x-1 border border-indigo-500"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-yellow-300 animate-pulse" />
                        <span>Practice with AI Coach</span>
                      </Link>
                    </div>
                  </div>
                )}

                {/* 4. Offer decision cards */}
                {app.status === 'accepted' && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 p-5 rounded-2xl space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-bold text-gray-900 dark:text-white">Employment Offer Extended!</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-semibold">
                          Congratulations! {app.companyName} has extended a formal employment offer to you for the {app.jobTitle} position. Please record your final decision:
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-3 max-w-xs">
                      <button
                        onClick={() => handleOfferDecision(app.id, app.companyName, app.jobTitle, true)}
                        className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer"
                        id={`accept-offer-${app.id}`}
                      >
                        Accept Offer
                      </button>
                      <button
                        onClick={() => handleOfferDecision(app.id, app.companyName, app.jobTitle, false)}
                        className="flex-1 py-2 bg-gray-200 hover:bg-rose-50 hover:text-rose-600 text-gray-600 dark:bg-gray-800 dark:hover:bg-rose-950 dark:hover:text-rose-400 rounded-xl text-xs font-bold cursor-pointer"
                        id={`decline-offer-${app.id}`}
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
