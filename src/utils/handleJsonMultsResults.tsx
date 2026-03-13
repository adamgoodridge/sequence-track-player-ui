import type { ApiResponse, ErrorDetails } from "@types";

const handleJsonMultiResults = <E,T>(
  results: ApiResponse<E | T>[],
  //setLoading: (loading: boolean) => void,
  setError: (error: ErrorDetails | null) => void,
  setValue: (value: T[] | null) => void,
  suggestionSolution: string = 'The backend service may be down or unreachable. Please try again later.'
) => {
    const settings: T[] = [];
    results.forEach((result) => {
  if (result.error) {
    setError({ message: result.error });
  } else if (result !== undefined) {
    settings.push(result.data as T);
  } else {
    setError({ message: 'Unknown error fetching data.',
      suggestionSolution: suggestionSolution });
  }
});
  setValue(settings.length > 0 ? settings : null);
};
export default handleJsonMultiResults;