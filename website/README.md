# RayTechnologies website

Dependency-free Turkish company and product website, prepared for `https://raytechnologies.xyz/`.

The page describes RayTechnologies work areas: software development, Discord bot services, workflow automation and integrations, and FlightLog & Squadron Hub.

## Publish

Recommended host: Cloudflare Pages. This site is static HTML/CSS/JavaScript and does not need a server or database.

1. Register `raytechnologies.xyz` through a domain registrar and confirm that it is available.
2. Create a Cloudflare account, add the domain, and follow Cloudflare's nameserver instructions at the registrar.
3. From the project root, publish the site with Wrangler:

   ```powershell
   npx wrangler pages deploy .\website --project-name raytechnologies
   ```

4. In the Pages project's custom-domain settings, add `raytechnologies.xyz` and follow the DNS/HTTPS checks.
5. Replace the example `sales@raytechnologies.xyz` address in `site.js` with a mailbox that is set up and monitored.
6. After DNS propagates, verify `https://raytechnologies.xyz/`, `robots.txt`, and `sitemap.xml`.

The domain did not resolve during the latest check and is not owned yet, so these source files are not publicly hosted. Domain registration, DNS, hosting account, prices, and payment flow are not included.
