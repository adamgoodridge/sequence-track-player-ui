import { fetchShortcuts } from "@fetch/fetchShortcuts";
import type { LoadParams, Shortcut } from "@types";
import handleJsonResult from "@utils/handleJsonResult";

/**
 * Function to load a specific setting
 * @param settingName - The setting name to fetch
 * @param setLoading - State setter for loading
 * @param setError - State setter for error  
 * @param setValue - State setter for the boolean value
 */
export const loadShortcuts = async ({
  setLoading = () => {},
  setError,
  setValue,
}: LoadParams<Shortcut[]> ) => {
  setLoading(true);

  const result = await fetchShortcuts();
  console.log(result);
  handleJsonResult<Shortcut[], Shortcut[]>(result, setError, setValue);
};