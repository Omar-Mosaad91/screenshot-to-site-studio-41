# AI Coach chat connection

## What will change

- Connect the AI Coach page to Lovable Cloud tables and server-side Gemini chat; leave other page behavior untouched.
- Keep the chat's current visual design, use a browser-persisted random user ID, load chronological history, show immediate messages and typing feedback, and retain the draft after errors.
- Port the available profile, nutrition-target, food, meal, and weight tools from the supplied Python references. Add a database-backed best-effort limit of about 20 requests per user per minute.
- Keep Gemini credentials server-side, return the requested Arabic friendly errors, and add the medical disclaimer and RTL-aware message rendering.
- Add route-specific metadata required by the app and focused tests for input and request-limit rules.

## Held for the user

- The supplied `tools.py` references `workouts.py`, but that file was not uploaded. Exercise search and workout-plan generation will remain out of the initial implementation until the source is available, rather than inventing its behavior.
- Gemini API access requires `GEMINI_API_KEY` and `GEMINI_MODEL`; request both through the secure form after the chat infrastructure is ready.

## Technical approach

- Use TanStack Start server functions for app-internal calls and the generated server-side Cloud client for database access; keep frontend calls behind `src/lib/api.ts`.
- Create the requested profile, message, meal, and weight tables with user indexes, locked-down RLS, and a private rate-limit table/function. Treat the random ID as a bearer identifier and disclose that it is not sign-in.
- Use the Gemini `generateContent` function-calling loop with a maximum of six tool rounds and persist successful user/assistant turns.