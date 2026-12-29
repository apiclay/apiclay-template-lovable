# ApiClay Lovable Starter Template (Vite, React, and `@apiclay/web`)

Build Lovable apps connected to 1,500+ ApiClay APIs with zero backend server and zero secret keys in frontend code, using `@apiclay/web` and a ready-to-paste Lovable MCP prompt.

## Overview

Lovable generates full React and Vite frontends quickly, but pasting a secret vendor API key into browser code exposes your credentials to anyone inspecting network requests. With ApiClay MCP and `@apiclay/web`, Lovable discovers real marketplace APIs, creates a scoped Client App with a public `app_...` ID, and calls ApiClay directly from the browser.

- **One platform for 1,500+ APIs:** Connect ApiClay's hosted MCP server (`https://api.apiclay.com/v1/mcp`) once inside Lovable to discover, test, and wire real APIs.
- **No backend glue needed:** `@apiclay/web` manages anonymous 7-day device passes, cross-tab per-second pacing, and clean `ApiClayError` handling.
- **Automatic refunds on failed calls:** Failed upstream API calls refund automatically to your ApiClay account.
- **Ready-to-paste prompt included:** Copy [`LOVABLE_PROMPT.md`](LOVABLE_PROMPT.md) to guide Lovable through real API discovery and Client App setup without invented endpoints.

## Key Features

- **[`LOVABLE_PROMPT.md`](LOVABLE_PROMPT.md)**: Copy-paste prompt covering all 8 ApiClay MCP tools (`apiclay_search_apis`, `apiclay_describe_api`, `apiclay_call_api`, `apiclay_client_app_create`, `apiclay_client_app_call`, `apiclay_client_app_add`, `apiclay_client_apps_list`, and `apiclay_client_app_update`) so Lovable verifies real endpoints and wires `@apiclay/web` without guessed paths or leaked keys.
- **[`src/App.jsx`](src/App.jsx)**: Clean Vite + React reference app wired to `ApiClay`, `ApiClayError`, and `validateAppId` from `@apiclay/web` with `storage: "session"`.
- **[`.env.example`](.env.example)**: Uses only public `VITE_APICLAY_APP_ID` and `VITE_APICLAY_ROUTE` variables.

## Common Use Cases

- **Prompt-to-app consumer tools in Lovable:** Build recipe finders, travel planners, product search sites, or local lookup tools backed by live ApiClay APIs.
- **Internal dashboards without standing up an API server:** Give teammates a clean Vite + React interface connected to your own private database or spreadsheet APIs published on ApiClay.
- **Wrapped mobile apps with Lovable + Capacitor:** Start on the web with `@apiclay/web`, then switch to `@apiclay/capacitor` with iOS and Android App IDs for native phone attestation.

## Quick Start and Installation

### Option 1: Build directly in Lovable with ApiClay MCP

1. Create a buyer API key at [apiclay.com/dashboard/keys](https://apiclay.com/dashboard/keys) (used only by Lovable's MCP connector, never placed in your generated app).
2. In Lovable, open **Connectors -> Add custom -> MCP server**.
3. Set the URL to `https://api.apiclay.com/v1/mcp`, select Bearer token / API key authentication, enter your key, and save.
4. Copy the prompt from [`LOVABLE_PROMPT.md`](LOVABLE_PROMPT.md), replace `<YOUR APP IDEA>`, and send it in Lovable.
5. Before publishing to your live domain, ask Lovable to add your exact `https://<my-app>.lovable.app` origin via `apiclay_client_app_add` (or add it at [apiclay.com/dashboard/client-apps](https://apiclay.com/dashboard/client-apps)).

### Option 2: Run this Vite + React starter locally

```bash
cp .env.example .env
npm install
npm run dev
```

Set `VITE_APICLAY_APP_ID` in `.env` to your public `app_...` Client App ID from [apiclay.com/dashboard/client-apps](https://apiclay.com/dashboard/client-apps).

## Configuration and Examples

### Environment variables (`.env.example`)

```dotenv
VITE_APICLAY_APP_ID=app_YOUR_WEB_APP_ID
VITE_APICLAY_ROUTE=vendor/search
```

### Calling ApiClay from React (`src/App.jsx`)

```jsx
import { ApiClay, ApiClayError, validateAppId } from "@apiclay/web";

ApiClay.start({
  appId: validateAppId(import.meta.env.VITE_APICLAY_APP_ID || ""),
  appVersion: "1.0.0",
  storage: "session",
});

const data = await ApiClay.call("vendor/search", { q: "paneer" });
```

## Security and Privacy

- **Zero secret API keys in `VITE_*` variables:** Everything prefixed with `VITE_` is bundled into public browser JavaScript. Only your public `app_...` App ID belongs in `VITE_APICLAY_APP_ID`.
- **Exact `https://` Lovable origin lock:** Add your exact `https://<your-app>.lovable.app` or custom domain in ApiClay Client Apps. Wildcards like `*.lovable.app` are never accepted.
- **Session storage default:** The starter stores the 7-day device pass in `sessionStorage` (`storage: "session"`) and cleans up cross-tab channels via `ApiClay.stop()`.

## FAQ

**Does Lovable embed my ApiClay API key in the generated app when I connect MCP?**
No. Your buyer API key stays in Lovable's MCP connector so the AI can search APIs and create a Client App. The generated app ships only the public `app_...` App ID.

**What if I wrap my Lovable project into an iOS or Android app with Capacitor?**
Capacitor webviews run on `localhost`, so they cannot use a Web App ID. Create separate iOS and Android App IDs and use `@apiclay/capacitor`, as documented at [apiclay.com/docs/apiclay-client-apps.md](https://apiclay.com/docs/apiclay-client-apps.md).

**Why does my published Lovable site show `ORIGIN_NOT_ALLOWED`?**
Your published `https://` address needs to be added to the Client App's allowed websites list. Ask Lovable to call `apiclay_client_app_add` with your exact URL, or add it at [apiclay.com/dashboard/client-apps](https://apiclay.com/dashboard/client-apps).

**How does the app behave if my ApiClay credits run out?**
`@apiclay/web` throws an `ApiClayError` with `code: "INSUFFICIENT_BALANCE"`. The starter catches it and displays a friendly "Service temporarily unavailable" message to end users.

## Local Development and Testing

```bash
npm install
npm run build
```

## Resources and License

- Author: ApiClay Team
- Support Email: [hello@apiclay.com](mailto:hello@apiclay.com)
- Website: [https://apiclay.com](https://apiclay.com)
- API Marketplace: [https://apiclay.com/discover](https://apiclay.com/discover)
- Client Apps Dashboard: [https://apiclay.com/dashboard/client-apps](https://apiclay.com/dashboard/client-apps)
- Client Apps Guide: [https://apiclay.com/docs/apiclay-client-apps.md](https://apiclay.com/docs/apiclay-client-apps.md)
- Buyer API Keys: [https://apiclay.com/dashboard/keys](https://apiclay.com/dashboard/keys)
- LLM Docs Index: [https://apiclay.com/llms.txt](https://apiclay.com/llms.txt)
- Privacy Notice: [PRIVACY.md](PRIVACY.md) and [https://apiclay.com/privacy](https://apiclay.com/privacy)
- Terms of Service: [https://apiclay.com/terms](https://apiclay.com/terms)
- Contact: [https://apiclay.com/contact](https://apiclay.com/contact)
- License: [MIT](LICENSE)
