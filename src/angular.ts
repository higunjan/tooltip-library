import type { SelectionTooltipConfig } from './types';
import { initSelectionTooltip } from './index';

let cleanupFn: (() => void) | null = null;

/**
 * Angular service to load and run the selection tooltip. Call `init(config)` once
 * (e.g. in AppComponent constructor or ngOnInit, or in a provider that runs at app init).
 * When user selects text, a tooltip shows "Thinking…" and then the API response.
 */
export class SelectionTooltipService {
  /**
   * Initialize the selection tooltip with the given config.
   * If already initialized, the previous listener is cleaned up first.
   */
  init(config: SelectionTooltipConfig): () => void {
    this.destroy();
    cleanupFn = initSelectionTooltip(config);
    return cleanupFn;
  }

  /**
   * Stop listening for selection and hide the tooltip.
   */
  destroy(): void {
    if (cleanupFn) {
      cleanupFn();
      cleanupFn = null;
    }
  }
}

export type { SelectionTooltipConfig, TooltipState, TooltipData } from './types';
export { initSelectionTooltip } from './index';
