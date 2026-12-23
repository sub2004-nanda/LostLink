import { createContext, useContext, useEffect, useState } from 'react';
import { fetchMe, loginUser, registerUser } from '../api/auth.js';
import { clearToken, getToken, setToken } from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getToken()));
  const [offline, setOffline] = useState(false);

  // Restore the session after a page refresh.
  useEffect(() => {
    if (!getToken()) return;
    fetchMe()
      .then(setUser)
      .catch((error) => {
        // Keep the token if the server is only unreachable.
        if (error.response?.status !== 401) setOffline(true);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const reset = () => setUser(null);
    window.addEventListener('lostlink:logout', reset);
    return () => window.removeEventListener('lostlink:logout', reset);
  }, []);

  const startSession = ({ token, user: account }) => {
    setToken(token);
    setUser(account);
  };

  const value = {
    user,
    loading,
    offline,
    login: async (data) => startSession(await loginUser(data)),
    register: async (data) => startSession(await registerUser(data)),
    logout: () => {
      clearToken();
      setUser(null);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
