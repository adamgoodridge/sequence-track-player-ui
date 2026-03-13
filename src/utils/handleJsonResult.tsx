import type { ApiResponse, ErrorDetails } from "@types";

/**
 * Generic function to load settings and update state
 * @param result - The result from fetchBooleanSetting
 * @param setLoading - State setter for loading
 * @param setError - State setter for error
 * @param setValue - State setter for the boolean value
 */
const handleJsonResult = <E,T>(
  result: ApiResponse<E | T>,
  //setLoading: (loading: boolean) => void,
  setError: (error: ErrorDetails | null) => void,
  setValue: (value: T | null) => void,
  suggestionSolution: string = 'The backend service may be down or unreachable. Please try again later.'
) => {
  if (result.error) {
    setError({ message: result.error });
  } else if (result !== undefined) {
    setValue(result.data as T);
  } else {
    setError({ message: 'Unknown error fetching data.',
      suggestionSolution: suggestionSolution });
  }
};
export const handleJsonMultiResult = <E,T>(
  result: ApiResponse<E | T>[],
  //setLoading: (loading: boolean) => void,
  setError: (error: ErrorDetails | null) => void,
  setValue: (value: T | null) => void,
  suggestionSolution: string = 'The backend service may be down or unreachable. Please try again later.'
) => {
  result.forEach(r => {
    if (r.error) {
      setError({ message: r.error });
      return;
    } else if (r == undefined) {

      setError({ message: 'Unknown error fetching data.',
        suggestionSolution: suggestionSolution });
      return;
      
    }
  });
};
export default handleJsonResult;