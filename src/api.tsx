// API utility class for making HTTP requests

import { backendBaseUrl } from "./enviroment";
import type { ApiRequestOptions, ApiResponse,} from "@types";

export class ApiClient {
  private baseUrl: string;
  private defaultHeaders: Record<string, string>;

  constructor(baseUrl?: string, defaultHeaders: Record<string, string> = {}) {
    this.baseUrl = baseUrl || backendBaseUrl || window.location.origin;
    this.defaultHeaders = {
      'Content-Type': 'application/json',
      ...defaultHeaders,
    };
  }

  /**
   * Generic API request method
   */
  async request<TResponse = unknown, TBody = unknown>(
    options: ApiRequestOptions<TBody>
  ): Promise<ApiResponse<TResponse>> {
    const { endpoint, method, body, headers = {} } = options;
    
    const url = `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : '/' + endpoint}`;
    const config: RequestInit = {
      method,
      headers: {
        ...this.defaultHeaders,
        ...headers,
      },
    };

    // Add body for methods that support it
    if (body && ['POST', 'PUT', 'PATCH'].includes(method)) {
      config.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, config);
      
      let data: TResponse | undefined;
      
      // Only try to parse JSON if there's content
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      }

      return {
        data,
        status: response.status,
        error: response.ok ? undefined : `HTTP ${response.status}: ${response.statusText}`,
      };
    } catch (error) {
      return {
        status: 0,
        error: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  /**
   * Make a GET request
   */
  async get<TResponse = unknown>(
    endpoint: string,
    headers?: Record<string, string>
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ endpoint, method: 'GET', headers });
  }

  /**
   * Make a POST request
   */
  async post<TResponse = unknown, TBody = unknown>(
    endpoint: string,
    body?: TBody,
    headers?: Record<string, string>
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse, TBody>({ endpoint, method: 'POST', body, headers });
  }

  /**
   * Make a PUT request
   */
  async put<TResponse = unknown, TBody = unknown>(
    endpoint: string,
    body?: TBody,
    headers?: Record<string, string>
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse, TBody>({ endpoint, method: 'PUT', body, headers });
  }

  /**
   * Make a DELETE request
   */
  async delete<TResponse = unknown>(
    endpoint: string,
    headers?: Record<string, string>
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse>({ endpoint, method: 'DELETE', headers });
  }

  /**
   * Make a PATCH request
   */
  async patch<TResponse = unknown, TBody = unknown>(
    endpoint: string,
    body?: TBody,
    headers?: Record<string, string>
  ): Promise<ApiResponse<TResponse>> {
    return this.request<TResponse, TBody>({ endpoint, method: 'PATCH', body, headers });
  }

  /**
   * Set default headers for all requests
   */
  setDefaultHeaders(headers: Record<string, string>): void {
    this.defaultHeaders = { ...this.defaultHeaders, ...headers };
  }
}

// Export a default instance for convenience
export const apiClient = new ApiClient();
