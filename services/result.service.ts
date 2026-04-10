import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { Result } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const resultService = {
  async getAll(signal?: AbortSignal): Promise<Result[]> {
    const response = await apiClient.get<Result[]>(API_CONFIG.ENDPOINTS.RESULTS.BASE, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch results');
    return ensureData(response.data, 'Results response was empty');
  },

  async upload(payload: Result): Promise<Result> {
    const response = await apiClient.post<Result>(API_CONFIG.ENDPOINTS.RESULTS.BASE, payload);
    if (response.error) throw new Error(response.error.message ?? 'Failed to upload result');
    return ensureData(response.data, 'Upload result response was empty');
  },

  async getByStudent(studentId: number, signal?: AbortSignal): Promise<Result[]> {
    const response = await apiClient.get<Result[]>(API_CONFIG.ENDPOINTS.RESULTS.BY_STUDENT(studentId), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch student results');
    return ensureData(response.data, 'Student results response was empty');
  },
};
