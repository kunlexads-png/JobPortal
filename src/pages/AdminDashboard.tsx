import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useJobStore } from '../store/jobStore';
import { useApplicationStore } from '../store/applicationStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  Users, 
  Briefcase, 
  Send, 
  Settings, 
  Trash, 
  Check, 
  X, 
  Sliders, 
  ShieldAlert, 
  ShieldCheck, 
  ToggleLeft, 
  ToggleRight,
  TrendingUp,
  SlidersHorizontal,
  Mail,
  Zap
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { formatCurrency } from '../utils/helpers';
import { UserRole } from '../types';

export default function AdminDashboard() {
  const { currentUser } = useAuthStore();
  const { jobs, editJob, deleteJob } = useJobStore();
  const { applications } = useApplicationStore();
  const { notifications } = useNotificationStore();

  if (!currentUser) return null;

  // Tabs: 'metrics' | 'users' | 'listings' | 'settings'
  const [activeTab, setActiveTab] = useState('metrics');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Load registered users from localStorage
  const [allUsers, setAllUsers] = useState<any[]>(() => {
    const raw = localStorage.getItem('portal_users');
    if (raw) return JSON.parse(raw);
    return [];
  });

  const saveUsersState = (users: any[]) => {
    setAllUsers(users);
    localStorage.setItem('portal_users', JSON.stringify(users));
  };

  const handleToggleUserSuspension = (userId: string, name: string) => {
    const updated = allUsers.map((user) => {
      if (user.id === userId) {
        const nextStatus = user.status === 'suspended' ? 'active' : 'suspended';
        return { ...user, status: nextStatus };
      }
      return user;
    });
    saveUsersState(updated);
    setSuccessMessage(`User status for ${name} toggled successfully.`);
    setTimeout(() => setSuccessMessage(null), 2500);
  };

  const handleChangeUserRole = (userId: string, newRole: UserRole, name: string) => {
    const updated = allUsers.map((user) => {
      if (user.id === userId) {
        return { ...user, role: newRole };
      }
      return user;
    });
    saveUsersState(updated);
    setSuccessMessage(`User role for ${name} upgraded to ${newRole}.`);
    setTimeout(() => setSuccessMessage(null), 2500);
  };

  const handleApproveRejectListing = (jobId: string, approve: boolean, title: string) => {
    editJob(jobId, { status: approve ? 'active' : 'closed' });
    setSuccessMessage(`Listing "${title}" successfully moderated.`);
    setTimeout(() => setSuccessMessage(null), 2500);
  };

  // Charts data
  const userGrowthData = [
    { name: 'Jan', seekers: 120, employers: 30 },
    { name: 'Feb', seekers: 210, employers: 45 },
    { name: 'Mar', seekers: 340, employers: 60 },
    { name: 'Apr', seekers: 480, employers: 75 },
    { name: 'May', seekers: 670, employers: 95 },
    { name: 'Jun', seekers: 890, employers: 120 },
    { name: 'Jul', seekers: allUsers.length * 100 || 1100, employers: 150 }
  ];

  const categoryBreakdown = [
    { name: 'Software', jobs: jobs.filter(j => j.category === 'Software Development').length || 3 },
    { name: 'Design', jobs: jobs.filter(j => j.category === 'Product Design').length || 2 },
    { name: 'Marketing', jobs: jobs.filter(j => j.category === 'Marketing & Brand').length || 1 },
    { name: 'Operations', jobs: jobs.filter(j => j.category === 'Finance & Operations').length || 2 },
    { name: 'CS', jobs: jobs.filter(j => j.category === 'Customer Experience').length || 1 }
  ];

  return (
    <div className="space-y-8 animate-fade-in" id="admin-dashboard-root">
      
      {/* Toast Alert */}
      {successMessage && (
        <div className="fixed top-20 right-6 z-50 flex items-center space-x-2 p-4 bg-emerald-500 text-white rounded-2xl shadow-xl animate-bounce">
          <Check className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold">{successMessage}</span>
        </div>
      )}

      {/* Admin Greeting header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-900 text-white p-6 md:p-8 rounded-3xl border border-gray-800 shadow-md">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1 px-2 py-0.5 bg-rose-500/10 text-rose-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Root Administrator Access</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight">System Console</h1>
          <p className="text-xs text-gray-400">Moderating registrations, verifying postings, and managing email dispatch networks</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-xl">
            <Users className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{allUsers.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Registered Accounts</p>
          </div>
        </div>

        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl">
            <Briefcase className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{jobs.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Active Job Vacancies</p>
          </div>
        </div>

        <div className="dashboard-card flex items-center space-x-4">
          <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-xl">
            <Send className="h-6 w-6 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-gray-900 dark:text-white">{applications.length}</p>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Dispatched Resumes</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-150 dark:border-gray-800 gap-2">
        {[
          { id: 'metrics', label: 'Metrics & Charts' },
          { id: 'users', label: 'User Directory' },
          { id: 'listings', label: 'Listing Moderation' },
          { id: 'settings', label: 'Global Configurations' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-3 px-4 font-semibold text-xs border-b-2 rounded-t-lg -mb-[2px] transition-all ${
              activeTab === tab.id
                ? 'border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'border-transparent text-gray-400 hover:text-gray-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      {activeTab === 'metrics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* User Growth Chart */}
          <div className="dashboard-card space-y-6">
            <div>
              <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Account Registration Velocity</h2>
              <p className="text-xs text-gray-400">Visualizing registered seeker vs employer growth trends over time</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userGrowthData}>
                  <defs>
                    <linearGradient id="colorSeekers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={11} tickLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px' }} />
                  <Area type="monotone" dataKey="seekers" stroke="#6366f1" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSeekers)" name="Job Seekers" />
                  <Area type="monotone" dataKey="employers" stroke="#10b981" strokeWidth={2.5} name="Employers" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Job Categories Chart */}
          <div className="dashboard-card space-y-6">
            <div>
              <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Active Postings by Job Category</h2>
              <p className="text-xs text-gray-400">Total vacancies listed across primary industry sectors</p>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryBreakdown}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                  <XAxis dataKey="name" stroke="#9ca3af" fontSize={10} tickLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', color: '#fff', borderRadius: '12px', border: 'none', fontSize: '11px' }} />
                  <Bar dataKey="jobs" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={35} name="Vacancies" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b pb-3">
            <div>
              <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Corporate User Directory</h2>
              <p className="text-xs text-gray-500">Manage privileges, change permissions, or suspend platform profiles</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800 text-xs text-left">
              <thead className="bg-gray-50/50 dark:bg-gray-850 text-gray-400 font-bold uppercase">
                <tr>
                  <th className="px-4 py-3">User Details</th>
                  <th className="px-4 py-3">System Role</th>
                  <th className="px-4 py-3">Account Status</th>
                  <th className="px-4 py-3 text-right">Moderator Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-55 dark:divide-gray-800 text-gray-700 dark:text-gray-300">
                {allUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50/20 dark:hover:bg-gray-800/25">
                    <td className="px-4 py-3 font-bold text-gray-900 dark:text-white">
                      <div>{user.name}</div>
                      <div className="text-[10px] text-gray-400 font-normal">{user.email}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold capitalize">
                      <select
                        value={user.role}
                        onChange={(e) => handleChangeUserRole(user.id, e.target.value as UserRole, user.name)}
                        className="p-1 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded text-xs"
                      >
                        <option value="seeker">Job Seeker</option>
                        <option value="employer">Employer</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        user.status === 'suspended'
                          ? 'bg-rose-50 text-rose-600 border border-rose-100'
                          : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                      }`}>
                        {user.status || 'active'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-1">
                      <button
                        onClick={() => handleToggleUserSuspension(user.id, user.name)}
                        className={`p-1.5 rounded-lg border text-[11px] font-semibold transition-all ${
                          user.status === 'suspended'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100'
                            : 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100'
                        }`}
                        id={`suspend-toggle-${user.id}`}
                      >
                        {user.status === 'suspended' ? 'Reactivate' : 'Suspend'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'listings' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 rounded-3xl shadow-sm space-y-6">
          <div>
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Marketplace Listing Approvals</h2>
            <p className="text-xs text-gray-500 mt-0.5 font-medium">Verify structural details of jobs published on the network before they display publicly</p>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100 dark:divide-gray-800 text-xs text-left">
              <thead className="bg-gray-50/50 dark:bg-gray-850 text-gray-400 font-bold uppercase">
                <tr>
                  <th className="px-4 py-3">Job Listing</th>
                  <th className="px-4 py-3">Employer / Company</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Verification moderations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-55 text-gray-700 dark:text-gray-300">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-gray-50/20 dark:hover:bg-gray-850/30">
                    <td className="px-4 py-3">
                      <div className="font-bold text-gray-900 dark:text-white">{job.title}</div>
                      <div className="text-[10px] text-gray-400">{job.location} &bull; {formatCurrency(job.salaryMin)} - {formatCurrency(job.salaryMax)}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold">{job.companyName}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        job.status === 'active'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-amber-50 text-amber-600 border border-amber-100'
                      }`}>
                        {job.status === 'active' ? 'Approved' : 'Flagged/Archived'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right space-x-1">
                      {job.status !== 'active' ? (
                        <button
                          onClick={() => handleApproveRejectListing(job.id, true, job.title)}
                          className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg"
                          title="Approve Listing"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => handleApproveRejectListing(job.id, false, job.title)}
                          className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg"
                          title="Flag Listing"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => {
                          deleteJob(job.id);
                          setSuccessMessage('Listing deleted successfully from system databases.');
                          setTimeout(() => setSuccessMessage(null), 2500);
                        }}
                        className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                        title="Hard Delete"
                        id={`admin-delete-job-${job.id}`}
                      >
                        <Trash className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
          <div className="border-b pb-4 mb-4">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white">Global System Configuration</h2>
            <p className="text-xs text-gray-500">Configure global parameters, security tokens, and mock email loops</p>
          </div>

          <div className="space-y-4 max-w-xl text-xs">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/40 rounded-xl">
              <div className="space-y-0.5">
                <p className="font-bold text-gray-900 dark:text-white">Dispatched Mock Email Notifications</p>
                <p className="text-gray-400">Triggers immediate feedback alerts to candidates via virtual templates</p>
              </div>
              <button className="text-indigo-600"><ToggleRight className="h-8 w-8" /></button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/40 rounded-xl">
              <div className="space-y-0.5">
                <p className="font-bold text-gray-900 dark:text-white">Enable Automated AI Cover Letter Optimization</p>
                <p className="text-gray-400">Uses internal generative pipeline directly when seeker applications trigger</p>
              </div>
              <button className="text-indigo-600"><ToggleRight className="h-8 w-8" /></button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/40 rounded-xl">
              <div className="space-y-0.5">
                <p className="font-bold text-gray-900 dark:text-white">Platform Public Registration</p>
                <p className="text-gray-400">Allows uninvited candidates to register profiles and self-nominate</p>
              </div>
              <button className="text-indigo-600"><ToggleRight className="h-8 w-8" /></button>
            </div>

            <div className="p-4 bg-rose-50/10 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl text-rose-700 dark:text-rose-400 space-y-2">
              <span className="font-bold flex items-center space-x-1">
                <ShieldAlert className="h-4 w-4" />
                <span>System Root Maintenance Mode</span>
              </span>
              <p className="text-[11px] leading-relaxed">
                Activating maintenance blocks all applicant applications, company vacancy postings, and AI review loops. Use with absolute caution.
              </p>
              <button className="px-4 py-2 bg-rose-600 text-white font-bold rounded-lg hover:bg-rose-700 transition-colors">
                Activate Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
