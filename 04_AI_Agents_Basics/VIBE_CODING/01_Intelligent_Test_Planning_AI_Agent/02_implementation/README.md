# Jira Test Plan Generator

Enter a Jira issue ID -> backend reads the issue (read-only) -> LLM fills `01_plan/Test_Plan_Template.md` -> plan shown in the browser.

## Run
```
cd src
npm install
npm start        # http://localhost:3000
```
Requires Node 18+.

## Configuration
- The backend reads `JIRA_BASE_URL`, `JIRA_EMAIL`, `JIRA_API_TOKEN`, `GROQ_API_KEY` from the `.env` in the repo root. Secrets never go to the browser.
- The Settings page (Jira, Ollama, Groq) overrides these; overrides are saved to `src/backend/settings.json` (git-ignored).
- Ollama needs a model name (set in Settings); Groq model defaults to `llama-3.3-70b-versatile`.
- Generation uses temperature 0 (output may still vary slightly between runs).

## Layout
`src/backend/server.js` (API, Jira, LLM) · `src/frontend/` (React via CDN + htm, no build step; needs internet for the unpkg scripts).

## Verification / limitations
- Verified: server startup, `.env` loading, input validation, settings API hides secrets.
- Live Jira retrieval and LLM generation depend on your credentials and were not asserted here beyond the connection test.
- Jira REST API v2 is used; no custom acceptance-criteria field is read (only summary, description and metadata).
