import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import {
  DropCourseRequest,
  EnrollmentRequest,
  EnrollmentResponse,
  Course,
  EnrollmentManagementDTO,
} from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const enrollmentService = {
  async enrollStudent(payload: EnrollmentRequest): Promise<EnrollmentResponse> {
    const response = await apiClient.post<EnrollmentResponse>(API_CONFIG.ENDPOINTS.ENROLLMENTS.ENROLL, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to enroll in course');
    }

    return ensureData(response.data, 'Enrollment response was empty');
  },

  async getStudentCourses(studentId: number, signal?: AbortSignal): Promise<Course[]> {
    const response = await apiClient.get<Course[]>(API_CONFIG.ENDPOINTS.ENROLLMENTS.STUDENT_COURSES(studentId), signal);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to load student courses');
    }

    return ensureData(response.data, 'Student courses response was empty');
  },

  async dropCourse(payload: DropCourseRequest): Promise<{ message: string }> {
    const response = await apiClient.put<{ message: string }>(API_CONFIG.ENDPOINTS.ENROLLMENTS.DROP, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to drop course');
    }

    return ensureData(response.data, 'Drop response was empty');
  },

  async getAllForAdmin(signal?: AbortSignal): Promise<EnrollmentManagementDTO[]> {
    const response = await apiClient.get<EnrollmentManagementDTO[]>(API_CONFIG.ENDPOINTS.ADMIN.ENROLLMENTS_ALL, signal);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to load admin enrollments');
    }

    return ensureData(response.data, 'Admin enrollments response was empty');
  },
};
