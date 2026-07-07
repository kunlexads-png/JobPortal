export type UserRole = 'seeker' | 'employer' | 'admin';

export interface Education {
  id: string;
  school: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  endYear: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface SeekerProfile {
  title: string;
  bio: string;
  skills: string[];
  resumeUrl?: string;
  resumeFileName?: string;
  coverLetter?: string;
  portfolioUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  education: Education[];
  experience: WorkExperience[];
  certifications: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  isVerified: boolean;
  avatar?: string;
  profile?: SeekerProfile; // for seeker
  companyId?: string; // for employer
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  description: string;
  industry: string;
  size: string;
  website: string;
  location: string;
  rating: number;
  reviews: Review[];
  foundedYear?: string;
}

export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Remote' | 'Internship';
export type ExperienceLevel = 'Entry Level' | 'Mid Level' | 'Senior Level' | 'Lead / Executive';

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  salaryMin: number;
  salaryMax: number;
  location: string;
  category: string;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  skillsRequired: string[];
  postedAt: string;
  expiresAt: string;
  status: 'active' | 'closed';
  viewsCount: number;
  applicantsCount: number;
}

export type ApplicationStatus = 'applied' | 'reviewing' | 'accepted' | 'rejected' | 'interview_scheduled';

export interface Interview {
  id: string;
  date: string;
  time: string;
  method: 'video' | 'phone' | 'in_person';
  notes: string;
  joinUrl?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  companyId: string;
  companyName: string;
  seekerId: string;
  seekerName: string;
  seekerEmail: string;
  seekerTitle?: string;
  status: ApplicationStatus;
  resumeUrl?: string;
  resumeFileName?: string;
  coverLetter?: string;
  appliedAt: string;
  interview?: Interview;
}

export type NotificationType = 'application' | 'interview' | 'job_alert' | 'message';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  message: string;
  createdAt: string;
}
