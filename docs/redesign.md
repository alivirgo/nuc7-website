# NUC7 redesign

## Design and content

The site uses a white, green and charcoal studio identity, a generated learning playground, a searchable app collection, goal-based app recommendations, product download and release-enquiry paths, and editorial guide layouts. Existing content collections, app identifiers, download URLs and privacy policies remain the source of truth.

All public routes use static HTML. Canonicals, linked page data, visible answers, accessible navigation, XML sitemaps and internal links support discovery. The optional llms.txt index is a convenience, not a guarantee of AI indexing or citations.

Google guidance: https://developers.google.com/search/docs/appearance/ai-features

No ratings, user counts, prices or partnerships are invented. Product schema intentionally omits pricing because the content collection has no verified price field. Review dates come from content, not the rebuild date. Comparisons identify NUC7 as the product publisher.

## Generated asset

Built-in image generation created public/images/studio-playground.png; its optimized WebP sibling is used on the website.

Prompt: Premium panoramic 3D editorial learning-studio illustration. Matte tactile red letter A, cobalt number 2, yellow arch, mint stairs, lilac pencil and white tracing tablet, arranged on the right and lower edge of a cool gray seamless floor. Calm negative space at the left for HTML type, daylight and soft contact shadows. No people, animals, logos, UI cards or floating orbs. Concept artwork, not a product screenshot.

## Operations

Use the existing Astro build and Cloudflare Pages project. Preserve Pages Functions, NUC7_STATS KV, owner authentication and CMS. The contact form opens a local email draft; it does not submit to a server.

After deployment, submit the existing sitemap-index.xml in the site's Search Console property and monitor discovery, indexing and app-store click events. No website implementation can guarantee rankings, chatbot citations or viral traffic.
