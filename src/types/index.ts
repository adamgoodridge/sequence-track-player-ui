

export type ValidateFunction<T> = (data: ApiResponse<T>) => ApiResponse<T>;

export interface ApiResponse<T> {
  status?: number;
  data?: T | null | undefined;
  error: string | null | undefined;
}
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

export type Environment = 'dev' | 'prod' | 'local';
export interface ApiRequestOptions<T = any> {
  endpoint: string;
  method: HttpMethod;
  body?: T;
  headers?: Record<string, string>;
}
export interface Setting<T = string | number | boolean> {
  name: string;
  value: T;
  description?: string;
}
export interface ErrorDetails {
    message: string;
    suggestionSolution?: string;
}
export interface compileTimeInfo {
  value: string;
}
export interface sessionIdResponse {
  sessionId: string;
}
export interface feedIdResponse {
  feedId: number;
}
export interface ErrorAlertProps {
  title?: string;
  errorDetails: ErrorDetails;
  onRetry?: () => void;
  retryText?: string;
  variant?: 'danger' | 'warning' | 'info';
  showRetry?: boolean;
  suggestionSolution?: string;
}


export const SettingsNames = {
    LogoView: 'logo_view',
    RegularlyChangeToRandom: 'regularly_change_to_random',
    Shuffle: 'is_scanning',
} as const;

export type SettingsName = typeof SettingsNames[keyof typeof SettingsNames];

export interface FeedStatus {
  sessionId: string;
  isLoaded: boolean;
}

export interface CommitTime {
  commitTime: string;
}
export interface LinkItem {
  name: string;
  logoPath?: string;
  link: string;
  isSelected?: boolean;
}

export interface Shortcut {
  id: string;
  feedName: string;
  title: string;
  logoPath: string;
  count: number;
  sessionId: string;
}

// Type alias for shortcut/feed items used in grid components
export type TShortcut = Shortcut;

// Legacy interface for backward compatibility
export interface Feed {
  feedId: number;
  name: string;
  trackName: string;
  logoPath?: string;
  count: number;
  trackUrl: string;
  sessionId: string;
  trackCurrentCount: number;
  bookmarkId: number;
  currentPosition: number;
}

export interface FeedIdByNameResponse {
  feedId: number;
}
// Add other types as needed
export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}
export interface ButtonControllerByApi {
  onClick: () => Promise<void>;
  getTitle: () => string;
  getVariant: () => ButtonVariant;
  load(): Promise<void>;
}
export interface LoadParams<V> {
  feedId?: number,
  setLoading?: (loading: boolean) => void,
  setError: (error: ErrorDetails | null) => void,
  setValue: (value: V | null) => void
}
export const FeedAction = {
  CURRENT: 'current',
  NEXT: 'next',
  PREVIOUS: 'previous'
} as const;

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 
  'outline-primary' | 'outline-secondary' | 'outline-danger' | 'outline-success' | 'outline-warning' | 'outline-info' | 'outline-light' | 'outline-dark';



export type FeedAction = typeof FeedAction[keyof typeof FeedAction];
export * from './settings';