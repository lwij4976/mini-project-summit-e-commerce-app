import { useState, useEffect } from 'react';

// Auth utilities for MFEs that don't have direct access to AuthContext
const useAuth = () => {
  const [authState, setAuthState] = useState({
    isAuthenticated: false,
    user: null,
    token: null,
    loading: true
  });

  const TOKEN_KEY = 'authToken';
  const USER_KEY = 'userData';

  const getToken = () => {
    return sessionStorage.getItem(TOKEN_KEY);
  };

  const getCurrentUser = () => {
    const userJson = sessionStorage.getItem(USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  };

  const isAuthenticated = () => {
    const token = getToken();
    const user = getCurrentUser();
    
    if (!token || !user) {
      return false;
    }

    // Check if token is expired
    // If no exp field is present, try to decode the token directly
    if (!user.exp && token) {
      try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        
        const tokenData = JSON.parse(jsonPayload);
        const currentTime = Math.floor(Date.now() / 1000);
        return tokenData.exp > currentTime;
      } catch (e) {
        return false;
      }
    }

    const currentTime = Math.floor(Date.now() / 1000);
    return user.exp > currentTime;
  };

  const hasRole = (role) => {
    const user = getCurrentUser();
    return user && user.role === role;
  };

  const hasAnyRole = (roles) => {
    const user = getCurrentUser();
    return user && roles.includes(user.role);
  };

  const getAuthHeader = () => {
    const token = getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const requireAuth = () => {
    if (!isAuthenticated()) {
      window.dispatchEvent(new CustomEvent('auth:login-required'));
      return false;
    }
    return true;
  };

  const requireRole = (role) => {
    if (!hasRole(role)) {
      window.dispatchEvent(new CustomEvent('auth:access-denied', {
        detail: { requiredRole: role }
      }));
      return false;
    }
    return true;
  };

  const requireAnyRole = (roles) => {
    if (!hasAnyRole(roles)) {
      window.dispatchEvent(new CustomEvent('auth:access-denied', {
        detail: { requiredRoles: roles }
      }));
      return false;
    }
    return true;
  };

  useEffect(() => {
    // Initialize auth state
    const updateAuthState = () => {
      const authenticated = isAuthenticated();
      setAuthState({
        isAuthenticated: authenticated,
        user: getCurrentUser(),
        token: getToken(),
        loading: false
      });
    };

    updateAuthState();

    // Listen for auth changes
    const handleSignIn = (event) => {
      setAuthState({
        isAuthenticated: true,
        user: event.detail.user,
        token: event.detail.token,
        loading: false
      });
    };

    const handleSignOut = () => {
      setAuthState({
        isAuthenticated: false,
        user: null,
        token: null,
        loading: false
      });
    };

    const handleStorageChange = () => {
      updateAuthState();
    };

    window.addEventListener('auth:signed-in', handleSignIn);
    window.addEventListener('auth:signed-out', handleSignOut);
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('auth:signed-in', handleSignIn);
      window.removeEventListener('auth:signed-out', handleSignOut);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return {
    ...authState,
    getToken,
    getCurrentUser,
    hasRole,
    hasAnyRole,
    getAuthHeader,
    requireAuth,
    requireRole,
    requireAnyRole
  };
};

export default useAuth;