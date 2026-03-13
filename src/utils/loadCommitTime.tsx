import { fetchCommitTime } from "@fetch/fetchCommitTime";
import type { CommitTime, LoadParams } from "@types";
import handleJsonResult from "@utils/handleJsonResult";

/**
 * Function to load a specific setting
 * @param settingName - The setting name to fetch
 * @param setLoading - State setter for loading
 * @param setError - State setter for error  
 * @param setValue - State setter for the boolean value
 */
export const loadCommitTime = async ({
  setLoading = () => {},
  setError,
  setValue,
}: LoadParams<CommitTime> ) => {
  setLoading(true);

  const result = await fetchCommitTime();
  console.log(result);
  handleJsonResult<CommitTime, CommitTime>(result, setError, setValue);
};