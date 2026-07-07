import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useNotificationStore } from '../../store/notificationStore';
import { 
  Briefcase, 
  Bell, 
  Menu, 
  X, 
  LogOut, 
  User as UserIcon, 
  Compass, 
  Bookmark, 
  Clock, 
  Sparkles, 
  Sun, 
  Moon, 
  ChevronDown,
  Building,
  Shield
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { currentUser, logout } = useAuthStore();
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  
  // Dark/Light Mode state
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Filter notifications for active user
  const userNotifications = notifications.filter(n => n.userId === currentUser?.id);
  const unreadCount = userNotifications.filter(n => !n.read).length;

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors duration-200" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
              <div className="w-8 h-8 bg-indigo-600 rounded-sm flex items-center justify-center text-white font-bold font-display">C</div>
              <span className="uppercase tracking-tight font-display">Career<span className="text-indigo-600 dark:text-indigo-400">Hub</span></span>
            </Link>

            {/* Desktop Left Nav Links */}
            <div className="hidden md:flex ml-8 space-x-1 h-16 items-center">
              <Link
                to="/jobs"
                className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive('/jobs')
                    ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                }`}
              >
                Browse Jobs
              </Link>

              {currentUser && currentUser.role === 'seeker' && (
                <>
                  <Link
                    to="/dashboard"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/dashboard')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/saved"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/saved')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    Bookmarks
                  </Link>
                  <Link
                    to="/applications"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/applications')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    My Applications
                  </Link>
                  <Link
                    to="/ai-assistant"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/ai-assistant')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    <Sparkles className="h-4 w-4 animate-pulse text-indigo-500 mr-1" />
                    <span>AI Assistant</span>
                  </Link>
                </>
              )}

              {currentUser && currentUser.role === 'employer' && (
                <>
                  <Link
                    to="/employer/dashboard"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/employer/dashboard')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    Employer Hub
                  </Link>
                </>
              )}

              {currentUser && currentUser.role === 'admin' && (
                <>
                  <Link
                    to="/admin/dashboard"
                    className={`px-3 h-full flex items-center text-xs font-bold uppercase tracking-wider transition-all ${
                      isActive('/admin/dashboard')
                        ? 'text-indigo-600 dark:text-indigo-400 border-b-2 border-indigo-600 dark:border-indigo-400 rounded-none'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border-b-2 border-transparent rounded-none'
                    }`}
                  >
                    <Shield className="h-4 w-4 mr-1" />
                    <span>Admin Panel</span>
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Desktop Right items */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
              aria-label="Toggle theme"
              id="theme-toggle"
            >
              {isDark ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-600" />}
            </button>

            {currentUser ? (
              <>
                {/* Notifications Center */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setNotifDropdownOpen(!notifDropdownOpen);
                      setUserDropdownOpen(false);
                    }}
                    className="relative p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors"
                    id="notifications-button"
                  >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  <AnimatePresence>
                    {notifDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setNotifDropdownOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-80 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl z-20 py-1"
                        >
                          <div className="px-4 py-2 border-b border-gray-50 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white">Notifications</span>
                            {unreadCount > 0 && (
                              <button 
                                onClick={() => markAllAsRead(currentUser.id)}
                                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
                              >
                                Mark all read
                              </button>
                            )}
                          </div>
                          <div className="max-h-64 overflow-y-auto">
                            {userNotifications.length === 0 ? (
                              <div className="px-4 py-8 text-center text-sm text-gray-400 dark:text-gray-500">
                                No notifications yet
                              </div>
                            ) : (
                              userNotifications.map((notif) => (
                                <div
                                  key={notif.id}
                                  onClick={() => {
                                    markAsRead(notif.id);
                                    if (notif.type === 'interview') navigate('/applications');
                                    setNotifDropdownOpen(false);
                                  }}
                                  className={`px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer border-b border-gray-50 dark:border-gray-700/30 transition-colors ${
                                    !notif.read ? 'bg-indigo-50/30 dark:bg-indigo-950/20' : ''
                                  }`}
                                >
                                  <div className="flex justify-between items-start">
                                    <p className="text-xs font-semibold text-gray-900 dark:text-white">{notif.title}</p>
                                    {!notif.read && <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 mt-1" />}
                                  </div>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{notif.message}</p>
                                </div>
                              ))
                            )}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setUserDropdownOpen(!userDropdownOpen);
                      setNotifDropdownOpen(false);
                    }}
                    className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    id="profile-dropdown-button"
                  >
                    <img
                      src={currentUser.avatar || `https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(currentUser.name)}`}
                      alt={currentUser.name}
                      className="h-8 w-8 rounded-full object-cover ring-2 ring-indigo-50 dark:ring-gray-800"
                    />
                    <span className="hidden lg:block text-sm font-medium text-gray-700 dark:text-gray-300">{currentUser.name}</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </button>

                  <AnimatePresence>
                    {userDropdownOpen && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setUserDropdownOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl z-25 py-2"
                        >
                          <div className="px-4 py-2 border-b border-gray-50 dark:border-gray-700">
                            <p className="text-xs text-gray-400 dark:text-gray-500">Logged in as</p>
                            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{currentUser.email}</p>
                            <span className="inline-block px-2 py-0.5 mt-1 rounded text-[10px] font-bold uppercase bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400">
                              {currentUser.role}
                            </span>
                          </div>

                          {currentUser.role === 'seeker' && (
                            <Link
                              to="/profile"
                              onClick={() => setUserDropdownOpen(false)}
                              className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                            >
                              <UserIcon className="h-4 w-4 text-gray-400" />
                              <span>My Profile</span>
                            </Link>
                          )}

                          <Link
                            to="/settings"
                            onClick={() => setUserDropdownOpen(false)}
                            className="flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                          >
                            <Compass className="h-4 w-4 text-gray-400" />
                            <span>Settings</span>
                          </Link>

                          <hr className="my-1 border-gray-50 dark:border-gray-700" />

                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-all"
                  id="navbar-login-link"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 rounded-xl shadow-sm transition-all"
                  id="navbar-register-link"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 mr-2 rounded-xl text-gray-500 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              {isDark ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-600" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-4 space-y-2 shadow-inner"
          >
            <Link
              to="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Browse Jobs
            </Link>

            {currentUser && currentUser.role === 'seeker' && (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Dashboard
                </Link>
                <Link
                  to="/saved"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Saved Jobs
                </Link>
                <Link
                  to="/applications"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Applications
                </Link>
                <Link
                  to="/ai-assistant"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20"
                >
                  AI Career Assistant
                </Link>
                <Link
                  to="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  My Profile
                </Link>
              </>
            )}

            {currentUser && currentUser.role === 'employer' && (
              <>
                <Link
                  to="/employer/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Employer Hub
                </Link>
              </>
            )}

            {currentUser && currentUser.role === 'admin' && (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Admin Panel
                </Link>
              </>
            )}

            <Link
              to="/settings"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Settings
            </Link>

            <hr className="border-gray-100 dark:border-gray-800" />

            {currentUser ? (
              <button
                onClick={handleLogout}
                className="w-full text-left block px-3 py-2 rounded-lg text-base font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20"
              >
                Sign Out
              </button>
            ) : (
              <div className="flex flex-col space-y-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2 border border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-xl"
                >
                  Register
                </Link>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
