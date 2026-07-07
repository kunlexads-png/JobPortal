import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  User, 
  Mail, 
  MapPin, 
  Briefcase, 
  BookOpen, 
  Sparkles, 
  FileText, 
  Plus, 
  Trash, 
  Github, 
  Linkedin, 
  Globe, 
  Award, 
  CheckCircle,
  Clock
} from 'lucide-react';

export default function Profile() {
  const { currentUser, updateProfile } = useAuthStore();
  const { addNotification } = useNotificationStore();

  if (!currentUser) return null;

  const profile = currentUser.profile || {
    title: '',
    bio: '',
    resumeFileName: '',
    coverLetter: '',
    skills: [],
    experience: [],
    education: [],
    portfolioLinks: { github: '', linkedin: '', website: '' },
    githubUrl: '',
    linkedinUrl: '',
    portfolioUrl: '',
    certifications: []
  };

  // State bindings
  const [name, setName] = useState(currentUser.name);
  const [title, setTitle] = useState(profile.title || '');
  const [coverLetter, setCoverLetter] = useState(profile.coverLetter || '');
  const [resumeName, setResumeName] = useState(profile.resumeFileName || '');

  // Social Links
  const [github, setGithub] = useState(profile.githubUrl || (profile as any).portfolioLinks?.github || '');
  const [linkedin, setLinkedin] = useState(profile.linkedinUrl || (profile as any).portfolioLinks?.linkedin || '');
  const [website, setWebsite] = useState(profile.portfolioUrl || (profile as any).portfolioLinks?.website || '');

  // Skills tagger helper state
  const [skills, setSkills] = useState<string[]>(profile.skills || []);
  const [newSkill, setNewSkill] = useState('');

  // Experience array state
  const [experience, setExperience] = useState<any[]>(profile.experience || []);
  const [expTitle, setExpTitle] = useState('');
  const [expCompany, setExpCompany] = useState('');
  const [expDuration, setExpDuration] = useState('');
  const [expDesc, setExpDesc] = useState('');

  // Education array state
  const [education, setEducation] = useState<any[]>(profile.education || []);
  const [eduDegree, setEduDegree] = useState('');
  const [eduSchool, setEduSchool] = useState('');
  const [eduYear, setEduYear] = useState('');

  // Certifications array state
  const [certs, setCerts] = useState<any[]>(profile.certifications || []);
  const [certName, setCertName] = useState('');
  const [certIssuer, setCertIssuer] = useState('');
  const [certYear, setCertYear] = useState('');

  const [saveSuccess, setSaveSuccess] = useState(false);

  // Skills handlers
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  // Experience array handlers
  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (expTitle.trim() && expCompany.trim()) {
      setExperience([...experience, {
        id: Date.now().toString(),
        title: expTitle,
        company: expCompany,
        duration: expDuration,
        description: expDesc
      }]);
      setExpTitle('');
      setExpCompany('');
      setExpDuration('');
      setExpDesc('');
    }
  };

  const handleRemoveExperience = (id: string) => {
    setExperience(experience.filter((exp) => exp.id !== id));
  };

  // Education array handlers
  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (eduDegree.trim() && eduSchool.trim()) {
      setEducation([...education, {
        id: Date.now().toString(),
        degree: eduDegree,
        school: eduSchool,
        year: eduYear
      }]);
      setEduDegree('');
      setEduSchool('');
      setEduYear('');
    }
  };

  const handleRemoveEducation = (id: string) => {
    setEducation(education.filter((edu) => edu.id !== id));
  };

  // Certifications array handlers
  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (certName.trim() && certIssuer.trim()) {
      setCerts([...certs, {
        id: Date.now().toString(),
        name: certName,
        issuer: certIssuer,
        year: certYear
      }]);
      setCertName('');
      setCertIssuer('');
      setCertYear('');
    }
  };

  const handleRemoveCert = (id: string) => {
    setCerts(certs.filter((c) => c.id !== id));
  };

  // Master Save Profile Form
  const handleSaveProfile = async () => {
    const updatedProfile = {
      title,
      resumeFileName: resumeName || 'John_Doe_React_Resume.pdf',
      coverLetter,
      skills,
      experience,
      education,
      githubUrl: github,
      linkedinUrl: linkedin,
      portfolioUrl: website,
      certifications: certs
    };

    updateProfile(updatedProfile);

    addNotification(
      currentUser.id,
      'Profile Synchronized',
      'Your applicant profile variables and resume details were successfully updated.',
      'application'
    );

    setSaveSuccess(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSaveSuccess(false), 4000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="profile-management-page">
      
      {/* Page Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Applicant Profile</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage resume credentials, cover letters, experience, and certifications</p>
        </div>

        <button
          onClick={handleSaveProfile}
          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-500/10 transition-colors"
          id="profile-save-button"
        >
          Save All Profiles
        </button>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/40 text-emerald-800 dark:text-emerald-400 rounded-2xl flex items-center space-x-2 text-sm font-semibold">
          <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
          <span>Profile variables saved and synced successfully to mock server!</span>
        </div>
      )}

      {/* Main Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 Sub-blocks): general details + portfolios + skills */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* General info */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2 border-b border-gray-50 dark:border-gray-800 pb-3">
              <User className="h-5 w-5 text-indigo-500" />
              <span>General Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Job Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lead React Engineer"
                  className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Resume File Name (Mock Reference)</label>
              <div className="flex items-center space-x-2 p-3 bg-gray-50 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 rounded-xl">
                <FileText className="h-5 w-5 text-indigo-500 shrink-0" />
                <input
                  type="text"
                  value={resumeName}
                  onChange={(e) => setResumeName(e.target.value)}
                  placeholder="John_Doe_CV.pdf"
                  className="flex-1 bg-transparent text-xs text-gray-700 dark:text-gray-300 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Default Cover Letter Introduction</label>
              <textarea
                rows={5}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Draft a catchy introduction. It will load automatically inside job application windows..."
                className="w-full px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-xs leading-relaxed"
              />
            </div>
          </div>

          {/* Experience list */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2 border-b border-gray-50 dark:border-gray-800 pb-3">
              <Briefcase className="h-5 w-5 text-indigo-500" />
              <span>Work History</span>
            </h2>

            {/* List existing */}
            <div className="space-y-4">
              {experience.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-4">No professional work history added yet.</p>
              ) : (
                experience.map((exp) => (
                  <div key={exp.id} className="p-4 bg-gray-55/40 dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-2xl flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{exp.title}</p>
                      <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">{exp.company} &bull; <span className="text-gray-400">{exp.duration}</span></p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-1">{exp.description}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveExperience(exp.id)}
                      className="p-1.5 hover:bg-rose-50 dark:hover:bg-rose-950 text-gray-400 hover:text-rose-600 rounded-lg shrink-0 transition-colors"
                      id={`delete-exp-${exp.id}`}
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Add Experience form */}
            <form onSubmit={handleAddExperience} className="p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 space-y-3">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Add Experience Record</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Job Title (e.g. Architect)"
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Company (e.g. Stripe)"
                  value={expCompany}
                  onChange={(e) => setExpCompany(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 2022 - Present)"
                  value={expDuration}
                  onChange={(e) => setExpDuration(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              <textarea
                rows={2}
                placeholder="Brief summary of duties and product delivery success..."
                value={expDesc}
                onChange={(e) => setExpDesc(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-gray-900 dark:bg-gray-750 text-white rounded-xl text-xs font-semibold flex items-center space-x-1"
              >
                <Plus className="h-4 w-4" />
                <span>Save Record</span>
              </button>
            </form>
          </div>

          {/* Education list */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-2 border-b border-gray-50 dark:border-gray-800 pb-3">
              <BookOpen className="h-5 w-5 text-indigo-500" />
              <span>Academic History</span>
            </h2>

            <div className="space-y-4">
              {education.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-4">No education records catalogued.</p>
              ) : (
                education.map((edu) => (
                  <div key={edu.id} className="p-3 bg-gray-55/40 dark:bg-gray-800/20 border border-gray-100 dark:border-gray-800 rounded-2xl flex justify-between items-start">
                    <div>
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{edu.degree}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{edu.school} &bull; <span className="font-medium text-gray-400">{edu.year}</span></p>
                    </div>
                    <button
                      onClick={() => handleRemoveEducation(edu.id)}
                      className="p-1.5 hover:bg-rose-50 text-gray-400 hover:text-rose-600 rounded-lg shrink-0"
                    >
                      <Trash className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleAddEducation} className="p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700 space-y-3">
              <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest block">Add Education</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Degree (e.g. BS in CS)"
                  value={eduDegree}
                  onChange={(e) => setEduDegree(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Institution (e.g. Stanford)"
                  value={eduSchool}
                  onChange={(e) => setEduSchool(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
                <input
                  type="text"
                  placeholder="Graduation Year (e.g. 2021)"
                  value={eduYear}
                  onChange={(e) => setEduYear(e.target.value)}
                  className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 bg-gray-900 dark:bg-gray-750 text-white rounded-xl text-xs font-semibold flex items-center space-x-1"
              >
                <Plus className="h-4 w-4" />
                <span>Save Education</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Portfolio, social accounts, and Skills list tagger */}
        <div className="space-y-8">
          
          {/* Skill tagging tool */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-4">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5">
              <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
              <span>Skill Matrix tags</span>
            </h2>

            {/* Existing tags list */}
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill, idx) => (
                <span key={idx} className="inline-flex items-center px-2.5 py-1 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-lg border border-indigo-100 dark:border-indigo-950">
                  <span>{skill}</span>
                  <button
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 text-indigo-400 hover:text-indigo-600 font-bold"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>

            {/* Quick add skill */}
            <form onSubmit={handleAddSkill} className="flex space-x-2 pt-2 border-t border-gray-50 dark:border-gray-800/60">
              <input
                type="text"
                placeholder="Add skill (e.g. Next.js)"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                className="flex-1 px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
              <button
                type="submit"
                className="px-3 bg-indigo-600 text-white font-bold text-xs rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Add
              </button>
            </form>
          </div>

          {/* Portfolio & Social links */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-4">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5">
              <Globe className="h-4.5 w-4.5 text-indigo-500" />
              <span>Portfolios & Links</span>
            </h2>

            <div className="space-y-3">
              <div>
                <label className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  <Github className="h-3.5 w-3.5 mr-1" />
                  <span>GitHub Profile</span>
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/john"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  <Linkedin className="h-3.5 w-3.5 mr-1" />
                  <span>LinkedIn Profile</span>
                </label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/john"
                  value={linkedin}
                  onChange={(e) => setLinkedin(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  <Globe className="h-3.5 w-3.5 mr-1" />
                  <span>Personal Web Portfolio</span>
                </label>
                <input
                  type="url"
                  placeholder="https://johndoe.dev"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-xs bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          {/* Certifications Card list */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-4">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5">
              <Award className="h-4.5 w-4.5 text-indigo-500" />
              <span>Certifications</span>
            </h2>

            <div className="space-y-3">
              {certs.map((c) => (
                <div key={c.id} className="flex justify-between items-start bg-gray-50 dark:bg-gray-800/40 p-2.5 rounded-xl border border-gray-100 dark:border-gray-800 text-xs">
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white">{c.name}</p>
                    <p className="text-[10px] text-gray-400">{c.issuer} &bull; {c.year}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveCert(c.id)}
                    className="p-1 text-gray-400 hover:text-rose-500"
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddCert} className="space-y-2 pt-2 border-t border-gray-50 dark:border-gray-800">
              <input
                type="text"
                placeholder="Cert Title (e.g. AWS Expert)"
                value={certName}
                onChange={(e) => setCertName(e.target.value)}
                required
                className="w-full px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="Issuer (e.g. Amazon)"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                  required
                  className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900"
                />
                <input
                  type="text"
                  placeholder="Year (e.g. 2023)"
                  value={certYear}
                  onChange={(e) => setCertYear(e.target.value)}
                  required
                  className="px-3 py-1.5 border border-gray-200 dark:border-gray-700 rounded-lg text-xs bg-white dark:bg-gray-800 text-gray-900"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl"
              >
                Add Certification
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
