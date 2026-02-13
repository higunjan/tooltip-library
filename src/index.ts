import type { SelectionTooltipConfig } from './types';
import { getSelectionRect, getSelectedText } from './selection';
import { showTooltip, updateTooltipContent, hideTooltip } from './tooltip-dom';
import {
  fetchContext,
  getThinkingLabel,
  getErrorMessage,
} from './api';

let selectionHandler: (() => void) | null = null;
let clickHandler: (() => void) | null = null;

function handleSelection(config: SelectionTooltipConfig): void {
  const text = getSelectedText();
  if (!text) {
    hideTooltip();
    return;
  }
  const rect = getSelectionRect();
  if (!rect) {
    hideTooltip();
    return;
  }
  const thinkingLabel = getThinkingLabel(config);
  showTooltip('thinking', thinkingLabel, rect);

  fetchContext(text, config)
    .then((result) => {
      updateTooltipContent('success', result);
      config.onResult?.(text, result);
    })
    .catch((error) => {
      const msg = getErrorMessage(config, error);
      updateTooltipContent('error', msg);
      config.onError?.(text, error);
    });
}

function setupListeners(config: SelectionTooltipConfig): void {
  selectionHandler = () => handleSelection(config);
  clickHandler = () => {
    const text = getSelectedText();
    if (!text) hideTooltip();
  };
  document.addEventListener('mouseup', selectionHandler);
  document.addEventListener('click', clickHandler);
}

function removeListeners(): void {
  if (selectionHandler) {
    document.removeEventListener('mouseup', selectionHandler);
    selectionHandler = null;
  }
  if (clickHandler) {
    document.removeEventListener('click', clickHandler);
    clickHandler = null;
  }
  hideTooltip();
}

/**
 * Initialize the selection tooltip. When the user selects text on the page,
 * the tooltip appears with "Thinking…", then the given API is called with
 * the selected text; the response is shown in the tooltip.
 *
 * @param config - API URL, optional request/response options
 * @returns Cleanup function to stop listening and hide tooltip
 */
export function initSelectionTooltip(
  config: SelectionTooltipConfig
): () => void {
  if (typeof document === 'undefined') {
    return () => {};
  }
  setupListeners(config);
  return removeListeners;
}

export type { SelectionTooltipConfig, TooltipState, TooltipData } from './types';
export { getSelectionRect, getSelectedText } from './selection';
export { showTooltip, hideTooltip, updateTooltipContent } from './tooltip-dom';
