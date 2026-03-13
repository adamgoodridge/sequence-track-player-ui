import type { ApiResponse } from "@types";

export async function fetchBookmarkId(feedId: number): Promise<ApiResponse<Setting<boolean>>> {
      return apiFetch<Setting<T>>({
        endPoint: `/api/settings/${settingName}`,
        httpMethod: "GET",
        body : { feedId },
        errorMessage: `Failed to fetch whether a bookmark exists for feed id '${feedId}'`
      });

  //todo remove this
};