import { create } from 'zustand';
import { Job, EmploymentType, ExperienceLevel } from '../types';
import { INITIAL_JOBS } from '../data/mockData';

interface JobState {
  jobs: Job[];
  savedJobs: string[]; // jobIds saved by current user
  recentlyViewed: string[]; // jobIds recently clicked
  loading: boolean;
  
  postJob: (job: Omit<Job, 'id' | 'postedAt' | 'status' | 'viewsCount' | 'applicantsCount'>) => Job;
  editJob: (jobId: string, updates: Partial<Job>) => void;
  deleteJob: (jobId: string) => void;
  toggleSaveJob: (jobId: string) => void;
  addRecentlyViewed: (jobId: string) => void;
  incrementViews: (jobId: string) => void;
  incrementApplicants: (jobId: string) => void;
  decrementApplicants: (jobId: string) => void;
  loadSavedJobsForUser: (userId: string) => void;
}

const getStoredJobs = (): Job[] => {
  const stored = localStorage.getItem('portal_jobs');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_JOBS;
    }
  }
  localStorage.setItem('portal_jobs', JSON.stringify(INITIAL_JOBS));
  return INITIAL_JOBS;
};

export const useJobStore = create<JobState>((set, get) => ({
  jobs: getStoredJobs(),
  savedJobs: [],
  recentlyViewed: [],
  loading: false,

  postJob: (jobData) => {
    const jobs = get().jobs;
    const newJob: Job = {
      ...jobData,
      id: `job-${Date.now()}`,
      postedAt: new Date().toISOString().split('T')[0],
      status: 'active',
      viewsCount: 0,
      applicantsCount: 0
    };
    const updatedJobs = [newJob, ...jobs];
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });
    return newJob;
  },

  editJob: (jobId, updates) => {
    const jobs = get().jobs;
    const updatedJobs = jobs.map((j) => (j.id === jobId ? { ...j, ...updates } : j));
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });
  },

  deleteJob: (jobId) => {
    const jobs = get().jobs;
    const updatedJobs = jobs.filter((j) => j.id !== jobId);
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });

    // Also remove from saved list if deleted
    const saved = get().savedJobs.filter((id) => id !== jobId);
    set({ savedJobs: saved });
  },

  toggleSaveJob: (jobId) => {
    const saved = get().savedJobs;
    const isSaved = saved.includes(jobId);
    let updated: string[];
    if (isSaved) {
      updated = saved.filter((id) => id !== jobId);
    } else {
      updated = [...saved, jobId];
    }
    
    // Save to user-specific bookmarks in localStorage
    const currentUser = localStorage.getItem('portal_current_user');
    if (currentUser) {
      try {
        const user = JSON.parse(currentUser);
        localStorage.setItem(`saved_jobs_${user.id}`, JSON.stringify(updated));
      } catch {}
    }

    set({ savedJobs: updated });
  },

  addRecentlyViewed: (jobId) => {
    const recent = get().recentlyViewed;
    const filtered = recent.filter((id) => id !== jobId);
    const updated = [jobId, ...filtered].slice(0, 10); // keep last 10
    set({ recentlyViewed: updated });
  },

  incrementViews: (jobId) => {
    const jobs = get().jobs;
    const updatedJobs = jobs.map((j) => 
      j.id === jobId ? { ...j, viewsCount: j.viewsCount + 1 } : j
    );
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });
  },

  incrementApplicants: (jobId) => {
    const jobs = get().jobs;
    const updatedJobs = jobs.map((j) => 
      j.id === jobId ? { ...j, applicantsCount: j.applicantsCount + 1 } : j
    );
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });
  },

  decrementApplicants: (jobId) => {
    const jobs = get().jobs;
    const updatedJobs = jobs.map((j) => 
      j.id === jobId ? { ...j, applicantsCount: Math.max(0, j.applicantsCount - 1) } : j
    );
    localStorage.setItem('portal_jobs', JSON.stringify(updatedJobs));
    set({ jobs: updatedJobs });
  },

  loadSavedJobsForUser: (userId) => {
    const stored = localStorage.getItem(`saved_jobs_${userId}`);
    if (stored) {
      try {
        set({ savedJobs: JSON.parse(stored) });
      } catch {
        set({ savedJobs: [] });
      }
    } else {
      set({ savedJobs: [] });
    }
  }
}));
