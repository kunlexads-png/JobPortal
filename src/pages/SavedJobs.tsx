import { Link } from 'react-router-dom';
import { useJobStore } from '../store/jobStore';
import { useAuthStore } from '../store/authStore';
import { Bookmark, MapPin, Briefcase, DollarSign, X, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function SavedJobs() {
  const { jobs, savedJobs, toggleSaveJob } = useJobStore();
  const { currentUser } = useAuthStore();

  if (!currentUser) return null;

  // Filter bookmarked job objects
  const bookmarkedJobs = jobs.filter((job) => savedJobs.includes(job.id));

  return (
    <div className="space-y-8 animate-fade-in" id="saved-jobs-page">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Saved Bookmarks</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Vacancies you have saved to apply for later</p>
      </div>

      {bookmarkedJobs.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-12 rounded-3xl text-center space-y-4 shadow-sm max-w-xl mx-auto">
          <Bookmark className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto" />
          <div className="space-y-1">
            <p className="text-base font-bold text-gray-900 dark:text-white">Your Bookmarks folder is empty</p>
            <p className="text-xs text-gray-400">Save vacancies from the Browse page, and they’ll list here for quick retrieval and application tracking.</p>
          </div>
          <Link
            to="/jobs"
            className="inline-block px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold"
          >
            Find Vacancies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookmarkedJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Delete button absolute */}
              <button
                onClick={() => toggleSaveJob(job.id)}
                className="absolute top-4 right-4 p-1.5 bg-gray-50 hover:bg-rose-50 dark:bg-gray-800 dark:hover:bg-rose-950/30 text-gray-400 hover:text-rose-600 rounded-lg transition-colors"
                title="Remove Bookmark"
                id={`remove-saved-${job.id}`}
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <img
                    src={job.companyLogo}
                    alt={job.companyName}
                    className="h-11 w-11 rounded-xl object-cover ring-1 ring-gray-100 dark:ring-gray-800"
                  />
                  <div>
                    <h2 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors truncate max-w-[200px]">
                      <Link to={`/jobs/${job.id}`}>{job.title}</Link>
                    </h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{job.companyName}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-gray-500 dark:text-gray-400">
                  <p className="flex items-center space-x-1">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{job.location}</span>
                  </p>
                  <p className="flex items-center space-x-1">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>{job.employmentType} &bull; {job.experienceLevel}</span>
                  </p>
                  <p className="flex items-center space-x-1 text-gray-700 dark:text-gray-300 font-semibold">
                    <DollarSign className="h-3.5 w-3.5 text-emerald-500" />
                    <span>{formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-50 dark:border-gray-800 flex justify-between items-center">
                  <span className="text-[10px] text-gray-400">Posted {job.postedAt}</span>
                  <Link
                    to={`/jobs/${job.id}`}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-0.5"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
