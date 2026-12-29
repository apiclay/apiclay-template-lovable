# Ready-to-Paste Lovable Prompt for ApiClay

First, connect ApiClay's hosted MCP server in Lovable:
1. Open **Lovable -> Settings / Connectors -> Add custom -> MCP server**.
2. Name it **ApiClay**, set URL to `https://api.apiclay.com/v1/mcp`, choose **Bearer token / API key**, and paste your buyer key from `https://apiclay.com/dashboard/keys`.

Then paste this prompt into Lovable (replace `<YOUR APP IDEA>` with what you are building):

---

```text
Build a clean, responsive React web app for <YOUR APP IDEA> powered by ApiClay Client Apps.

Follow this Client Apps workflow using ApiClay's 18-tool hosted MCP server (which also provides `apiclay_extract_url`, monitors, websets, and publishing tools when needed):
1. Discover real APIs with `apiclay_search_apis` and read their exact routes and inputs with `apiclay_describe_api`.
2. Verify each route once with `apiclay_call_api` and write TypeScript/React data handling strictly from the real response shape (never guess paths or field names).
3. Create a Web Client App with `apiclay_client_app_create` specifying ONLY the exact `{vendor, method, path}` routes this app needs.
4. Test the permitted route as the Client App using `apiclay_client_app_call` to confirm permissions and payload shape before wiring the UI.
5. Install `@apiclay/web` and initialize it once using ONLY the public App ID (`app_...`):
   ```js
   import { ApiClay, ApiClayError } from "@apiclay/web";
   ApiClay.start({ appId: "app_...", appVersion: "1.0.0", storage: "session" });
   const data = await ApiClay.call("<vendor>/<route>", { /* params */ });
   ```
6. NEVER put any `apiclay_*` secret API key in frontend code, `.env` files, or Git.
7. Handle `ApiClayError` cleanly in the UI:
   - `INSUFFICIENT_BALANCE`: show a friendly "Service temporarily unavailable" message.
   - `RATE_LIMIT_REACHED`: tell the user how many seconds (`err.retryAfter`) to wait.
   - `ORIGIN_NOT_ALLOWED`: remind the owner to add this app's exact `https://` URL via `apiclay_client_app_add` or https://apiclay.com/dashboard/client-apps.
   - `APP_PAUSED`: show a friendly message that the app is temporarily paused by its owner.
8. Before publishing to my live Lovable domain, register the exact `https://<my-app>.lovable.app` origin (never a wildcard) with `apiclay_client_app_add`. Use `apiclay_client_apps_list` to inspect today's calls, errors, and spend, and `apiclay_client_app_update` to configure spend alerts or pause/resume the app.
```
