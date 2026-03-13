import { fetchFeed, fetchFeedId, fetchFeedStatus, fetchSessionId, } from "@fetch/feed";
import { FeedAction, type Feed, type feedIdResponse, type FeedStatus, type LoadParams, type sessionIdResponse } from "@types";
import handleJsonResult from "@utils/handleJsonResult";



export const loadFeedStatus = async ({
  feedId,
  sessionId,
  setLoading = () => {},
  setError,
  setValue,
}: LoadParams<FeedStatus> & { feedId: number; sessionId: string }) => {
  setLoading(true);

  const result = await fetchFeedStatus(feedId, sessionId);
  handleJsonResult(result, setError, setValue);

  setLoading(false);
};

export const loadFeed = async ({
  feedId,
  sessionId,
  action = FeedAction.CURRENT,
  setLoading = () => {},
  setError,
  setValue,
}: LoadParams<Feed> & { feedId: number; action?: FeedAction, sessionId: string }) => {
  setLoading(true);

  const result = await fetchFeed({feedId, action, sessionId});
  handleJsonResult(result, setError, setValue);

  setLoading(false);
};



/**
 * Generate session ID with React state management
 * @param params - LoadParams with feedId
 */
export async function generateSessionId({
  setValue,
  feedId,
  setLoading = () => {},
  setError,
}: LoadParams<sessionIdResponse> & { feedId: number }): Promise<void> {
  setLoading(true);
  
  const result = await fetchSessionId(feedId);
  handleJsonResult(result, setError, setValue);

  setLoading(false);
}

/**
 * Generate session ID with React state management
 * @param params - LoadParams with feedId
 */
export async function requestFeedIdByName({
  setValue,
  feedName,
  setLoading = () => {},
  setError,
}: LoadParams<feedIdResponse> & { feedName: string }): Promise<void> {
  setLoading(true);
  
  const result = await fetchFeedId(feedName);
  handleJsonResult(result, setError, setValue);

  setLoading(false);
}