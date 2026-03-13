// Services for API calls and business logic
import type {ApiResponse, Setting, SettingFormField, SettingsName, SettingsUpdatePayload } from '@types';
import { apiFetch } from '@fetch/fetch';
import { apiClient } from '../api';

/**
 * Fetch a setting by name and validate it as a boolean
 * @param settingName - The name of the setting to fetch
 * @returns Promise with the setting value or error
 */
export async function fetchBooleanSetting(settingName: SettingsName): Promise<ApiResponse<Setting<boolean>>> {
  return fetchSetting<boolean>(settingName);

  //todo remove this
};

export async function fetchSetting<T>(settingName: SettingsName): Promise<ApiResponse<Setting<T>>> {
  return apiFetch<Setting<T>>({
    endPoint: `/api/settings/${settingName}`,
    httpMethod: "GET",
    errorMessage: `Failed to fetch setting '${settingName}'`
  });
};
export async function updateSetting<T>(settingName: SettingsName, value: T): Promise<ApiResponse<Setting<T>>> {
  return apiFetch<Setting<T>>({
    endPoint: `/api/settings/${settingName}`,
    httpMethod: "PUT",
    body: { value },
    errorMessage: `Failed to update setting '${settingName}'`
  });
}
export async function fetchAllSettingsFields(): Promise<ApiResponse<SettingFormField[]>> {
  const response = await apiClient.get<SettingFormField[]>('/api/settings/form');

  if (response.error) {
    return {
      data: [],
      error: `Failed to fetch settings fields: ${response.error}`,
      status: response.status,
    };
  }

  return {
    data: response.data ?? [],
    error: null,
    status: response.status,
    }
  }
export async function updateSettings(payload: SettingsUpdatePayload): Promise<ApiResponse<unknown>> {
  const response = await apiClient.put<unknown, SettingsUpdatePayload>('/api/settings', payload);

  if (response.error) {
    return {
      data: null,
      error: `Failed to update settings: ${response.error}`,
      status: response.status,
    };
  }

  return {
    data: response.data ?? null,
    error: null,
    status: response.status,
  };
}