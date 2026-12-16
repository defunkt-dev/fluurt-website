# fluurt.dev

Static landing page and waitlist for fluurt. No build step: Netlify serves this folder as is.

## Deploy

1. Push this repo to GitHub.
2. In Netlify: Add new project > Import an existing project > GitHub > fluurt-website.
   Leave the build command empty. Publish directory is "." (already set in netlify.toml).
3. Project configuration > Forms: click "Enable form detection", then trigger a redeploy
   (Deploys > Trigger deploy > Deploy project). The "waitlist" form appears after that deploy.
4. Domain management > Add a domain > fluurt.dev. Netlify DNS creates the records and the
   HTTPS certificate. Add www.fluurt.dev too; netlify.toml redirects it to fluurt.dev.

## Waitlist emails

Project configuration > Notifications > Emails and webhooks > Form submission notifications >
Add notification > Email notification. Pick the "waitlist" form and enter your email.
Submissions are also listed under the project's Forms tab and can be exported as CSV.

Spam protection: a hidden honeypot field (company_site) plus Netlify's built-in spam filter.

## Adding the demo video later

Put the clip at assets/demo.mp4 (H.264, under about 8 MB) and a poster frame at
assets/demo-poster.jpg, then in index.html replace the whole div.video-slot block with:

    <video class="video-slot" src="/assets/demo.mp4" poster="/assets/demo-poster.jpg"
           controls muted playsinline preload="metadata"></video>

## Files

- index.html: the page
- thanks/index.html: shown after someone joins the waitlist
- 404.html: not-found page
- assets/site.css: all styles, light and dark themes follow the visitor's system setting
- assets/fonts: Space Grotesk and Space Mono, self-hosted (SIL Open Font License)
- netlify.toml: security headers (strict CSP, no scripts needed), caching, www redirect
