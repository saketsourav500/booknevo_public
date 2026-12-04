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

## Owner confirmations before AWS Activate or payment-provider submission

The public policies describe the current pre-launch site. Confirm the details below and obtain policy approval before adding them to the public pages or submitting the site for verification.

- **Operator and contact.** Confirm the legal operator name and entity type, registration jurisdiction, and any registration number or address required for publication or the provider application. Confirm the approved public contact details and that `support@booknevo.com` can send and receive enquiries.
- **Policy dates and terms.** Confirm each policy’s effective date, governing law and dispute jurisdiction. Have qualified counsel review the terms, consumer-rights language and any proposed liability limits. Confirm account eligibility and responsibilities before enabling registration.
- **Privacy operations.** GitHub Pages hosting was observed on the live domain. Google Fonts and jsDelivr requests are present in the source. Confirm the production hosting, mail and other actual processors, their roles and processing locations, technical logging and retention, inbox and correspondence retention, any additional cookies or tracking, sharing and transfers, security controls, and the process for access, correction, deletion and complaints. Review applicable privacy disclosures for each market served.
- **Launch and billing.** Confirm release scope, purchase availability, subscription intervals and commission model. Before paid launch, approve plan entitlements, pricing, currencies, taxes, renewal, cancellation and refund terms, billing support and the provider’s role. Match published prices and entitlements to the live Paddle catalog if Paddle is used.
- **Provider and deployment checks.** Confirm the domain and operator details used for each application. After publishing approved edits, verify HTTPS, the contact path, and footer access to all policies on the deployed domain. Check the current [AWS Activate criteria](https://aws.amazon.com/startups/credits/) and [Paddle domain review requirements](https://www.paddle.com/help/start/account-verification/what-is-domain-verification), including Paddle’s expectations for pricing, purchase deliverables and operator identification. The pre-launch pricing page does not provide approved purchase prices.
