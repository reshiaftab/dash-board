import { useState, useRef, useEffect } from 'react';
import { Bell, User, Mail, Phone, CheckCheck, CalendarCheck, UserPlus, Wrench, Star, CalendarX, LogOut, Shield } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import useUser, { getInitials, formatRole } from '../hooks/useUser.js';

export default function Navbar({ onViewProfile }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, initials, roleLabel, refreshUser } = useUser();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'New Booking Created',
      description: 'Sarah Smith booked a plumbing service',
      time: '5 minutes ago',
      isRead: false,
      icon: CalendarCheck,
      bgColor: 'bg-red-100',
      iconColor: 'text-red-500',
    },
    {
      id: 2,
      title: 'New User Registration',
      description: 'Michael Brown has registered as a resident',
      time: '1 hour ago',
      isRead: false,
      icon: UserPlus,
      bgColor: 'bg-gray-100',
      iconColor: 'text-gray-500',
    },
    {
      id: 3,
      title: 'Service Provider Approved',
      description: 'Alice Williams has been approved as a service provider',
      time: '2 hours ago',
      isRead: true,
      icon: Wrench,
      bgColor: 'bg-gray-100',
      iconColor: 'text-gray-500',
    },
    {
      id: 4,
      title: 'New Review Posted',
      description: 'John Doe left a 5-star review for Bob Jones',
      time: '3 hours ago',
      isRead: true,
      icon: Star,
      bgColor: 'bg-yellow-100',
      iconColor: 'text-yellow-500',
    },
    {
      id: 5,
      title: 'Booking Cancelled',
      description: 'Robert Wilson cancelled booking BK-005',
      time: '5 hours ago',
      isRead: true,
      icon: CalendarX,
      bgColor: 'bg-red-100',
      iconColor: 'text-red-500',
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };

    if (notifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notifOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };

    if (profileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileOpen]);

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })));
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  const handleOpenProfile = async () => {
    try {
      refreshUser();
    } catch {
      /* ignore */
    }
    if (onViewProfile) {
      onViewProfile();
    }
    setProfileOpen(false);
  };

  // Route to title mapping
  const pageTitle = {
    '/dashboard': 'Dashboard',
    '/manage-residents': 'Manage Residents',
    '/manage-service-providers': 'Manage Service Providers',
    '/bookings': 'Bookings',
    '/ratings': 'Ratings & Reviews',
    '/reports': 'Reports & Analytics',
  };

  // Get current page title from route
  const currentTitle = pageTitle[location.pathname] || 'Home Services Dashboard';

  return (
    <>
      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <nav className="bg-white border-b border-gray-200 shadow-sm fixed top-0 left-64 right-0 z-10">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-800">{currentTitle}</h1>
          
          <div className="flex items-center gap-6">
            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={() => {
                  setNotifOpen(!notifOpen);
                  setProfileOpen(false);
                }}
                className="p-2 rounded-full text-gray-600 hover:text-gray-800 hover:bg-gray-100 hover:shadow-md transition-all duration-200"
              >
                <Bell size={24} />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Panel */}
              {notifOpen && (
                <div className="absolute right-0 top-12 z-50 w-80 bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-900">Notifications</span>
                      {unreadCount > 0 && (
                        <span className="bg-red-100 text-red-500 text-xs px-2 py-0.5 rounded-full font-medium">
                          {unreadCount} new
                        </span>
                      )}
                    </div>
                    <button
                      onClick={handleMarkAllAsRead}
                      className="text-gray-400 hover:text-gray-600 transition"
                    >
                      <CheckCheck className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Notifications List */}
                  <div className="max-h-96 overflow-y-auto no-scrollbar rounded-b-2xl">
                    {notifications.map((notif) => {
                      const IconComponent = notif.icon;
                      return (
                        <div
                          key={notif.id}
                          className={`flex items-start gap-3 px-4 py-3 border-b border-gray-50 cursor-pointer transition ${
                            notif.isRead ? 'bg-white hover:bg-gray-50' : 'bg-blue-50'
                          }`}
                        >
                          {/* Icon */}
                          <div
                            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${notif.bgColor}`}
                          >
                            <IconComponent className={`w-4 h-4 ${notif.iconColor}`} />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-800">{notif.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{notif.description}</p>
                            <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                          </div>

                          {/* Unread Dot */}
                          {!notif.isRead && (
                            <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-1" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Icon */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotifOpen(false);
                  if (!profileOpen) {
                    try { refreshUser(); } catch { /* ignore */ }
                  }
                }}
                className="relative flex items-center gap-3 px-2 py-1.5 rounded-full hover:bg-gray-100 transition group"
                title="My Account"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-sm group-hover:shadow-md transition">
                  {initials ? (
                    <span className="text-sm font-semibold text-white tracking-wide">
                      {initials}
                    </span>
                  ) : (
                    <User size={18} className="text-white" />
                  )}
                </div>
              </button>

              {/* My Account Panel */}
              {profileOpen && (
                <div className="absolute right-0 top-12 z-50 w-72 bg-white rounded-2xl border border-gray-200 shadow-xl overflow-hidden animate-[fadeIn_.15s_ease-out]">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center ring-2 ring-white/40">
                        <span className="text-base font-semibold text-white">
                          {initials || 'A'}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-white truncate">
                          {user?.name || 'Admin User'}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <Shield className="w-3 h-3 text-white/80" />
                          <p className="text-xs text-white/80">{roleLabel}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="px-4 py-3 border-b border-gray-100 flex flex-col gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                        <Mail className="w-3.5 h-3.5 text-gray-500" />
                      </div>
                      <span
                        className="text-xs text-gray-600 truncate"
                        title={user?.email || ''}
                      >
                        {user?.email || 'No email set'}
                      </span>
                    </div>
                    {user?.phone ? (
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center shrink-0">
                          <Phone className="w-3.5 h-3.5 text-gray-500" />
                        </div>
                        <span className="text-xs text-gray-600">{user.phone}</span>
                      </div>
                    ) : null}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col">
                    <button
                      onClick={handleOpenProfile}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition w-full text-left"
                    >
                      <User size={16} className="text-gray-400" />
                      View Full Profile
                    </button>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition w-full text-left border-t border-gray-100"
                    >
                      <LogOut size={16} className="text-red-400" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
