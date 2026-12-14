<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Language lives in the `?lang=` search param validated in `__root.tsx`; every `<Link>` passes `search={langSearch(lang)}`. Why: no cookies or browser storage are allowed.
- All visible text comes from `src/i18n/{en,ru,kk}.ts`; `en.ts` defines the `Dictionary` type the others must satisfy. Why: the three languages must stay complete.
- Urgency levels are decided only in `src/lib/assessment/urgency-rules.ts`; each rule cites a `SOURCES` id. No language model may assign a level. Why: medical safety, rules need clinical review.
- Any language-model call goes in `src/lib/assessment-ai.functions.ts` (server only, model code in `assessment-ai.server.ts`) and returns `AiFollowUpResult`; model output is filtered through `parseAiTurn`, which lets through only the reply text and known answer values. Why: keys stay off the browser, the UI must report the real connection state, and the model must not be able to set a level.
- Assessment state is React state inside `AssessmentChat` only. Why: sessions must not be saved.
