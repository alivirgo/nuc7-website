# September 2026 Visual Refresh

Seven original AI-generated conceptual illustrations replace the previous product covers and studio hero. These are editorial artwork, not screenshots of the apps. Public and closed-testing release statuses, original article copy, policies, store links, and analytics remain intact.

Collection art uses tactile painted wood, paper and ceramic forms: alphabet letters (English), a pencil and loop (tracing), counting blocks (math), a magnifier and leaf (curiosity), a phone and pause symbol (focus), and a physical calculator (math help). The homepage uses a sky-blue studio scene with open space for typography.

Responsive collection variants: 480, 960, and 1536 pixels, WebP. `Artwork.astro` provides srcset, explicit dimensions, lazy loading, and priority loading for page-header images. `artwork.ts` selects topic-appropriate editorial images. All artwork is decorative unless its conceptual nature is explicitly identified in alt text.

Verification:
- `npm run build`
- Start the local site on port 4322, then `node scripts/visual-check.mjs` (Chrome required).
- `node scripts/check-build.mjs` validates generated image paths, JSON-LD, page titles and canonical links.

Screenshots are written to ignored `artifacts/visual/`. Tests cover ten representative routes at 390px and 1440px, image loading, overflow, search including no results, app finder switching, and mobile navigation.

Search metadata, direct answers, sitemap, and llms.txt remain crawlable. These support discovery but do not guarantee rankings or citations by AI services.
