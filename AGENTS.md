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

## Application architecture
- Preserve the imported TanStack public route structure and shared site shell; this keeps existing URLs, branding and bilingual content compatible.
- Keep target runtime configuration, pinned TanStack versions and generated connection files when importing source; source credentials must never replace the project connection.
- Hold database mutations until the existing backend connection is resolved; this avoids populating or altering the wrong database.
- Use one Product Studio at /products with category search parameters; legacy category studio URLs redirect there while product detail URLs remain valid, avoiding disconnected catalogues.
- Review uploads use a dedicated FormData server function and private storage; only approved public reads or authorized admin reads issue short-lived image links, preventing pending photos from becoming public.
- Validate administrator access against the database role and fresh Auth metadata before management calls; flagged password changes are completed through Supabase Auth, preserving existing accounts.
- Keep category search values in English while localizing displayed names and descriptions; this preserves bookmarked category filters across languages.

- Resolve exact legacy public image URLs through the local-image registry on public/admin reads; this makes bundled originals portable without overriding new admin uploads or exposing private reviews.
- Keep the live site-data provider empty through initial hydration and enable its query afterward; this prevents unsynchronized server/client query results from changing the shared shell during hydration.

- Keep the bundled PDF catalogue manifest as the source reference for original crops and transcribed specifications, while public/admin catalogue reads remain database-backed; this preserves editable records and Netlify-portable photographs.
- Show category tiles before individual designs in the unified Product Studio and use category search parameters for navigation; this keeps all product families in one catalogue.
- Keep product-family cover images separate from catalogue galleries so homepage presentation changes never replace original studio photographs.

- Use the shared database-backed product-family tiles on homepage and Product Studio; category records own covers and ordering so admin edits apply consistently.
- Keep family display labels separate from stable search names; legacy category bookmarks must continue opening the same original designs.
