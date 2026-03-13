import type { ApiResponse, Shortcut } from "@types";
import { apiFetch } from "@fetch/fetch";


/**
 * Fetch a setting by name and validate it as a boolean
 * @param settingName - The name of the setting to fetch
 * @returns Promise with the setting value or error
 */
export async function fetchShortcuts(): Promise<ApiResponse<Shortcut[]>> {
  return apiFetch<Shortcut[]>({
    endPoint: `/feed/json/shortcuts`,
    httpMethod: "GET",
    errorMessage: `Failed to fetch shortcuts`
  });
};