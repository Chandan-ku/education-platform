import { API_CONFIG } from '@/config/api.config';
import { apiClient } from '@/services/api.client';
import { AssignFeeRequest, Fee, FeeStatusResponse, PaymentRequest } from '@/types/api.types';

function ensureData<T>(data: T | undefined, fallbackMessage: string): T {
  if (data !== undefined) {
    return data;
  }
  throw new Error(fallbackMessage);
}

export const feeService = {
  async assign(payload: AssignFeeRequest): Promise<Fee> {
    const response = await apiClient.post<Fee>(API_CONFIG.ENDPOINTS.FEES.ASSIGN, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to assign fee');
    }

    return ensureData(response.data, 'Assign fee response was empty');
  },

  async pay(payload: PaymentRequest): Promise<{ message?: string; status?: string }> {
    const response = await apiClient.post<{ message?: string; status?: string }>(API_CONFIG.ENDPOINTS.FEES.PAY, payload);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to process payment');
    }

    return ensureData(response.data, 'Payment response was empty');
  },

  async getStatus(studentId: number, signal?: AbortSignal): Promise<FeeStatusResponse> {
    const response = await apiClient.get<FeeStatusResponse>(API_CONFIG.ENDPOINTS.FEES.STATUS(studentId), signal);
    if (response.error) {
      throw new Error(response.error.message ?? 'Failed to load fee status');
    }

    return ensureData(response.data, 'Fee status response was empty');
  },
};
