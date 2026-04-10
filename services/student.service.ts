import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import {
  AdminStudentDTO,
  Student,
  StudentDashboardResponse,
  StudentRequestDTO,
  StudentResponseDTO,
  StudentUpdateDTO,
} from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const studentService = {
  async getAll(signal?: AbortSignal): Promise<Student[]> {
    const response = await apiClient.get<Student[]>(API_CONFIG.ENDPOINTS.STUDENTS.BASE, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch students');
    return ensureData(response.data, 'Students response was empty');
  },

  async getById(id: number, signal?: AbortSignal): Promise<Student> {
    const response = await apiClient.get<Student>(API_CONFIG.ENDPOINTS.STUDENTS.BY_ID(id), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch student by ID');
    return ensureData(response.data, 'Student response was empty');
  },

  async getByEnrollmentNumber(enrollmentNumber: string, signal?: AbortSignal): Promise<Student> {
    const response = await apiClient.get<Student>(API_CONFIG.ENDPOINTS.STUDENTS.BY_ENROLLMENT(enrollmentNumber), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch student by enrollment number');
    return ensureData(response.data, 'Student enrollment response was empty');
  },

  async getDashboard(studentId: number, signal?: AbortSignal): Promise<StudentDashboardResponse> {
    const response = await apiClient.get<StudentDashboardResponse>(API_CONFIG.ENDPOINTS.STUDENTS.DASHBOARD(studentId), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch student dashboard');
    return ensureData(response.data, 'Student dashboard response was empty');
  },

  async create(payload: StudentRequestDTO): Promise<StudentResponseDTO> {
    const response = await apiClient.post<StudentResponseDTO>(API_CONFIG.ENDPOINTS.STUDENTS.BASE, payload);
    if (response.error) throw new Error(response.error.message ?? 'Failed to create student');
    return ensureData(response.data, 'Create student response was empty');
  },

  async getAllForAdmin(signal?: AbortSignal): Promise<AdminStudentDTO[]> {
    const response = await apiClient.get<AdminStudentDTO[]>(API_CONFIG.ENDPOINTS.ADMIN.STUDENTS_ALL, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin students');
    return ensureData(response.data, 'Admin students response was empty');
  },

  async getForAdmin(studentId: number, signal?: AbortSignal): Promise<AdminStudentDTO> {
    const response = await apiClient.get<AdminStudentDTO>(API_CONFIG.ENDPOINTS.ADMIN.STUDENTS_BY_ID(studentId), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin student');
    return ensureData(response.data, 'Admin student response was empty');
  },

  async update(studentId: number, payload: StudentUpdateDTO): Promise<AdminStudentDTO> {
    const response = await apiClient.put<AdminStudentDTO>(API_CONFIG.ENDPOINTS.ADMIN.STUDENTS_UPDATE(studentId), payload);
    if (response.error) throw new Error(response.error.message ?? 'Failed to update student');
    return ensureData(response.data, 'Update student response was empty');
  },

  async delete(studentId: number): Promise<{ message: string }> {
    const response = await apiClient.delete<{ message: string }>(API_CONFIG.ENDPOINTS.ADMIN.STUDENTS_DELETE(studentId));
    if (response.error) throw new Error(response.error.message ?? 'Failed to delete student');
    return ensureData(response.data, 'Delete student response was empty');
  },
};
