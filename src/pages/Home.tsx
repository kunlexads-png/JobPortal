import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useJobStore } from '../store/jobStore';
import { 
  Search, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  ArrowRight, 
  Award, 
  Users, 
  CheckCircle,
  Briefcase
} from 'lucide-react';
import { motion } from 'motion/react';
import { formatCurrency } from '../utils/helpers';
import { INITIAL_CATEGORIES } from '../data/mockData';

export default function Home() {
  const navigate = useNavigate();
  const jobs = useJobStore((state) => state.jobs);
  
  // Search state
  const [searchTerm, setSearchTerm] = useState('');
  const [locationTerm, setLocationTerm] = useState('');

  // Count active jobs per category
  const getCategoryCount = (category: string) => {
    return jobs.filter(j => j.category === category && j.status === 'active').length;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const queryParams = new URLSearchParams();
    if (searchTerm) queryParams.set('search', searchTerm);
    if (locationTerm) queryParams.set('location', locationTerm);
    navigate(`/jobs?${queryParams.toString()}`);
  };

  const featuredJobs = jobs.slice(0, 3);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="space-y-16 animate-fade-in" id="home-page-container">
      {/* 1. Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/30 dark:from-gray-900 dark:via-gray-950 dark:to-indigo-950/20 rounded-3xl p-6 md:p-12 border border-indigo-100/40 dark:border-gray-800">
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text column */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-full text-xs font-semibold uppercase tracking-wider animate-pulse">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <span>Next-Gen AI Career Assistant</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white tracking-tight leading-none">
              Land Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-300">Dream Job</span> <br className="hidden md:block"/>
              Faster with AI.
            </h1>
            
            <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
              CareerHub matches you to elite SaaS companies, optimizes your resume with built-in AI review models, and helps you prepare for technical panels.
            </p>

            {/* Quick Search Panel */}
            <form onSubmit={handleSearch} className="bg-white dark:bg-gray-800 p-2 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-lg flex flex-col sm:flex-row gap-2 max-w-2xl">
              <div className="flex-1 flex items-center px-3 border-r border-gray-100 dark:border-gray-700 last:border-0">
                <Search className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="Job title, skills, or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full py-3 text-sm text-gray-900 dark:text-white bg-transparent focus:outline-none"
                  id="hero-search-input"
                />
              </div>
              <div className="flex-1 flex items-center px-3">
                <MapPin className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
                <input
                  type="text"
                  placeholder="City, country, or Remote..."
                  value={locationTerm}
                  onChange={(e) => setLocationTerm(e.target.value)}
                  className="w-full py-3 text-sm text-gray-900 dark:text-white bg-transparent focus:outline-none"
                  id="hero-location-input"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-indigo-500/10 transition-all flex items-center justify-center space-x-1"
                id="hero-search-submit"
              >
                <span>Find Jobs</span>
              </button>
            </form>
            
            {/* Quick Metrics */}
            <div className="pt-4 flex items-center space-x-8 text-xs text-gray-400 dark:text-gray-500">
              <span className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>No hidden fees</span>
              </span>
              <span className="flex items-center space-x-1">
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>100% verified companies</span>
              </span>
            </div>
          </div>

          {/* Right AI assistant banner column */}
          <div className="relative hidden lg:block">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-20 blur" />
            <div className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-3xl p-8 shadow-2xl space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-3 py-1 rounded-lg">AI CAREER COACH</span>
                <span className="flex items-center space-x-1 text-xs text-gray-400">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Success Rate 94%</span>
                </span>
              </div>
              
              <div className="space-y-4">
                <p className="text-lg font-bold text-gray-900 dark:text-white">Review your resume instantly</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Upload your CV to perform a full system audit. Our model will score your metrics, highlight wording flaws, and suggest high-impact industry keywords.
                </p>
              </div>

              {/* Demo Resume Upload */}
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-2xl p-6 text-center hover:border-indigo-400 dark:hover:border-indigo-400 cursor-pointer transition-colors">
                <Sparkles className="h-8 w-8 text-indigo-600 dark:text-indigo-400 mx-auto animate-bounce" />
                <p className="text-xs font-semibold text-gray-900 dark:text-white mt-2">Drag & Drop Resume PDF</p>
                <p className="text-[10px] text-gray-400 mt-1">Files up to 10MB accepted</p>
              </div>

              <Link
                to="/ai-assistant"
                className="w-full py-3 bg-gray-900 hover:bg-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>Launch Assistant Terminal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand strip */}
      <section className="text-center space-y-6">
        <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
          Trusted by elite SaaS product teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
          <span className="font-display font-black text-2xl tracking-tighter text-gray-700 dark:text-gray-400">stripe</span>
          <span className="font-display font-semibold text-2xl tracking-tighter text-gray-700 dark:text-gray-400">google</span>
          <span className="font-display font-bold text-2xl tracking-tight text-gray-700 dark:text-gray-400">vercel</span>
          <span className="font-display font-bold text-2xl tracking-tighter text-gray-700 dark:text-gray-400">LINEAR</span>
        </div>
      </section>

      {/* 3. Browse Categories */}
      <section className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Explore Categories</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Find the niche that matches your skill profile</p>
          </div>
          <Link to="/jobs" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1">
            <span>View All Jobs</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {INITIAL_CATEGORIES.slice(0, 4).map((category, index) => {
            const count = getCategoryCount(category);
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                onClick={() => navigate(`/jobs?category=${encodeURIComponent(category)}`)}
                className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-indigo-100 dark:hover:border-indigo-900/40 p-6 rounded-2xl shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 space-y-4 group"
              >
                <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl w-12 h-12 flex items-center justify-center group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50 transition-colors">
                  <Briefcase className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-gray-900 dark:text-white">{category}</h3>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{count} active vacancies</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* 4. Featured Job listings */}
      <section className="space-y-8">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Featured Jobs</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">High-comp vacancies seeking specialists immediately</p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {featuredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-100 dark:hover:border-gray-600 transition-all duration-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={job.companyLogo}
                  alt={job.companyName}
                  className="h-12 w-12 rounded-xl object-cover ring-1 ring-gray-100 dark:ring-gray-700"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-gray-900 dark:text-white hover:text-indigo-600 transition-colors">
                      <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                    </h3>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                      {job.employmentType}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{job.companyName} &bull; {job.location}</p>
                  
                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-1 mt-2">
                    {job.skillsRequired.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-[9px] font-medium bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:items-end justify-between self-stretch md:self-auto pt-4 md:pt-0 border-t md:border-t-0 border-gray-100 dark:border-gray-700">
                <span className="text-sm font-bold text-gray-900 dark:text-white">
                  {formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}
                </span>
                <span className="text-[10px] text-gray-400 mt-1">Posted {job.postedAt}</span>
                <Link
                  to={`/jobs/${job.id}`}
                  className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-0.5 self-start md:self-auto"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Statistics Banner */}
      <section className="bg-slate-900 dark:bg-gray-900 text-white rounded-3xl p-8 md:p-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-2">
            <Users className="h-8 w-8 text-indigo-400 mx-auto" />
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight">12,000+</p>
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Candidate Seekers</p>
          </div>
          <div className="space-y-2">
            <Briefcase className="h-8 w-8 text-indigo-400 mx-auto" />
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight">1,450+</p>
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Job Listings</p>
          </div>
          <div className="space-y-2">
            <Award className="h-8 w-8 text-indigo-400 mx-auto" />
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight">94%</p>
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Hiring Success</p>
          </div>
          <div className="space-y-2">
            <TrendingUp className="h-8 w-8 text-indigo-400 mx-auto" />
            <p className="text-2xl md:text-3xl font-extrabold tracking-tight">300+</p>
            <p className="text-xs text-gray-400 uppercase font-semibold tracking-wider">Corporate Partners</p>
          </div>
        </div>
      </section>
    </div>
  );
}
