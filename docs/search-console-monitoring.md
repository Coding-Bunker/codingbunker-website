# Search Console monitoring

Run this lightweight check after every production deployment and at least once a month.

1. Open Google Search Console for `https://www.codingbunker.it` and check **Indexing → Pages** for new errors or warnings.
2. In **Sitemaps**, confirm that `https://www.codingbunker.it/sitemap.xml` was fetched successfully and its discovered URL count is plausible.
3. Use **URL inspection** for `/`, `/events`, and `/en` after a material metadata or navigation change; request indexing only when the deployed page is the intended one.
4. Record unresolved errors in GitHub with the affected URL, the Search Console message, and the date observed. Do not infer traffic or ranking metrics from the coverage report.

The repository check in `scripts/validate-seo.mjs` verifies canonical URLs, titles, descriptions, Open Graph markup, language declarations, `robots.txt`, and the sitemap from the built static output. It does not replace Search Console's view of Googlebot or production delivery.
