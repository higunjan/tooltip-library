const TOOLTIP_ID = 'context-selection-tooltip-root';
const TOOLTIP_CLASS = 'context-selection-tooltip';

function getOrCreateRoot(): HTMLDivElement {
  let root = document.getElementById(TOOLTIP_ID) as HTMLDivElement | null;
  if (!root) {
    root = document.createElement('div');
    root.id = TOOLTIP_ID;
    root.setAttribute('aria-live', 'polite');
    document.body.appendChild(root);
  }
  return root;
}

function injectStyles(): void {
  const id = 'context-selection-tooltip-styles';
  if (document.getElementById(id)) return;
  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    .${TOOLTIP_CLASS} {
      position: fixed;
      z-index: 2147483647;
      max-width: 360px;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 14px;
      line-height: 1.45;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      pointer-events: none;
      animation: cst-fade-in 0.15s ease-out;
    }
    .${TOOLTIP_CLASS}--thinking {
      background: #1a1a2e;
      color: #eaeaea;
    }
    .${TOOLTIP_CLASS}--thinking::after {
      content: '';
      display: inline-block;
      width: 4px;
      height: 14px;
      margin-left: 4px;
      background: currentColor;
      animation: cst-blink 0.8s step-end infinite;
      vertical-align: middle;
    }
    .${TOOLTIP_CLASS}--success {
      background: #0f172a;
      color: #e2e8f0;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .${TOOLTIP_CLASS}--error {
      background: #2d1b1b;
      color: #fecaca;
      border: 1px solid rgba(248,113,113,0.3);
    }
    @keyframes cst-fade-in {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes cst-blink {
      50% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
}

export function showTooltip(
  state: 'thinking' | 'success' | 'error',
  content: string,
  rect: DOMRect
): void {
  injectStyles();
  const root = getOrCreateRoot();
  const tip = document.createElement('div');
  tip.className = `${TOOLTIP_CLASS} ${TOOLTIP_CLASS}--${state}`;
  tip.textContent = content;

  const padding = 8;
  let top = rect.top - padding;
  let left = rect.left + rect.width / 2;
  root.appendChild(tip);
  const tipRect = tip.getBoundingClientRect();
  tip.style.left = `${left - tipRect.width / 2}px`;
  tip.style.top = `${top - tipRect.height}px`;

  const viewportPadding = 12;
  const maxLeft = window.innerWidth - tipRect.width - viewportPadding;
  const minLeft = viewportPadding;
  let finalLeft = left - tipRect.width / 2;
  if (finalLeft < minLeft) finalLeft = minLeft;
  if (finalLeft > maxLeft) finalLeft = maxLeft;
  tip.style.left = `${finalLeft}px`;

  if (top - tipRect.height < viewportPadding) {
    tip.style.top = `${rect.bottom + padding}px`;
  }

  root.innerHTML = '';
  root.appendChild(tip);
}

export function updateTooltipContent(
  state: 'thinking' | 'success' | 'error',
  content: string
): void {
  const tip = document.querySelector(`.${TOOLTIP_CLASS}`);
  if (!tip) return;
  tip.className = `${TOOLTIP_CLASS} ${TOOLTIP_CLASS}--${state}`;
  tip.textContent = content;
}

export function hideTooltip(): void {
  const root = document.getElementById(TOOLTIP_ID);
  if (root) root.innerHTML = '';
}

export function isTooltipVisible(): boolean {
  const root = document.getElementById(TOOLTIP_ID);
  return !!(root && root.querySelector(`.${TOOLTIP_CLASS}`));
}
