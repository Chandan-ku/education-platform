import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { AdminReportResponse, College, Course, User } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export interface AdminDashboardSnapshot {
  colleges: College[];
  users: User[];
  courses: Course[];
  reports: AdminReportResponse;
  partialErrors: string[];
}

export const adminService = {
  async getColleges(signal?: AbortSignal): Promise<College[]> {
    const response = await apiClient.get<College[]>(API_CONFIG.ENDPOINTS.ADMIN.DASHBOARD_COLLEGES, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin colleges');
    return ensureData(response.data, 'Admin colleges response was empty');
  },

  async getUsers(signal?: AbortSignal): Promise<User[]> {
    const response = await apiClient.get<User[]>(API_CONFIG.ENDPOINTS.ADMIN.DASHBOARD_USERS, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin users');
    return ensureData(response.data, 'Admin users response was empty');
  },

  async getCourses(signal?: AbortSignal): Promise<Course[]> {
    const response = await apiClient.get<Course[]>(API_CONFIG.ENDPOINTS.ADMIN.DASHBOARD_COURSES, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin courses');
    return ensureData(response.data, 'Admin courses response was empty');
  },

  async getReports(signal?: AbortSignal): Promise<AdminReportResponse> {
    const response = await apiClient.get<AdminReportResponse>(API_CONFIG.ENDPOINTS.ADMIN.REPORTS, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch admin reports');
    return ensureData(response.data, 'Admin reports response was empty');
  },

  async getDashboardSnapshot(signal?: AbortSignal): Promise<AdminDashboardSnapshot> {
    const [collegesResult, usersResult, coursesResult, reportsResult] = await Promise.allSettled([
      this.getColleges(signal),
      this.getUsers(signal),
      this.getCourses(signal),
      this.getReports(signal),
    ]);

    const partialErrors: string[] = [];

    const colleges = collegesResult.status === 'fulfilled' ? collegesResult.value : [];
    if (collegesResult.status === 'rejected') partialErrors.push(collegesResult.reason?.message ?? 'Colleges failed');

    const users = usersResult.status === 'fulfilled' ? usersResult.value : [];
    if (usersResult.status === 'rejected') partialErrors.push(usersResult.reason?.message ?? 'Users failed');

    const courses = coursesResult.status === 'fulfilled' ? coursesResult.value : [];
    if (coursesResult.status === 'rejected') partialErrors.push(coursesResult.reason?.message ?? 'Courses failed');

    const reports =
      reportsResult.status === 'fulfilled'
        ? reportsResult.value
        : {
            totalColleges: colleges.length,
            totalUsers: users.length,
            totalCourses: courses.length,
            totalStudents: 0,
            totalPayments: 0,
          };

    if (reportsResult.status === 'rejected') partialErrors.push(reportsResult.reason?.message ?? 'Reports failed');

    if (partialErrors.length === 4) {
      throw new Error('Unable to load any dashboard sources');
    }

    return { colleges, users, courses, reports, partialErrors };
  },
};
