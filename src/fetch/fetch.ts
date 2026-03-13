import { apiClient } from "../api";
import type { ApiResponse, HttpMethod, ValidateFunction } from "@types";

function validateResponse<T>(response: any, httpMethod: string, requiredFields?: (keyof T)[]): ApiResponse<T> {
  const { data } = response || {};

  if (httpMethod === 'put' && response && response.status === 204) {
    return {
      data: null,
      error: null
    };
  }

  if(response && response.status === 404) {
    return {
      data: null,
      error: `Not Found`
    }
  }
  if(!data) {
    return {
      data: null,
      error: `Data is empty. Body is empty or cannot connect to backend`
    }
  }
  if (typeof data !== "object" || data === null) {
    return {
      data: null,
      error: `Invalid data: expected object, got ${typeof data}. Value: ${JSON.stringify(data)}`
    };
  }

  if (requiredFields && requiredFields.length > 0) {
    const missingFields = requiredFields.filter(field => !(field in data));
    if (missingFields.length > 0) {
      return {
        data: null,
        error: `Missing required fields: ${missingFields.join(', ')}. Data: ${JSON.stringify(data)}`
      };
    }
  }

  return {
    data: data as T,
    error: null
  };
}

export async function apiFetch<T>({
   endPoint,
   validateFunction,
   httpMethod,
   errorMessage,
   body,
   params
}: {
   endPoint: string,
   validateFunction?: ValidateFunction<T>,
   httpMethod: HttpMethod,
   errorMessage: string,
   body?: any, // Optional body for POST/PUT requests
   params?: Record<string, string | number | boolean> // Optional URL parameters
}): Promise<ApiResponse<T>> {
  endPoint = endPoint.startsWith('/') ? endPoint : `/${endPoint}`;
  
  // Add params to endpoint if provided
  if (params == null) {
    params = {};
  }
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });
    endPoint = `${endPoint}?${searchParams.toString()}`;
  }

  try {
    let response;
    switch (httpMethod.toLowerCase()) {
      case "get":
        response = await apiClient.get<T>(endPoint);
        break;
      case "post":
        response = await apiClient.post<T>(endPoint, body);
        break;
      case "put":
        response = await apiClient.put<T>(endPoint, body);
        break;
      case "patch":
        response = await apiClient.patch<T>(endPoint, body);
        break;
      case "delete":
        response = await apiClient.delete<T>(endPoint, body);
        break;
      default:
        throw new Error(`Unsupported HTTP method: ${httpMethod}`);
    }

//`Failed to fetch setting '${settingName}': ${response.error}`
    // Validate the setting value using the provided function
    const validate = validateFunction ?? ((data: ApiResponse<T>) => validateResponse(data, httpMethod.toLowerCase()));
    const validationResult = validate(response);
    if (validationResult.error) {
      return validationResult;
    }

    return {
      data: validationResult.data || null,
      error: null
    };
  } catch (err) {
    return {
      data: null,
      error: `Unexpected error fetching setting '${errorMessage}': ${err instanceof Error ? err.message : 'Unknown error'}`
    };
  }
}