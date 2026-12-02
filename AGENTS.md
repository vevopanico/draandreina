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

- Keep the institutional experience on the index route with section anchors; this is a single-page appointment journey.
- Store contact values and outbound links in a browser-safe shared module and test them; appointment links must remain consistent throughout the page.
- Store supplied media as asset pointers and use Yet Another React Lightbox for accessible image navigation; original patient images must remain intact.
- Assign professional portrait assets through the browser-safe clinic-photos module so shared sections cannot inadvertently reuse a photograph.
- Keep editorial styling and component variants in the global design system; page code uses semantic classes.
- Use existing original media without new conversion or srcset; reserve aspect ratios and apply lazy loading outside the hero to prevent layout shifts.
- Keep composition in global semantic CSS and use shared Framer Motion primitives with reduced-motion support; short viewports retain the appointment action.
- Use Embla for touch carousels and a shared gallery module for result expansion; this avoids custom gesture and gallery engines.
- Keep transcribed testimonials in a browser-safe data module linked to original screenshots; the text carousel and original-image viewer must share the same ordering to preserve attribution.
- Keep supplemental appointment sections in a shared presentation module and generate interest messages through the contact module; the form hands off to WhatsApp without storing patient data or confirming bookings.
