import { fetchAllSettingsFields, fetchBooleanSetting } from "@fetch/fetchSettings";
import type { LoadParams,  SettingsName } from "@types";
import handleJsonResult from "@utils/handleJsonResult";


/**
 * Function to load a specific setting
 * @param settingName - The setting name to fetch
 * @param setLoading - State setter for loading
 * @param setError - State setter for error  
 * @param setValue - State setter for the boolean value
 */
export const loadSettingForm = async ({
  setLoading = () => {},
  setError,
  setValue,
}: LoadParams<boolean> & { settingName: SettingsName }) => {
  setLoading(true);
  
  const result = await fetchAllSettingsFields();
  handleJsonResult(result, setError, setValue);

  setLoading(false);
};

