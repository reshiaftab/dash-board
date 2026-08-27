import { useState, useEffect, useCallback } from 'react';
import api from '../utils/api.js';

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const normalizeUser = (u) => {
  if (!u || typeof u !== 'object') return null;
  return {
    id: u.id ?? u._id ?? null,
    name: u.name ?? u.fullName ?? u.username ?? 'Admin User',
    email: u.email ?? '',
    role: u.role ?? 'admin',
    phone: u.phone ?? u.phoneNumber ?? u.contact ?? null,
    lastLogin: u.lastLogin ?? null,
    createdAt: u.createdAt ?? null,
    approval_status: u.approval_status ?? u.approvalStatus ?? 'approved',
    service_category: u.service_category ?? u.serviceCategory ?? null,
    isActive: typeof u.isActive === 'boolean' ? u.isActive : true,
    raw: u,
  };
};

export const getInitials = (name = 'Admin') => {
  const parts = String(name)
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'A';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const formatRole = (role) => {
  const map = {
    admin: 'Administrator',
    manager: 'Manager',
    staff: 'Staff Member',
  };
  const key = String(role || 'admin').toLowerCase();
  return map[key] || key.charAt(0).toUpperCase() + key.slice(1);
};

export default function useUser({ autoFetch = true } = {}) {
  const [user, setUser] = useState(() => normalizeUser(getStoredUser()));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const storeUser = useCallback((normalized) => {
    setUser(normalized);
    if (normalized?.raw) {
      try {
        localStorage.setItem('user', JSON.stringify(normalized.raw));
      } catch {
        /* ignore */
      }
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setError(null);
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await api.auth.me();
      const normalized = normalizeUser(res.data?.user);
      storeUser(normalized);
      return normalized;
    } catch (err) {
      setError(err.message || 'Failed to load profile');
      return null;
    } finally {
      setLoading(false);
    }
  }, [storeUser]);

  useEffect(() => {
    if (autoFetch && !user) {
      refreshUser();
    }
  }, [autoFetch, user, refreshUser]);

  return {
    user,
    loading,
    error,
    refreshUser,
    initials: getInitials(user?.name),
    roleLabel: formatRole(user?.role),
  };
}
