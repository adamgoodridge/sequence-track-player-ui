import { fetchSetting } from "@fetch/fetchSettings";
import { SettingsNames, type ApiResponse, type LoadParams, type Setting } from "@types";
import handleJsonMultiResults from "./handleJsonMultsResults";
import { fetchBookmarkId } from "@fetch/fetchBookmark";

export async function loadFeedSettingsButtons({
  feedId, 
  bookmarkId,
  setValue,
  setLoading = () => {},
  setError,
}: LoadParams<Setting[]> & { bookmarkId: number }): Promise<void> {
  const regularlyChangeValue = await fetchSetting<boolean>(SettingsNames.RegularlyChangeToRandom);
  const shuffleValue = await fetchSetting<boolean>(SettingsNames.Shuffle);
  const bookmarkValue = await fetchBookmarkId(bookmarkId);
  const results: ApiResponse<Setting>[] = [regularlyChangeValue, shuffleValue, bookmarkValue];
  handleJsonMultiResults(results, setError, setValue);

  setLoading(false);
  
}