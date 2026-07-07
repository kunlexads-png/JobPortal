import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useApplicationStore } from '../store/applicationStore';
import { useJobStore } from '../store/jobStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  Briefcase, 
  Send, 
  Bookmark, 
  Video, 
  Sparkles, 
  ArrowRight, 
  Bell, 
  Clock, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { getStatusColor, getStatusLabel } from '../utils/helpers';

export default function Dashboard() {
  const navigate = useNavigate();
  const { currentUser } = useAuthStore();
  const { applications } = useApplicationStore();
  const { jobs, savedJobs } = useJobStore();
  const { notifications, markAsRead } = useNotificationStore();

  if (!currentUser) return null;

  // Filter metrics specifically for current seeker
  const userApps = applications.filter(app => app.seekerId === currentUser.id);
  const userBookmarks = savedJobs; // loaded in jobStore
  const userInterviews = userApps.filter(app => app.status === 'interview_scheduled');
  const userNotifications = notifications.filter(n => n.userId === currentUser.id).slice(0, 3);

  // Recharts application progression data
  const chartData = [
    { name: 'Jan', count: 1 },
    { name: 'Feb', count: 2 },
    { name: 'Mar', count: 1 },
    { name: 'Apr', count: 3 },
    { name: 'May', count: 5 },
    { name: 'Jun', count: 4 },
    { name: 'Jul', count: userApps.length || 2 }
  ];

  return (
    <div className="space-y-8 animate-fade-in" id="seeker-dashboard">
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gradient-to-r from-indigo-600 to-indigo-800 dark:from-indigo-950 dark:to-indigo-900 rounded-3xl p-6 md:p-8 text-white shadow-lg border border-indigo-500/10">
        <div className="space-y-2">
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight">Welcome back, {currentUser.name}!</h1>
          <p className="text-indigo-200 text-sm max-w-xl">
            You have {userApps.length} active applications and {userInterviews.length} pending technical interview panels.
          </p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-3 shrink-0">
          <Link
            to="/ai-assistant"
            className="flex items-center space-x-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-sm font-semibold transition-all border border-white/10"
          >
            <Sparkles className="h-4 w-4 text-yellow-300 animate-pulse" />
            <span>AI Career Assistant</span>
          </Link>
          <Link
            to="/jobs"
            className="px-4 py-2.5 bg-white text-indigo-700 hover:bg-indigo-50 rounded-xl text-sm font-semibold shadow-sm transition-all"
          >
            Browse New Jobs
          </Link>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Available Jobs */}
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
            <Briefcase className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{jobs.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Vacancies</p>
          </div>
        </div>

        {/* Active Applications */}
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl">
            <Send className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{userApps.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">My Applications</p>
          </div>
        </div>

        {/* Saved/Bookmarked Jobs */}
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-xl">
            <Bookmark className="h-6 w-6 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{userBookmarks.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Saved Bookmarks</p>
          </div>
        </div>

        {/* Pending interviews */}
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-xl">
            <Video className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{userInterviews.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Interviews Scheduled</p>
          </div>
        </div>
      </div>

      {/* Main Grid content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Application chart + Recent submissions */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Applications chart */}
          <div className="dashboard-card space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Application Velocity</h2>
                <p className="text-xs text-gray-400">Total job applications submitted monthly</p>
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      borderRadius: '12px', 
                      border: 'none', 
                      color: '#ffffff',
                      fontSize: '12px'
                    }} 
                  />
                  <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorApps)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent submissions list */}
          <div className="dashboard-card space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white">Recent Applications</h2>
                <p className="text-xs text-gray-400">Track and manage your recently submitted applications</p>
              </div>
              <Link to="/applications" className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-0.5">
                <span>View All</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            <div className="divide-y divide-gray-50 dark:divide-gray-800">
              {userApps.length === 0 ? (
                <div className="py-8 text-center text-sm text-gray-400 dark:text-gray-500">
                  You haven’t applied for any jobs yet. <Link to="/jobs" className="text-indigo-600 dark:text-indigo-400 underline">Browse active jobs</Link>
                </div>
              ) : (
                userApps.slice(0, 4).map((app) => (
                  <div key={app.id} className="py-4 flex justify-between items-center first:pt-0 last:pb-0 transition-all hover:bg-gray-50/50 dark:hover:bg-gray-800/30 px-2 rounded-xl">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-gray-900 dark:text-white">{app.jobTitle}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{app.companyName} &bull; Applied on {app.appliedAt}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusColor(app.status)}`}>
                        {getStatusLabel(app.status)}
                      </span>
                      <Link to={`/jobs/${app.jobId}`} className="text-gray-400 hover:text-gray-900 dark:hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Scheduled Interviews + Notifications alerts */}
        <div className="space-y-8">
          
          {/* Scheduled interviews list */}
          <div className="dashboard-card bg-indigo-950 dark:bg-gray-900 border-indigo-900 text-white space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold">Interview Panels</h2>
              <p className="text-xs text-indigo-200">Prepare yourself with AI before the meeting starts</p>
            </div>

            <div className="space-y-4">
              {userInterviews.length === 0 ? (
                <div className="text-center py-6 text-xs text-indigo-300">
                  <Calendar className="h-8 w-8 text-indigo-400 mx-auto opacity-50 mb-2" />
                  No upcoming interview panels currently.
                </div>
              ) : (
                userInterviews.map((app) => (
                  <div key={app.id} className="bg-indigo-900/40 dark:bg-gray-800/60 p-4 rounded-2xl space-y-3 border border-indigo-800/40">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-sm font-bold truncate max-w-[150px]">{app.jobTitle}</p>
                        <p className="text-[11px] text-indigo-300">{app.companyName}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 uppercase font-bold">
                        {app.interview?.method}
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 text-xs text-indigo-200">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{app.interview?.date}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{app.interview?.time}</span>
                      </span>
                    </div>

                    {app.interview?.notes && (
                      <p className="text-[11px] text-indigo-300 italic leading-relaxed">
                        &ldquo;{app.interview.notes}&rdquo;
                      </p>
                    )}

                    <div className="flex space-x-2 pt-1">
                      {app.interview?.joinUrl && (
                        <a
                          href={app.interview.joinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 flex items-center justify-center space-x-1.5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-semibold transition-colors"
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>Join Video</span>
                        </a>
                      )}
                      <Link
                        to="/ai-assistant"
                        className="flex-1 flex items-center justify-center space-x-1 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors border border-indigo-500"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-yellow-300 animate-pulse" />
                        <span>Practice AI</span>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent alerts */}
          <div className="dashboard-card space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center space-x-1.5">
                <Bell className="h-5 w-5 text-indigo-600" />
                <span>Recent Alerts</span>
              </h2>
            </div>

            <div className="space-y-4">
              {userNotifications.length === 0 ? (
                <div className="text-center py-6 text-xs text-gray-400">
                  No notification alerts received.
                </div>
              ) : (
                userNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markAsRead(notif.id)}
                    className={`p-3 rounded-xl border transition-colors cursor-pointer text-xs ${
                      !notif.read
                        ? 'bg-indigo-50/20 border-indigo-100 dark:bg-indigo-950/20 dark:border-indigo-900/40 text-gray-900 dark:text-white'
                        : 'bg-white border-gray-100 dark:bg-gray-800/30 dark:border-gray-800 text-gray-500 dark:text-gray-400'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-semibold">{notif.title}</p>
                      {!notif.read && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mt-1" />}
                    </div>
                    <p className="mt-1 leading-relaxed">{notif.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
