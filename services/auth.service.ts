import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { AuthResponse, LoginRequest, RegisterRequest } from '@/types/api.types';

function requireData<T>(
  status: number,
  data: T | undefined,
  message: string,
): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(`${message} (HTTP ${status})`);
}

export const authService = {
  async register(payload: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_CONFIG.ENDPOINTS.AUTH.REGISTER, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to register user');
    }

    const auth = requireData(response.status, response.data, 'Registration returned empty response');
    if (auth.token) {
      localStorage.setItem('token', auth.token);
    }
    localStorage.setItem('userId', String(auth.id));
    localStorage.setItem('studentId', String(auth.id));
    localStorage.setItem('role', auth.role);

    return auth;
  },

  async login(payload: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(API_CONFIG.ENDPOINTS.AUTH.LOGIN, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to login');
    }

    const auth = requireData(response.status, response.data, 'Login returned empty response');
    if (auth.token) {
      localStorage.setItem('token', auth.token);
    }
    localStorage.setItem('userId', String(auth.id));
    localStorage.setItem('studentId', String(auth.id));
    localStorage.setItem('role', auth.role);

    return auth;
  },

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('studentId');
    localStorage.removeItem('role');
  },

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  },

  isAuthenticated(): boolean {
    return this.getToken() !== null;
  },
};
