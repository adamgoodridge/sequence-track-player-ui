import type { ApiResponse, Feed, FeedAction, FeedIdByNameResponse, FeedStatus, sessionIdResponse } from "@types";
import { apiFetch } from "@fetch/fetch";


/**
 * Fetch the feed status from the API
 * @returns Promise with the feed status or error
 */
export async function fetchFeedStatus(feedId: number, sessionId: string): Promise<ApiResponse<FeedStatus>> {
  return apiFetch<FeedStatus>({
    endPoint: `/feed/json/status/${feedId}`,
    httpMethod: "GET",
    params: {
      sessionId: sessionId
    },
    errorMessage: `Failed to fetch feed status`
  });
};
/**
 * Request to start feed playback
 * @returns Promise with the feed id
 */
export async function fetchFeedId(feedName: string): Promise<ApiResponse<FeedIdByNameResponse>> {
  return apiFetch<{feedId: number}>({
    endPoint: `/feed/json/request/${encodeURIComponent(feedName)}`,
    httpMethod: "GET",
    errorMessage: `Failed to request feed ID for feed ${feedName}`
  });
}
/**
 * Fetch the feed status from the API
 * @returns Promise with the feed status or error
 */
export async function fetchFeed({feedId, action, sessionId}: {feedId: number, action: FeedAction, sessionId: string }): Promise<ApiResponse<Feed>> {
  return apiFetch<Feed>({
    endPoint: `/feed/json/get/${action}/${feedId}`,
    httpMethod: "GET",
    params: {
      isSufflerPage: false,
      sessionId: sessionId
    },
    errorMessage: `Failed to fetch feed status`
  });
};
export async function deleteFeed({feedId, action, sessionId}: {feedId: number, action: FeedAction, sessionId: string }): Promise<ApiResponse<Feed>> {
  return apiFetch<Feed>({
    endPoint: `/feed/json/get/${action}/${feedId}`,
    httpMethod: "GET",
    params: {
      isSufflerPage: false,
      sessionId: sessionId
    },
    errorMessage: `Failed to fetch feed status`
  });
};
//PATCH/feed/json/update/length/{feedTrackListIndex}/{length}

//PATCH/feed/json/update/length/{feedTrackListIndex}/{length}


export async function patchFeedLength(feed: Feed): Promise<ApiResponse<Feed>> {
  return apiFetch<Feed>({
    endPoint: `/feed/json/update/length/${feed.feedId}/${feed.currentPosition}`,
    httpMethod: "PATCH",
    params: {
      sessionId: feed.sessionId,
    },
    errorMessage: `Failed to update feed length`
  });
}

/**
 * Generate session ID for a feed (API call only)
 * @param feedId - The feed ID to generate session for
 * @returns Promise with the session ID response or error
 */
export async function fetchSessionId(feedId: number): Promise<ApiResponse<sessionIdResponse>> {
  return apiFetch<sessionIdResponse>({
    endPoint: `/feed/json/ownership/${feedId}`,
    httpMethod: "PUT",
    errorMessage: `Failed to generate session ID for feed ${feedId}`
  });
}
