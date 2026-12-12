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

- Use TanStack Router's `ErrorComponentProps` for route error boundaries so their accepted errors stay compatible with router updates.
- Generate destination, tour, and service JSON-LD through `src/lib/travel-schema.ts` to keep collection pages and service details consistent with visible content.
- Resolve sitemap and schema image references with `publicUrl` so absolute CDN URLs and relative asset URLs both remain valid.
- Keep the existing XML sitemap limited to actual public routes, and omit lastmod without authoritative page-specific content timestamps.
- Run the HTTP search-discovery requirement checks with the dev server running; `TEST_APP_ORIGIN` can target another served instance.
