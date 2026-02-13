import { useEffect, useRef } from 'react';
import type { SelectionTooltipConfig } from './types';
import { initSelectionTooltip } from './index';

/**
 * React hook to enable selection tooltip on the page. Call once in your app
 * (e.g. in App.tsx or layout). When user selects text, a tooltip shows
 * "Thinking…" and then the API response.
 *
 * @param config - Same as initSelectionTooltip (apiKey, optional apiUrl, getRequestOptions, etc.)
 */
export function useSelectionTooltip(config: SelectionTooltipConfig | null): void {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!config) {
      cleanupRef.current?.();
      cleanupRef.current = null;
      return;
    }
    cleanupRef.current = initSelectionTooltip(config);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [config]);
}

/**
 * Provider component: wrap your app (or a part of it) to enable selection
 * tooltip there. Renders nothing; only side effect is initializing the tooltip.
 */
export function SelectionTooltipProvider(props: {
  config: SelectionTooltipConfig;
  children?: React.ReactNode;
}): React.ReactElement {
  useSelectionTooltip(props.config);
  return <>{props.children}</>;
}

export type { SelectionTooltipConfig, TooltipState, TooltipData } from './types';
export { initSelectionTooltip } from './index';
