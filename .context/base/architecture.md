# Architecture

## Style
**Modular Monolith using Next.js App Router.**
The application is structured by feature, with a clear separation between the Client UI, the Server API, and the Domain Services (Providers).

## Main Components

### 1. Frontend (Client)
- **Chat Page (`/chat`):** Manages chat state (messages, loading, error).
- **Components:** Dumb UI components for rendering messages, inputs, and selectors.
- **Client Service:** Handles `fetch` calls to the backend.

### 2. Backend (Server API)
- **API Route (`/api/chat`):** Entry point for all chat requests.
- **Validation:** Validates request body using Zod.
- **Router:** Determines which Provider Service to call based on the request.

### 3. Domain Services (Providers)
- **Provider Interface:** Standardized contract (`ProviderHandler`) that all providers must implement.
- **Mock Provider:** Default implementation for demo/testing.
- **Real Providers:** Wrappers for external AI APIs (OpenAI, Gemini, etc.).

## Communication
1. **User** types message and clicks send.
2. **Frontend** POSTs JSON payload to `/api/chat`.
3. **API Route** parses request and selects provider.
4. **Provider Router** invokes specific provider handler.
5. **Provider Handler** calls external API (or mocks it) and returns standardized `ChatResponse`.
6. **Frontend** receives response and updates UI.

## Strict Boundaries
- **UI never calls AI APIs directly.** All traffic must go through `/api/chat`.
- **API Route is thin.** It delegates logic to the Provider Router.
- **Providers are isolated.** They do not know about the HTTP request context, only the `ChatRequest` data object.
