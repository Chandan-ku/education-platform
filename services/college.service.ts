import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { College, CollegeApprovalDTO } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const collegeService = {
  async getAll(signal?: AbortSignal): Promise<College[]> {
    const response = await apiClient.get<College[]>(API_CONFIG.ENDPOINTS.COLLEGES.BASE, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch colleges');
    return ensureData(response.data, 'Colleges response was empty');
  },

  async getById(id: number, signal?: AbortSignal): Promise<College> {
    const response = await apiClient.get<College>(API_CONFIG.ENDPOINTS.COLLEGES.BY_ID(id), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch college by ID');
    return ensureData(response.data, 'College response was empty');
  },

  async create(payload: College): Promise<College> {
    const response = await apiClient.post<College>(API_CONFIG.ENDPOINTS.COLLEGES.BASE, payload);
    if (response.error) throw new Error(response.error.message ?? 'Failed to create college');
    return ensureData(response.data, 'Create college response was empty');
  },

  async approve(id: number): Promise<College> {
    const response = await apiClient.put<College>(API_CONFIG.ENDPOINTS.COLLEGES.APPROVE(id));
    if (response.error) throw new Error(response.error.message ?? 'Failed to approve college');
    return ensureData(response.data, 'Approve college response was empty');
  },

  async getAllForApproval(signal?: AbortSignal): Promise<CollegeApprovalDTO[]> {
    const response = await apiClient.get<CollegeApprovalDTO[]>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_APPROVAL_ALL, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch college approvals');
    return ensureData(response.data, 'College approvals response was empty');
  },

  async getForApproval(id: number, signal?: AbortSignal): Promise<CollegeApprovalDTO> {
    const response = await apiClient.get<CollegeApprovalDTO>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_APPROVAL_BY_ID(id), signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch college approval detail');
    return ensureData(response.data, 'College approval detail response was empty');
  },

  async approveCollege(id: number): Promise<CollegeApprovalDTO> {
    const response = await apiClient.put<CollegeApprovalDTO>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_APPROVE(id));
    if (response.error) throw new Error(response.error.message ?? 'Failed to approve college from admin');
    return ensureData(response.data, 'Admin approve college response was empty');
  },

  async rejectCollege(id: number): Promise<CollegeApprovalDTO> {
    const response = await apiClient.put<CollegeApprovalDTO>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_REJECT(id));
    if (response.error) throw new Error(response.error.message ?? 'Failed to reject college from admin');
    return ensureData(response.data, 'Admin reject college response was empty');
  },

  async getPending(signal?: AbortSignal): Promise<CollegeApprovalDTO[]> {
    const response = await apiClient.get<CollegeApprovalDTO[]>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_PENDING, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch pending colleges');
    return ensureData(response.data, 'Pending colleges response was empty');
  },

  async getApproved(signal?: AbortSignal): Promise<College[]> {
    const response = await apiClient.get<College[]>(API_CONFIG.ENDPOINTS.ADMIN.COLLEGES_APPROVED, signal);
    if (response.error) throw new Error(response.error.message ?? 'Failed to fetch approved colleges');
    return ensureData(response.data, 'Approved colleges response was empty');
  },
};
