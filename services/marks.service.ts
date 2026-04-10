import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { Marks } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const marksService = {
  async getAll(signal?: AbortSignal): Promise<Marks[]> {
    const response = await apiClient.get<Marks[]>(API_CONFIG.ENDPOINTS.MARKS.BASE, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch marks');
    return ensureData(response.data, 'Marks response was empty');
  },

  async add(payload: Marks): Promise<Marks> {
    const response = await apiClient.post<Marks>(API_CONFIG.ENDPOINTS.MARKS.BASE, payload);
    if (response.error) throw new Error(response.error.message ?? 'Failed to add marks');
    return ensureData(response.data, 'Add marks response was empty');
  },

  async getByStudent(studentId: number, semester: number, signal?: AbortSignal): Promise<Marks[]> {
    const response = await apiClient.get<Marks[]>(API_CONFIG.ENDPOINTS.MARKS.BY_STUDENT(studentId, semester), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch student marks');
    return ensureData(response.data, 'Student marks response was empty');
  },
};
