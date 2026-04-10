import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { Course } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const courseService = {
  async getAll(signal?: AbortSignal): Promise<Course[]> {
    const response = await apiClient.get<Course[]>(API_CONFIG.ENDPOINTS.COURSES.BASE, signal);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to fetch courses');
    }

    return ensureData(response.data, 'Courses response was empty');
  },

  async getById(id: number, signal?: AbortSignal): Promise<Course> {
    const response = await apiClient.get<Course>(API_CONFIG.ENDPOINTS.COURSES.BY_ID(id), signal);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to fetch course by ID');
    }

    return ensureData(response.data, 'Course response was empty');
  },

  async create(payload: Omit<Course, 'id'>): Promise<Course> {
    const response = await apiClient.post<Course>(API_CONFIG.ENDPOINTS.COURSES.BASE, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to create course');
    }

    return ensureData(response.data, 'Create course response was empty');
  },

  async update(id: number, payload: Omit<Course, 'id'>): Promise<Course> {
    const response = await apiClient.put<Course>(API_CONFIG.ENDPOINTS.COURSES.BY_ID(id), payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to update course');
    }

    return ensureData(response.data, 'Update course response was empty');
  },

  async delete(id: number): Promise<{ message?: string }> {
    const response = await apiClient.delete<{ message?: string }>(API_CONFIG.ENDPOINTS.COURSES.BY_ID(id));
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to delete course');
    }

    if (response.status === 204) {
      return { message: 'Deleted' };
    }

    return ensureData(response.data, 'Delete course response was empty');
  },
};
