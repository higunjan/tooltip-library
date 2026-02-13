import type { SelectionTooltipConfig } from './types';

const defaultParseResponse = (response: unknown): string => {
  if (typeof response === 'string') return response;
  if (response && typeof response === 'object') {
    const o = response as Record<string, unknown>;
    if (typeof o.text === 'string') return o.text;
    if (typeof o.result === 'string') return o.result;
    if (typeof o.content === 'string') return o.content;
    if (typeof o.message === 'string') return o.message;
    if (typeof o.data === 'string') return o.data;
  }
  return String(response ?? '');
};

const defaultGetErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return String(error ?? 'Request failed');
};

const DEFAULT_API_URL = 'http://localhost:3000/api/context';

export async function fetchContext(
  selectedText: string,
  config: SelectionTooltipConfig
): Promise<string> {
  const baseUrl = config.apiUrl ?? DEFAULT_API_URL;
  const url =
    typeof baseUrl === 'function'
      ? baseUrl(selectedText)
      : baseUrl;
  const options = config.getRequestOptions?.(selectedText) ?? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: config.apiKey, context: selectedText }),
  };
  const response = await fetch(url, options);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `HTTP ${response.status}`);
  }
  const data = await response.json().catch(() => response.text());
  const parse = config.parseResponse ?? defaultParseResponse;
  const result = await Promise.resolve(parse(data));
  return result;
}

export function getThinkingLabel(config: SelectionTooltipConfig): string {
  return config.thinkingLabel ?? 'Thinking…';
}

export function getErrorMessage(
  config: SelectionTooltipConfig,
  error: unknown
): string {
  return config.getErrorMessage?.(error) ?? defaultGetErrorMessage(error);
}
