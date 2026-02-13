export type TooltipState = 'idle' | 'thinking' | 'success' | 'error';

export interface SelectionTooltipConfig {
  /** API URL to call with selected text (or a function that returns URL) */
  apiUrl: string | ((selectedText: string) => string);
  /** Optional: customize fetch options (headers, method, body) */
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
