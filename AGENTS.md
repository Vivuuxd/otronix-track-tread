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
- Routing is TanStack Router file routes (the platform's fixed router); do not add react-router. Why: the user asked for react-router, which this stack cannot use.
- The site is always dark: theme tokens live once in `src/styles.css` and `<html>` carries `class="dark"`. Why: user requirement.
- The contact form saves through a server function (`src/lib/quote.functions.ts`) into `quote_requests`, then notifies the project owner. Why: inquiries must never be lost in the browser.
- Industries and contact details live in `src/lib/site-data.ts`; products, categories, specs and filtering live in `src/data/catalog.ts` (tables in `src/data/fitment.ts`). Why: one place to edit business facts, and the catalogue PDF is the only source for specs.
- Product photos are CDN asset pointers in `src/assets/products`, exposed by key through `src/data/product-images.ts`; show them with `ProductPhoto` on the light `bg-photo` tile. Why: the photos are shot on white and the site is dark.
- The quote form is one component (`src/components/site/quote-form.tsx`) used by the contact page and every product page; its product list comes from the catalogue. Why: one validated path into `quote_requests`.
