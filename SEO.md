# SEO review — 25 November 2026

## Scope
Local-only improvements. No visible copy, layout, styles, assets or CV changes. No tracking or new dependencies. Existing production HTML, robots and sitemap were retrieved successfully. No Search Console access was used, so indexing status, impressions and rankings are unknown.

## Findings and changes
- Existing production canonicals, sitemap, crawl allowance, English language attribute and 1200×630 share image were already present; retained.
- Project search titles were specific but social metadata inherited generic site titles/descriptions. Each of the nine routes now has consistent route-specific search, Open Graph and Twitter metadata plus an explicit Open Graph URL.
- Homepage search title: Pedro Silva | Business Analytics & Digital Solutions. Visible hero unchanged.
- Added Person, WebSite and ProfilePage JSON-LD on homepage with existing public identity/profile links; WebPage/CreativeWork context on case studies. No invented ratings, outcomes, dates, sole-author credit or qualifications. JSON-LD escapes HTML delimiters.
- Shared existing branded preview image retained; individual case titles/descriptions differ. No speculative keyword tags, fabricated last-modified dates or ranking promises.

## Validation
Production build including TypeScript, ESLint and export verification passed: nine routes, 256 local references, canonical URLs, sitemap, robots and notices. Visible homepage text was compared with the live site and is identical. Dedicated browser tests cover metadata and JSON-LD on every route, alongside existing navigation/accessibility/game regressions. Google Rich Results Test and Search Console submissions have not been performed; valid markup alone does not guarantee rich results or indexing.

## After owner approves deployment
1. Publish and repeat metadata checks against production.
2. In Google Search Console, add URL-prefix property https://pedroalsilva.github.io/ if not already verified. Use the HTML-file or HTML-tag verification method supplied by Google; do not invent a token. Keep the verification file/tag after confirmation. DNS domain verification is not appropriate without control over github.io DNS.
3. Submit https://pedroalsilva.github.io/sitemap.xml and inspect the homepage and key projects. Request indexing when appropriate. Review indexing reports after Google crawls the changes.
4. Validate structured data using Google's Rich Results Test; schema types may not generate an enhanced search appearance.

## LinkedIn placement
Recommend the portfolio as the first external link in Featured, with title “Personal Portfolio | Business Analytics & Digital Solutions”. Description: “Explore my work across analytics, automation, process engineering and digital products.” Also add the URL in Contact info → website. Featured content is for logged-in LinkedIn viewers and is not itself discoverable through search. This recommendation is for recruiter visibility, not a guaranteed SEO backlink benefit.

References:
- https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- https://developers.google.com/search/docs/appearance/structured-data/profile-page
- https://support.google.com/webmasters/answer/9008080
- https://www.linkedin.com/help/linkedin/answer/a552452
- https://www.linkedin.com/help/linkedin/answer/a548010

## Review — 3 December 2026 (local changes awaiting approval)

### Observed Search Console evidence
- Page indexing report updated 30 November: one indexed URL, zero reported excluded URLs. This is not evidence that all project URLs have been discovered.
- Inspected all six case-study URLs individually: retail-forecasting, fitz, malibu-ecopower, marketplace-optimization, offshore-logistics, iot-automated-feeder. Each returned “URL is unknown to Google”, no referring sitemap/page and no last crawl. No content-quality rejection was reported.
- Sitemap submitted 27 November still shows “Couldn't fetch”. Direct HTTP check on 3 December: 200, application/xml, nine URLs. Prior Google live test on 27 November fetched it successfully. Root cause remains unconfirmed; no speculative sitemap rewrite or repeated resubmission.
- No manual actions or security issues. robots.txt shown as valid.
- Crawl statistics updated 1 December: 38 requests, 97% HTTP 200, 3% HTTP 404; host reports no problems. The single 404 example is /favicon.ico, dated 25 November. This is not proof of the cause of the sitemap error.
- Performance: three impressions and one click; insufficient data to infer ranking trends.

### Local improvements
- Dedicated search/social titles and descriptions for all six projects, based on existing approved content; visible headings, project descriptions and layout retained.
- Homepage description now includes Porto, business intelligence, applied AI, automation and process engineering.
- Case-study structured data includes the home → project breadcrumb hierarchy; no fabricated authorship, results or dates.
- Conventional /favicon.ico generated from the existing SVG identity to address the observed 404.
- Existing homepage and related-project HTML links retained. Added regression tests for navigation without JavaScript, exact sitemap coverage, project metadata and structured hierarchy.

### Next steps after approval and deployment
1. Confirm production metadata and /favicon.ico return the expected content.
2. Use live URL tests on representative projects and request indexing for the approved published project URLs. Requests are not guarantees of inclusion.
3. Recheck the sitemap report; if fetch failure persists despite live fetch success, retain the exact evidence and investigate through Search Console support. Do not treat metadata or the favicon repair as a proven sitemap fix.
4. Review discovery and performance after crawling. Do not promise specific rankings or add speculative keywords/content.

References: https://developers.google.com/search/docs/crawling-indexing/links-crawlable and https://support.google.com/webmasters/answer/7451001

### Validation completed
Production build, explicit typecheck, lint, two unit tests and static export validation passed. Browser suite: 50 passed; additional favicon regression: 1 passed. Tested from an isolated temporary copy with matching source because iCloud had offloaded local files. No deployment performed.

### Search title preview (each followed by “| Pedro Silva”)
- Retail Sales Forecasting with Machine Learning
- FITZ — Training Platform Development
- Malibu EcoPower — OutSystems Energy Application
- Marketplace Purchase Optimization with Python
- Offshore Logistics Optimization with Python
- IoT Automated Feeder — MQTT and Node-RED

Search engines may choose different displayed titles/snippets; these are the supplied metadata, not a prediction of the results page.
