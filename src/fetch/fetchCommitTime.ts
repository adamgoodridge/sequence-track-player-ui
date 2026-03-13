// Services for API calls and business logic
import type {ApiResponse, CommitTime } from '@types';
import { apiFetch } from '@fetch/fetch';


/**
 * Fetch a setting by name and validate it as a boolean
 * @param settingName - The name of the setting to fetch
 * @returns Promise with the setting value or error
 */
export async function fetchCommitTime(): Promise<ApiResponse<CommitTime>> {
  return apiFetch<CommitTime>({
    endPoint: `/api/v1/commit-time`,
    httpMethod: "GET",
    errorMessage: `Failed to fetch commit time`
  });
};