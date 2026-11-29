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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Portfolio architecture
- Use TanStack Start only at build time to prerender the single portfolio route; deploy dist/client as static files with no production server.
- Keep editable portfolio content in typed JSON under src/content; sections must not hardcode résumé entries.
- Load vanilla Three.js dynamically after hydration and dispose its scene lifecycle; WebGL failures must retain a reference-image fallback and usable content.
- Use global CSS semantic tokens for the portfolio theme and scene colors; shared controls use the existing Button component.
- Keep the portfolio static and service-free; no authentication, database, analytics or live repository calls are required.
- Anchor section character art in a reserved side gutter on desktop and normal flow on mobile to keep résumé text unobstructed.
- Keep portfolio images as directly imported binary files in src/assets, not CDN JSON pointers, so repository clones include the artwork.
