import { useCallback, useEffect, useState } from 'react';
import { authService } from '@/services/auth.service';
import { AuthResponse, LoginRequest, RegisterRequest } from '@/types/api.types';

interface UseAuthReturn {
  user: AuthResponse | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<AuthResponse>;
  register: (data: RegisterRequest) => Promise<AuthResponse>;
  logout: () => void;
  studentId: number | null;
  isLoading: boolean;
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<AuthResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [studentId, setStudentId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const idValue = typeof window !== 'undefined' ? localStorage.getItem('studentId') : null;
    const parsedStudentId = idValue ? Number(idValue) : null;
    setStudentId(Number.isNaN(parsedStudentId ?? NaN) ? null : parsedStudentId);
    setIsLoading(false);

    const token = authService.getToken();
    setLoading(false);
    if (!token) {
      setUser(null);
    }
  }, []);

  const login = useCallback(async (credentials: LoginRequest): Promise<AuthResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await authService.login(credentials);
      setUser(response);
      return response;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (data: RegisterRequest): Promise<AuthResponse> => {
    setLoading(true);
    setError(null);

    try {
      const response = await authService.register(data);
      setUser(response);
      return response;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setStudentId(null);
    setError(null);
  }, []);

  return {
    user,
    loading,
    error,
    isAuthenticated: authService.isAuthenticated(),
    login,
    register,
    logout,
    studentId,
    isLoading,
  };
}
