/**
 * Hook useAuth
 * Simplifie l'accès au store d'authentification
 */

import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';

export const useAuth = () => {
  const {
    user,
    isAuthenticated,
    isVisitor,
    isLoading,
    error,
    login,
    register,
    logout,
    loadUser,
    clearError,
    enterVisitorMode,
  } = useAuthStore();

  // Charger l'utilisateur au montage
  useEffect(() => {
    if (!user && !isLoading) {
      loadUser();
    }
  }, [user, isLoading, loadUser]);

  return {
    // État
    user,
    isAuthenticated,
    isVisitor,
    isLoading,
    error,
    
    // Actions
    login,
    register,
    logout,
    clearError,
    enterVisitorMode,
    
    // Helpers
    isStudent: user?.role === 'student',
    isTeacher: user?.role === 'teacher',
    isAdmin: user?.role === 'admin',
  };
};
