import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useNotificationStore } from '../store/notificationStore';
import { 
  Settings as SettingsIcon, 
  Moon, 
  Sun, 
  Bell, 
  Lock, 
  Check, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function Settings() {
  const { currentUser } = useAuthStore();
  const { addNotification } = useNotificationStore();

  const [darkMode, setDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark') || localStorage.getItem('theme') === 'dark';
  });

  const [emailAlerts, setEmailAlerts] = useState(true);
  const [interviewAlerts, setInterviewAlerts] = useState(true);
  const [success, setSuccess] = useState<string | null>(null);

  // Password reset fields
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');

  const toggleDarkMode = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    if (nextTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSaveConfigs = () => {
    setSuccess('General alert notification settings saved successfully.');
    if (currentUser) {
      addNotification(
        currentUser.id,
        'Settings Synchronized',
        'Your user parameters and security alert frequencies have been updated.',
        'application'
      );
    }
    setTimeout(() => setSuccess(null), 3000);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldPass || !newPass) return;
    setSuccess('Password updated successfully (simulation completed).');
    setOldPass('');
    setNewPass('');
    setTimeout(() => setSuccess(null), 3000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="settings-page">
      <div>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">System Settings</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage dark mode, alert delivery preferences, and security passwords</p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-400 rounded-2xl flex items-center space-x-2 text-sm font-semibold">
          <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Theme, preferences */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* General settings */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5 border-b pb-3 border-gray-50 dark:border-gray-800">
              <SettingsIcon className="h-4.5 w-4.5 text-indigo-500" />
              <span>General Preferences</span>
            </h2>

            {/* Theme selector */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/40 rounded-2xl border border-gray-100/30 dark:border-gray-800/20">
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">Visual Appearance Mode</p>
                <p className="text-xs text-gray-400 mt-0.5">Toggle between light slate mode and immersive night developer mode</p>
              </div>

              <button
                onClick={toggleDarkMode}
                className="p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-750 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl transition-all flex items-center space-x-1.5"
                id="toggle-dark-mode"
              >
                {darkMode ? <Sun className="h-4.5 w-4.5 text-amber-500" /> : <Moon className="h-4.5 w-4.5 text-indigo-500" />}
                <span className="text-xs font-semibold">{darkMode ? 'Activate Light' : 'Activate Dark'}</span>
              </button>
            </div>

            {/* Email notification toggle */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest flex items-center space-x-1">
                <Bell className="h-4 w-4 text-indigo-500" />
                <span>Notification Frequencies</span>
              </h3>

              <div className="space-y-3 text-xs font-medium text-gray-650 dark:text-gray-300">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 mt-0.5"
                  />
                  <div>
                    <p className="text-gray-900 dark:text-white font-bold">In-App Application Updates</p>
                    <p className="text-gray-450 dark:text-gray-400 mt-0.5 text-[11px] font-normal">Triggers alerts to your notifications bar when employers update your interview pipeline.</p>
                  </div>
                </label>

                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={interviewAlerts}
                    onChange={(e) => setInterviewAlerts(e.target.checked)}
                    className="h-4 w-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300 mt-0.5"
                  />
                  <div>
                    <p className="text-gray-900 dark:text-white font-bold">Upcoming Interview Reminder Alarms</p>
                    <p className="text-gray-450 dark:text-gray-400 mt-0.5 text-[11px] font-normal font-sans">Dispatches automated email prompts 1 hour before structured video panel meetings starts.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-50 dark:border-gray-800/60 flex justify-end">
              <button
                onClick={handleSaveConfigs}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold"
              >
                Save Preferences
              </button>
            </div>
          </div>

          {/* Password manager */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
            <h2 className="font-display text-base font-bold text-gray-900 dark:text-white flex items-center space-x-1.5 border-b pb-3 border-gray-50 dark:border-gray-800">
              <Lock className="h-4.5 w-4.5 text-indigo-500" />
              <span>Modify Password</span>
            </h2>

            <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-sm text-xs">
              <div className="space-y-1.5">
                <label className="block text-gray-400 font-bold uppercase tracking-wider">Current Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-gray-400 font-bold uppercase tracking-wider">New Secure Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  required
                />
              </div>

              <button
                type="submit"
                className="px-4 py-2 bg-gray-900 dark:bg-gray-750 text-white font-bold rounded-xl"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>

        {/* Right Column (Info box) */}
        <div className="space-y-8">
          <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-4 border border-slate-850">
            <h3 className="font-display font-bold text-base">Account Profile</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <p>Email: <strong className="text-white">{currentUser?.email || 'seeker@example.com'}</strong></p>
              <p>Role Type: <strong className="text-white uppercase">{currentUser?.role || 'seeker'}</strong></p>
              <p>Status: <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold rounded">Active Verified</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
