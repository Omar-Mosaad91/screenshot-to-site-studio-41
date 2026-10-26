<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- All backend calls go through `src/lib/api.ts` (base URL from `VITE_API_BASE_URL`); sample data lives only in `src/lib/demo-data.ts` so the FastAPI backend can be wired without touching pages.
- UI strings that need Arabic go through `src/lib/i18n.tsx`; layout uses logical properties (ms/me/ps/pe/start/end) so RTL works.
