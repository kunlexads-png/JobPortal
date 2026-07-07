import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useJobStore } from '../store/jobStore';
import { useAuthStore } from '../store/authStore';
import { 
  Search, 
  MapPin, 
  Filter, 
  X, 
  Bookmark, 
  Briefcase, 
  DollarSign, 
  Map, 
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { INITIAL_CATEGORIES } from '../data/mockData';
import { EmploymentType, ExperienceLevel } from '../types';

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { jobs, savedJobs, toggleSaveJob } = useJobStore();
  const { currentUser } = useAuthStore();

  // Filter lists
  const EMPLOYMENT_TYPES: EmploymentType[] = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];
  const EXPERIENCE_LEVELS: ExperienceLevel[] = ['Entry Level', 'Mid Level', 'Senior Level', 'Lead / Executive'];

  // Filter States
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [locationQuery, setLocationQuery] = useState(searchParams.get('location') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedEmpTypes, setSelectedEmpTypes] = useState<EmploymentType[]>([]);
  const [selectedExpLevels, setSelectedExpLevels] = useState<ExperienceLevel[]>([]);
  const [minSalary, setMinSalary] = useState<number>(0);
  
  // Mobile filter drawer
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state with query parameters
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
    setLocationQuery(searchParams.get('location') || '');
    setSelectedCategory(searchParams.get('category') || '');
  }, [searchParams]);

  // Perform filtering
  const filteredJobs = jobs.filter((job) => {
    // Only active listings
    if (job.status !== 'active') return false;

    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = job.title.toLowerCase().includes(query);
      const matchCompany = job.companyName.toLowerCase().includes(query);
      const matchSkills = job.skillsRequired.some(s => s.toLowerCase().includes(query));
      if (!matchTitle && !matchCompany && !matchSkills) return false;
    }

    // Location
    if (locationQuery) {
      const loc = locationQuery.toLowerCase();
      const matchLocation = job.location.toLowerCase().includes(loc);
      if (!matchLocation) return false;
    }

    // Category
    if (selectedCategory && job.category !== selectedCategory) return false;

    // Employment types
    if (selectedEmpTypes.length > 0 && !selectedEmpTypes.includes(job.employmentType)) return false;

    // Experience levels
    if (selectedExpLevels.length > 0 && !selectedExpLevels.includes(job.experienceLevel)) return false;

    // Minimum Salary
    if (minSalary > 0 && job.salaryMax < minSalary) return false;

    return true;
  });

  const toggleEmpType = (type: EmploymentType) => {
    setSelectedEmpTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleExpLevel = (level: ExperienceLevel) => {
    setSelectedExpLevels(prev =>
      prev.includes(level) ? prev.filter(l => l !== level) : [...prev, level]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setLocationQuery('');
    setSelectedCategory('');
    setSelectedEmpTypes([]);
    setSelectedExpLevels([]);
    setMinSalary(0);
    setSearchParams({});
  };

  return (
    <div className="space-y-8 animate-fade-in" id="jobs-browser-page">
      {/* Search Header box */}
      <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 md:p-6 rounded-3xl shadow-sm space-y-4">
        <h1 className="font-display text-xl md:text-2xl font-bold text-gray-900 dark:text-white">Explore Available Career Openings</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Keyword search */}
          <div className="flex items-center px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/45">
            <Search className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Job title, skills, or key words..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm text-gray-900 dark:text-white bg-transparent focus:outline-none"
            />
          </div>

          {/* Location search */}
          <div className="flex items-center px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/45">
            <MapPin className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="City, state, or 'Remote'..."
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full text-sm text-gray-900 dark:text-white bg-transparent focus:outline-none"
            />
          </div>

          {/* Category Select */}
          <div className="flex items-center px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50/50 dark:bg-gray-800/45">
            <Briefcase className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full text-sm text-gray-700 dark:text-gray-300 bg-transparent focus:outline-none"
            >
              <option value="">All Job Categories</option>
              {INITIAL_CATEGORIES.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-gray-50 dark:border-gray-800/60">
          <p className="text-xs text-gray-400">{filteredJobs.length} active vacancies matching filters</p>
          <div className="flex items-center space-x-2">
            {(searchQuery || locationQuery || selectedCategory || selectedEmpTypes.length > 0 || selectedExpLevels.length > 0 || minSalary > 0) && (
              <button
                onClick={clearAllFilters}
                className="text-xs font-semibold text-rose-500 hover:underline flex items-center space-x-0.5"
              >
                <X className="h-3 w-3" />
                <span>Reset Filters</span>
              </button>
            )}
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="md:hidden p-2 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-300 flex items-center space-x-1"
            >
              <Filter className="h-4 w-4" />
              <span className="text-xs font-medium">Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Primary Layout grid: Filters sidebar + Listings */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block space-y-6">
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-6 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center justify-between border-b border-gray-50 dark:border-gray-800 pb-3">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white flex items-center space-x-2">
                <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                <span>Refine Search</span>
              </h2>
            </div>

            {/* Employment type */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Employment Type</h3>
              <div className="space-y-2">
                {EMPLOYMENT_TYPES.map((type) => (
                  <label key={type} className="flex items-center space-x-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900">
                    <input
                      type="checkbox"
                      checked={selectedEmpTypes.includes(type)}
                      onChange={() => toggleEmpType(type)}
                      className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-700"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Experience Level</h3>
              <div className="space-y-2">
                {EXPERIENCE_LEVELS.map((level) => (
                  <label key={level} className="flex items-center space-x-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer hover:text-gray-900">
                    <input
                      type="checkbox"
                      checked={selectedExpLevels.includes(level)}
                      onChange={() => toggleExpLevel(level)}
                      className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 dark:border-gray-700"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Minimum Salary Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <h3 className="font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Minimum Salary</h3>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{formatCurrency(minSalary)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="250000"
                step="10000"
                value={minSalary}
                onChange={(e) => setMinSalary(parseInt(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>$0</span>
                <span>$250k</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Listings column */}
        <div className="lg:col-span-3 space-y-6">
          {filteredJobs.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center space-y-4 shadow-sm">
              <Briefcase className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto" />
              <div className="space-y-1">
                <p className="text-base font-bold text-gray-900 dark:text-white">No job openings found</p>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">We couldn’t find any active career openings matching those criteria. Try loosening up your salary, locations, or key words filters.</p>
              </div>
              <button
                onClick={clearAllFilters}
                className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-xl text-xs font-semibold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isBookmarked = savedJobs.includes(job.id);
              return (
                <div
                  key={job.id}
                  className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-5 md:p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-indigo-50 dark:hover:border-gray-700 transition-all duration-300 space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start space-x-4">
                      <img
                        src={job.companyLogo}
                        alt={job.companyName}
                        className="h-12 w-12 rounded-xl object-cover ring-1 ring-gray-100 dark:ring-gray-800"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-bold text-gray-900 dark:text-white hover:text-indigo-600 transition-colors">
                            <Link to={`/jobs/${job.id}`} id={`job-link-${job.id}`}>{job.title}</Link>
                          </h2>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                            {job.employmentType}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{job.companyName} &bull; {job.location}</p>
                      </div>
                    </div>

                    {/* Bookmark action */}
                    {currentUser && currentUser.role === 'seeker' && (
                      <button
                        onClick={() => toggleSaveJob(job.id)}
                        className={`p-2 rounded-xl border border-gray-100 dark:border-gray-800 transition-colors ${
                          isBookmarked 
                            ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 border-indigo-200' 
                            : 'bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-400'
                        }`}
                        aria-label="Save Job"
                        id={`bookmark-button-${job.id}`}
                      >
                        <Bookmark className="h-4.5 w-4.5 fill-current" />
                      </button>
                    )}
                  </div>

                  {/* Summary paragraph */}
                  <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">
                    {job.description}
                  </p>

                  {/* Highlight skills */}
                  <div className="flex flex-wrap gap-1.5">
                    {job.skillsRequired.map((skill, idx) => (
                      <span key={idx} className="px-2.5 py-0.5 text-[10px] font-medium bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-300 rounded-md">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Salary and details strip */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-800/60 text-xs">
                    <div className="flex items-center space-x-4">
                      <span className="flex items-center space-x-1 text-gray-600 dark:text-gray-300 font-bold">
                        <DollarSign className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}</span>
                      </span>
                      <span className="text-gray-400 dark:text-gray-500 font-medium">Posted {job.postedAt}</span>
                    </div>

                    <Link
                      to={`/jobs/${job.id}`}
                      className="px-4 py-2 bg-gray-900 hover:bg-gray-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white rounded-xl font-semibold flex items-center space-x-0.5"
                    >
                      <span>Apply</span>
                      <ChevronRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Mobile filter drawer overlay */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end">
          <div className="bg-white dark:bg-gray-900 w-80 h-full p-6 space-y-6 flex flex-col overflow-y-auto">
            <div className="flex justify-between items-center border-b pb-3">
              <span className="font-display font-bold text-base text-gray-900 dark:text-white">Refine Search</span>
              <button onClick={() => setMobileFiltersOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg">
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Employment type */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Employment Type</h3>
              <div className="space-y-2">
                {EMPLOYMENT_TYPES.map((type) => (
                  <label key={type} className="flex items-center space-x-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedEmpTypes.includes(type)}
                      onChange={() => toggleEmpType(type)}
                      className="h-4 w-4 rounded text-indigo-600 border-gray-350"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Experience Level</h3>
              <div className="space-y-2">
                {EXPERIENCE_LEVELS.map((level) => (
                  <label key={level} className="flex items-center space-x-2 text-xs font-medium text-gray-600 dark:text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedExpLevels.includes(level)}
                      onChange={() => toggleExpLevel(level)}
                      className="h-4 w-4 rounded text-indigo-600 border-gray-350"
                    />
                    <span>{level}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Minimum Salary Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <h3 className="font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">Minimum Salary</h3>
                <span className="font-bold text-indigo-600">{formatCurrency(minSalary)}</span>
              </div>
              <input
                type="range"
                min="0"
                max="250000"
                step="10000"
                value={minSalary}
                onChange={(e) => setMinSalary(parseInt(e.target.value))}
                className="w-full accent-indigo-600 h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-semibold"
            >
              Apply Refinements
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
