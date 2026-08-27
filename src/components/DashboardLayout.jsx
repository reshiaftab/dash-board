import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useState, useEffect } from 'react';
import { Camera, Mail, Phone, Shield, Calendar, IdCard, X } from 'lucide-react';
import useUser, { formatRole } from '../hooks/useUser.js';

function formatDate(value) {
  if (!value) return '—';
  try {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
}

export default function DashboardLayout({ children, onViewProfile }) {
  const { user, loading, refreshUser, initials, roleLabel } = useUser();
  const [showProfileModal, setShowProfileModal] = useState(false);

  const openProfileModal = () => {
    refreshUser();
    setShowProfileModal(true);
  };
  const closeProfileModal = () => setShowProfileModal(false);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && showProfileModal) closeProfileModal();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [showProfileModal]);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Navbar onViewProfile={onViewProfile || openProfileModal} />
        <div className="pt-20 px-8 pb-8">
          {children}
        </div>
      </div>

      {showProfileModal && (
        <>
          <div className="bg-black/40 fixed inset-0 z-50 backdrop-blur-[2px]" onClick={closeProfileModal} />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-6 relative">
                <button
                  onClick={closeProfileModal}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition"
                  aria-label="Close profile"
                >
                  <X size={18} />
                </button>
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center ring-4 ring-white/30 shrink-0">
                    <span className="text-2xl font-semibold text-white tracking-wide">
                      {initials || 'A'}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-semibold text-white truncate">
                      {user?.name || 'Admin User'}
                    </h2>
                    <div className="flex items-center gap-1.5 mt-1">
                      <Shield className="w-3.5 h-3.5 text-white/80" />
                      <p className="text-sm text-white/90">{roleLabel}</p>
                    </div>
                    <p className="text-xs text-white/70 mt-1">
                      ID: {user?.id || user?._id || '—'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                {loading && (
                  <div className="flex items-center justify-center py-12 text-sm text-gray-500">
                    Loading profile...
                  </div>
                )}

                {!loading && (
                  <div className="space-y-5">
                    <div className="flex items-center gap-4 -mt-1">
                      <button className="flex items-center gap-2 border border-dashed border-gray-300 rounded-lg px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 transition">
                        <Camera className="w-4 h-4 text-gray-500" />
                        Change Profile Picture
                      </button>
                      <p className="text-[11px] text-gray-400">
                        JPG, PNG · Max 2MB
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <IdCard className="w-3.5 h-3.5" />
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={user?.name || ''}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <Mail className="w-3.5 h-3.5" />
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={user?.email || ''}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <Phone className="w-3.5 h-3.5" />
                          Phone
                        </label>
                        <input
                          type="tel"
                          value={user?.phone || '—'}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <Shield className="w-3.5 h-3.5" />
                          Role
                        </label>
                        <input
                          type="text"
                          value={formatRole(user?.role)}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          Last Login
                        </label>
                        <input
                          type="text"
                          value={formatDate(user?.lastLogin)}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>

                      <div>
                        <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
                          <IdCard className="w-3.5 h-3.5" />
                          Account Created
                        </label>
                        <input
                          type="text"
                          value={formatDate(user?.createdAt)}
                          disabled
                          className="w-full bg-gray-50 rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none border border-gray-100 disabled:cursor-default"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 mt-8 pt-4 border-t border-gray-100">
                  <button
                    onClick={closeProfileModal}
                    className="px-5 py-2 border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
