import { create } from 'zustand';
import { Application, ApplicationStatus, Interview } from '../types';
import { INITIAL_APPLICATIONS } from '../data/mockData';
import { useJobStore } from './jobStore';

interface ApplicationState {
  applications: Application[];
  loading: boolean;
  
  applyForJob: (
    jobId: string,
    jobTitle: string,
    companyId: string,
    companyName: string,
    seekerId: string,
    seekerName: string,
    seekerEmail: string,
    seekerTitle: string,
    resumeUrl: string,
    resumeFileName: string,
    coverLetter: string
  ) => Promise<Application>;
  
  updateApplicationStatus: (applicationId: string, status: ApplicationStatus) => void;
  scheduleInterview: (applicationId: string, interview: Omit<Interview, 'id'>) => void;
  deleteApplication: (applicationId: string) => void;
}

const getStoredApplications = (): Application[] => {
  const stored = localStorage.getItem('portal_applications');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      return INITIAL_APPLICATIONS;
    }
  }
  localStorage.setItem('portal_applications', JSON.stringify(INITIAL_APPLICATIONS));
  return INITIAL_APPLICATIONS;
};

export const useApplicationStore = create<ApplicationState>((set, get) => ({
  applications: getStoredApplications(),
  loading: false,

  applyForJob: async (
    jobId,
    jobTitle,
    companyId,
    companyName,
    seekerId,
    seekerName,
    seekerEmail,
    seekerTitle,
    resumeUrl,
    resumeFileName,
    coverLetter
  ) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 800));

    const applications = get().applications;
    
    // Check if already applied
    const alreadyApplied = applications.some(
      (app) => app.jobId === jobId && app.seekerId === seekerId
    );

    if (alreadyApplied) {
      set({ loading: false });
      throw new Error('You have already applied for this job.');
    }

    const newApp: Application = {
      id: `app-${Date.now()}`,
      jobId,
      jobTitle,
      companyId,
      companyName,
      seekerId,
      seekerName,
      seekerEmail,
      seekerTitle,
      status: 'applied',
      resumeUrl,
      resumeFileName,
      coverLetter,
      appliedAt: new Date().toISOString().split('T')[0]
    };

    const updatedApplications = [newApp, ...applications];
    localStorage.setItem('portal_applications', JSON.stringify(updatedApplications));
    
    // Increment applicants count in jobStore
    useJobStore.getState().incrementApplicants(jobId);

    set({ applications: updatedApplications, loading: false });
    return newApp;
  },

  updateApplicationStatus: (applicationId, status) => {
    const applications = get().applications;
    const updatedApplications = applications.map((app) => 
      app.id === applicationId ? { ...app, status } : app
    );
    localStorage.setItem('portal_applications', JSON.stringify(updatedApplications));
    set({ applications: updatedApplications });
  },

  scheduleInterview: (applicationId, interviewData) => {
    const applications = get().applications;
    const updatedApplications = applications.map((app) => {
      if (app.id === applicationId) {
        const newInterview: Interview = {
          ...interviewData,
          id: `int-${Date.now()}`
        };
        return {
          ...app,
          status: 'interview_scheduled' as ApplicationStatus,
          interview: newInterview
        };
      }
      return app;
    });
    localStorage.setItem('portal_applications', JSON.stringify(updatedApplications));
    set({ applications: updatedApplications });
  },

  deleteApplication: (applicationId) => {
    const applications = get().applications;
    const appToDelete = applications.find((app) => app.id === applicationId);
    if (appToDelete) {
      useJobStore.getState().decrementApplicants(appToDelete.jobId);
    }
    const updatedApplications = applications.filter((app) => app.id !== applicationId);
    localStorage.setItem('portal_applications', JSON.stringify(updatedApplications));
    set({ applications: updatedApplications });
  }
}));
