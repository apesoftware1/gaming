'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AuthContext } from './AuthContext';
import { refreshSession } from './refreshSession';
import { loginWithPassword, registerCustomer, logoutSession } from './authApi';
import { clearAccessToken } from './tokenStore';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');

  // ensureSession is called from effects that would tear down and restart
  // mid-flight if its identity changed, so it reads auth state through refs and
  // keeps a stable identity instead of depending on [status, user].
  const userRef = useRef(user);
  const statusRef = useRef(status);
  userRef.current = user;
  statusRef.current = status;

  const loadExistingSession = useCallback(async () => {
    try {
      const currentUser = await refreshSession();
      setUser(currentUser);
      setStatus('authenticated');
    } catch {
      clearAccessToken();
      setUser(null);
      setStatus('anonymous');
    }
  }, []);

  useEffect(() => {
    loadExistingSession();
  }, [loadExistingSession]);

  const login = useCallback(async (credentials) => {
    const authenticatedUser = await loginWithPassword(credentials);
    setUser(authenticatedUser);
    setStatus('authenticated');
    return authenticatedUser;
  }, []);

  const register = useCallback(async (registrationDetails) => {
    const authenticatedUser = await registerCustomer(registrationDetails);
    setUser(authenticatedUser);
    setStatus('authenticated');
    return authenticatedUser;
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutSession();
    } finally {
      // logoutSession has already dropped the access token, so the UI must stop
      // claiming a session even when the request itself fails; otherwise the
      // header keeps showing a signed-in user that every call would 401 on.
      setUser(null);
      setStatus('anonymous');
    }
  }, []);

  const ensureSession = useCallback(async () => {
    if (statusRef.current === 'authenticated') return userRef.current;
    const currentUser = await refreshSession();
    setUser(currentUser);
    setStatus('authenticated');
    return currentUser;
  }, []);

  const value = useMemo(
    () => ({ user, status, login, register, logout, ensureSession }),
    [user, status, login, register, logout, ensureSession],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
