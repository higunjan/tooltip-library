# context-selection-tooltip

A small library that shows a **tooltip** when the user **selects text** on the page: it first shows a "Thinking…" state, **calls your API** with the selected text, then **binds the API response** to the tooltip.

Works in **React** and **Angular**, or in any app via the core API.

**Repository:** [github.com/higunjan/tooltip-library](https://github.com/higunjan/tooltip-library)

## Install

```bash
npm install context-selection-tooltip
```

## Quick start

### React

Load the tooltip once in your app (e.g. in `App.tsx` or your root layout):

**Option 1: Hook**

```tsx
import { useMemo } from 'react';
import { useSelectionTooltip } from 'context-selection-tooltip/react';

function App() {
  const tooltipConfig = useMemo(() => ({
    apiUrl: 'https://your-api.com/context',
    thinkingLabel: 'Thinking…',
  }), []);
  useSelectionTooltip(tooltipConfig);
  return <div>{/* your app */}</div>;
}
```

**Option 2: Provider**

```tsx
import { SelectionTooltipProvider } from 'context-selection-tooltip/react';

function App() {
  return (
    <SelectionTooltipProvider
      config={{
        apiUrl: 'https://your-api.com/context',
        thinkingLabel: 'Thinking…',
      }}
    >
      {/* your app */}
    </SelectionTooltipProvider>
  );
}
```

### Angular

1. Provide the service (e.g. in `app.config.ts` or a component):

```ts
import { ApplicationConfig } from '@angular/core';
import { SelectionTooltipService } from 'context-selection-tooltip/angular';

export const appConfig: ApplicationConfig = {
  providers: [SelectionTooltipService],
};
```

2. Initialize it in your root component:

```ts
import { Component, OnInit, inject } from '@angular/core';
import { SelectionTooltipService } from 'context-selection-tooltip/angular';

@Component({ ... })
export class AppComponent implements OnInit {
  private tooltip = inject(SelectionTooltipService);

  ngOnInit() {
    this.tooltip.init({
      apiUrl: 'https://your-api.com/context',
      thinkingLabel: 'Thinking…',
    });
  }
}
```

### Vanilla / any framework

```ts
import { initSelectionTooltip } from 'context-selection-tooltip';

const cleanup = initSelectionTooltip({
  apiUrl: 'https://your-api.com/context',
  thinkingLabel: 'Thinking…',
});

// When you want to tear down:
cleanup();
```

## Config options

| Option | Type | Description |
|--------|------|-------------|
| `apiUrl` | `string \| (selectedText: string) => string` | API endpoint (or function returning URL). |
| `getRequestOptions` | `(selectedText: string) => RequestInit` | Optional. Custom `fetch` options (method, headers, body). Default: `POST` with `{ text, context }` as JSON body. |
| `parseResponse` | `(response: unknown) => string \| Promise<string>` | Optional. Map API response to tooltip text. Default: reads `text`, `result`, `content`, `message`, or `data` from JSON, or stringifies. |
| `thinkingLabel` | `string` | Optional. Label shown while waiting. Default: `"Thinking…"`. |
| `getErrorMessage` | `(error: unknown) => string` | Optional. Map errors to tooltip message. |
| `onResult` | `(selectedText: string, result: string) => void` | Optional. Called when the API returns successfully. |
| `onError` | `(selectedText: string, error: unknown) => void` | Optional. Called when the request fails. |

## Example: custom request and response

```ts
useSelectionTooltip({
  apiUrl: (text) => `https://api.example.com/analyze?q=${encodeURIComponent(text)}`,
  getRequestOptions: (text) => ({
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  }),
  parseResponse: (res) => (res as { summary: string }).summary,
  thinkingLabel: 'Analyzing…',
});
```

## Build

```bash
npm install
npm run build
```

Output is in `dist/` (ESM + CJS, with types).

---

## Publishing to npm

To publish this package to npm:

1. **Two-factor authentication (2FA) is required.**  
   If you see `403 Forbidden - Two-factor authentication or granular access token...`:
   - Go to [npmjs.com](https://www.npmjs.com) → Account → **Enable 2FA** (recommended: “Authorization and writes”).
   - Then run `npm publish` again; you’ll be prompted for your one-time code.

2. **Or use an automation token (no 2FA prompt):**
   - npm → **Access Tokens** → **Generate New Token** → **Granular Access Token**.
   - Choose **Packages** → **Read and write** (or restrict to this package).
   - If your account has 2FA, use a token that has **“Bypass 2FA for publish”** (or enable 2FA and use the code when publishing).
   - Run: `npm publish` (token is read from `~/.npmrc` after `npm login` with the token as password).

3. **Publish:**
   ```bash
   npm run build
   npm publish
   ```
   For a scoped package (e.g. `@username/context-selection-tooltip`), use:  
   `npm publish --access public`
