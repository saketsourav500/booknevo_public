# BookNevo pre-launch website

Static HTML, shared CSS and vanilla JavaScript. No application backend or build step. The dashboard and booking widget use fictional samples and cannot create reservations.

## Preview and editing

Run `python -m http.server 8000 --bind 127.0.0.1` from the project root and open `http://127.0.0.1:8000/`. Open `/404.html` to preview the custom error page. Local Python hosting does not serve that page automatically for missing URLs.

Edit copy and metadata in the corresponding HTML file. Keep the shared navigation and footer in sync across all nine pages. Shared styling, mobile navigation and the dynamic footer year live in `assets/`. If the public address changes, update `CNAME`, canonical and Open Graph URLs, and the homepage organization metadata. Keep the 404 page's shared links root-relative for requests to missing nested paths on the custom domain.

The official Tailwind browser CDN is included as requested. Tailwind documents it as development-only. The shared local stylesheet also covers the layout and visually hidden text so the site remains usable if the CDN or font is unavailable. [Tailwind Play CDN documentation](https://tailwindcss.com/docs/installation/play-cdn)

## Publish on GitHub Pages

1. Commit the project files to the intended GitHub repository. In **Settings → Pages**, select **Deploy from a branch**, then the publishing branch and **/ (root)**. Keep `.nojekyll` and the root `404.html`.
2. Verify domain ownership through GitHub and set **Custom domain** to `booknevo.com` in the Pages settings. The included `CNAME` is for branch-based publication. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
3. Manually configure the apex DNS records according to GitHub’s current instructions. If using `www.booknevo.com`, follow the same guide for the `www` record and test its redirect. Preserve email-related DNS records. [GitHub Pages DNS setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
4. After DNS and certificate provisioning complete, enable **Enforce HTTPS** in Pages settings. Test the apex, each direct HTML URL, a missing nested URL and the support email link. [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Move to AWS Amplify later

1. Create a manual deployment in Amplify Hosting. Zip the HTML files and `assets/` with `index.html` at the archive root. Upload the zip and test the Amplify preview URL. [Amplify manual deploys](https://docs.aws.amazon.com/amplify/latest/userguide/manual-deploys.html)
2. Configure and test custom 404 handling in Amplify. Keep the direct HTML routes and return a 404 status for missing paths.
3. Add `booknevo.com` under **Hosting → Custom domains**. Follow Amplify’s DNS validation and certificate instructions, then manually switch the website records. Preserve mail records. Test HTTPS, the apex and any `www` redirect, and the direct page URLs before retiring the GitHub Pages domain association. [Amplify custom domains](https://docs.aws.amazon.com/amplify/latest/userguide/custom-domains.html)

## Internal developer note — required owner review before AWS Activate or Paddle submission

- Confirm the legal operator name and entity details, approved public contact details, effective dates for all three policies, governing law and jurisdiction. Resolve the marked owner fields in the public policies.
- Confirm the support mailbox is monitored and can send and receive as `support@booknevo.com`. Confirm any business address or registration details a provider requires before supplying them.
- Have the policy language reviewed for the operator and markets served, including liability, consumer rights, cancellation and eligible refunds.
- Confirm production hosting, asset CDN, font and email providers, technical logging, cookies and analytics, retention periods, subprocessors, cross-border handling, actual security procedures, and the process for handling privacy requests. Update the Privacy Policy to reflect those practices.
- Confirm the final release scope and launch status before changing any availability claims. Before enabling sales, confirm plan prices, currencies, taxes, renewal, cancellation, refund terms, billing provider and seller responsibilities. Keep all public pages consistent with the actual checkout and provider disclosures.
- Confirm domain ownership, HTTPS and live policy URLs before submitting. Deployment, verification and approval are separate steps.

