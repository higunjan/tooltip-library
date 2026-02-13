export type TooltipState = 'idle' | 'thinking' | 'success' | 'error';

export interface SelectionTooltipConfig {
  /** API key for authentication. Get your key from the developer portal (see README). */
  apiKey: string;
  /** Optional: API endpoint. Defaults to http://localhost:3000/api/context. Override for production. */
  apiUrl?: string | ((selectedText: string) => string);
  /** Optional: customize fetch options (headers, method, body). If not set, sends POST with { apiKey, context }. */
  getRequestOptions?: (selectedText: string) => RequestInit;
  /** Optional: transform API response to display text */
  parseResponse?: (response: unknown) => string | Promise<string>;
  /** Optional: custom "thinking" label */
  thinkingLabel?: string;
  /** Optional: custom error message when request fails */
  getErrorMessage?: (error: unknown) => string;
  /** Optional: called when tooltip is shown with result */
  onResult?: (selectedText: string, result: string) => void;
  /** Optional: called on API error */
  onError?: (selectedText: string, error: unknown) => void;
}

export interface TooltipData {
  state: TooltipState;
  selectedText: string;
  content: string;
  position: { top: number; left: number };
}
