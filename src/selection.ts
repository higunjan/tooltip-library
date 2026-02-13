export function getSelectionRange(): Range | null {
  if (typeof window === 'undefined') return null;
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return null;
  const range = sel.getRangeAt(0);
  if (range.collapsed) return null;
  return range;
}

export function getSelectionRect(): DOMRect | null {
  const range = getSelectionRange();
  if (!range) return null;
  const rect = range.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return null;
  return rect;
}

export function getSelectedText(): string {
  if (typeof window === 'undefined') return '';
  const sel = window.getSelection();
  return sel ? sel.toString().trim() : '';
}
