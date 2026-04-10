import { API_CONFIG } from '@/config/api.config';
import { ApiResponse, ErrorResponse } from '@/types/api.types';

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

class ApiClient {
  private readonly baseUrl: string;
  private readonly timeout: number;

  constructor() {
    this.baseUrl = API_CONFIG.BASE_URL;
    this.timeout = API_CONFIG.TIMEOUT;
  }

  private buildHeaders(): HeadersInit {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    const headers: HeadersInit = { 'Content-Type': 'application/json' };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  private async request<T>(url: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(`${this.baseUrl}${url}`, {
        method: options.method ?? 'GET',
        headers: this.buildHeaders(),
        body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
        signal: options.signal ?? controller.signal,
      });

      if (response.status === 204) {
        return { status: response.status };
      }

      const text = await response.text();
      const parsed = text ? (JSON.parse(text) as T | ErrorResponse) : undefined;

      if (!response.ok) {
        const errorObj = parsed as ErrorResponse | undefined;
        const message =
          errorObj?.message ??
          errorObj?.error ??
          `Request failed with status ${response.status}`;

        return {
          status: response.status,
          error: {
            status: response.status,
            error: errorObj?.error ?? response.statusText,
            message,
          },
        };
      }

      return {
        status: response.status,
        data: parsed as T,
      };
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : 'No response from server';

      return {
        status: 500,
        error: {
          status: 500,
          message,
        },
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async get<T>(url: string, signal?: AbortSignal): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'GET', signal });
  }

  async post<T>(url: string, body?: unknown, signal?: AbortSignal): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'POST', body, signal });
  }

  async put<T>(url: string, body?: unknown, signal?: AbortSignal): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'PUT', body, signal });
  }

  async delete<T>(url: string, signal?: AbortSignal): Promise<ApiResponse<T>> {
    return this.request<T>(url, { method: 'DELETE', signal });
  }
}

export const apiClient = new ApiClient();
