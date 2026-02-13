# context-selection-tooltip

A small library that shows a **tooltip** when the user **selects text** on the page: it first shows a "Thinking…" state, **calls your API** with the selected text, then **binds the API response** to the tooltip.

Works in **React** and **Angular**, or in any app via the core API.

**Repository:** [github.com/higunjan/tooltip-library](https://github.com/higunjan/tooltip-library)

## Install

```bash
npm install context-selection-tooltip
```

## API & API key

The library calls a **single API endpoint** that accepts **`apiKey`** and **`context`** (the selected text).

- **Endpoint (same for everyone):**  
  - Local: `http://localhost:3000/api/context`  
  - Production: once the API is deployed, the base URL will be provided (e.g. `https://api.example.com/api/context`).

- **Getting your API key:**  
  Get your **API key** from the **developer portal**. When the API is deployed, use the portal URL (e.g. `https://your-portal-domain.com` — the exact domain will be provided with the API) to sign up and copy your key. Use that key in the config as `apiKey`.

- **Request:** By default the library sends `POST` with JSON body: `{ apiKey, context }` where `context` is the selected text.

## Quick start

### React

Load the tooltip once in your app (e.g. in `App.tsx` or your root layout). Use your **API key** from the portal and the appropriate **API URL** (local or production).

**Option 1: Hook**

```tsx
import { useMemo } from 'react';
import { useSelectionTooltip } from 'context-selection-tooltip/react';

function App() {
  const tooltipConfig = useMemo(() => ({
    apiUrl: 'http://localhost:3000/api/context', // or production URL when deployed
    apiKey: 'YOUR_API_KEY', // get from developer portal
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
        apiUrl: 'http://localhost:3000/api/context',
        apiKey: 'YOUR_API_KEY',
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
      apiUrl: 'http://localhost:3000/api/context',
      apiKey: 'YOUR_API_KEY',
      thinkingLabel: 'Thinking…',
    });
  }
}
```

### Vanilla / any framework

```ts
import { initSelectionTooltip } from 'context-selection-tooltip';

const cleanup = initSelectionTooltip({
  apiUrl: 'http://localhost:3000/api/context',
  apiKey: 'YOUR_API_KEY',
  thinkingLabel: 'Thinking…',
});

// When you want to tear down:
cleanup();
```

## Config options

| Option | Type | Description |
|--------|------|-------------|
| `apiUrl` | `string \| (selectedText: string) => string` | API endpoint (same for all users). Use local URL or production domain when deployed. |
| `apiKey` | `string` | Your API key from the developer portal. Sent in the request body with `context`. |
| `getRequestOptions` | `(selectedText: string) => RequestInit` | Optional. Custom `fetch` options. Default: `POST` with body `{ apiKey, context }`. |
| `parseResponse` | `(response: unknown) => string \| Promise<string>` | Optional. Map API response to tooltip text. Default: reads `text`, `result`, `content`, `message`, or `data` from JSON, or stringifies. |
| `thinkingLabel` | `string` | Optional. Label shown while waiting. Default: `"Thinking…"`. |
| `getErrorMessage` | `(error: unknown) => string` | Optional. Map errors to tooltip message. |
| `onResult` | `(selectedText: string, result: string) => void` | Optional. Called when the API returns successfully. |
| `onError` | `(selectedText: string, error: unknown) => void` | Optional. Called when the request fails. |

## Example: custom request and response

```ts
useSelectionTooltip({
  apiUrl: 'http://localhost:3000/api/context',
  apiKey: 'YOUR_API_KEY',
  getRequestOptions: (text) => ({
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ apiKey: 'YOUR_API_KEY', context: text }),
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

3. **Version before publishing (semver):**
   - **Patch** (bug fixes): `npm version patch` → e.g. `1.0.0` → `1.0.1`
   - **Minor** (new features, backward compatible): `npm version minor` → e.g. `1.0.0` → `1.1.0`
   - **Major** (breaking changes): `npm version major` → e.g. `1.0.0` → `2.0.0`
   Then publish:
   ```bash
   npm run build
   npm publish
   ```
   For a scoped package (e.g. `@username/context-selection-tooltip`), use:  
   `npm publish --access public`
