<p align="left">
  <a href="README.md"><img src="assets/english-badge.png" alt="English"></a>
  <a href="README.pt-BR.md"><img src="assets/portuguese-badge.png" alt="Português"></a>
</p>

# Impre$$ — institutional website (v1.0)

Static website independent from the desktop application, created to present Lubrileste's internal project. It does not modify the Impre$$ repository or send messages. No dependency installation, backend services or separate billing are required.

## Before publishing

1. Open the folder in VS Code. Edit the `config.js` fields with the company's **official public information**: legal name, CNPJ, address, city, institutional email, business phone and review date. Do not use private individuals' personal data, Meta tokens, credentials or customer PDFs.
2. Check that the information matches the company's registration and official documents. The review date must be the actual approval date of the drafts. The preview notice disappears when all fields are filled in; this does not validate the information.
3. Review `privacidade.html` and `termos.html` with the company's representatives. They are drafts, not an LGPD compliance certification. Confirm the data controller, purposes, applicable legal bases, providers, sharing, international transfers, retention periods, security measures and how data-subject rights are handled. Adjust them to the actual operation and chosen hosting. Review them again if the official API is activated.
4. Open `index.html` in a browser. Check all three pages, contact information, light/dark theme, temporary preference without cookies and mobile layout.
5. For an HTTP test, optionally run `python -m http.server 8000` inside the folder and open http://localhost:8000/ (press Ctrl+C to stop).

## Publishing on GitHub Pages, if appropriate

The website is informational and has no e-commerce, login or SaaS functionality. Check the [GitHub Pages usage limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) before publishing. Meta still needs to confirm whether a `github.io` subdomain is accepted for the specific verification process.

- Create a **separate repository** (suggestion: `ImpreSS-Web`), empty and without an initial README.
- On GitHub Free, Pages requires a public repository. Compatible plans allow a private source, although the published page is normally public.
- Open PowerShell in the extracted folder containing `index.html` and run:

```powershell
git init -b main
git add .
git status
git commit -m "ImpreSS institutional website"
git remote add origin https://github.com/YOUR-USERNAME/ImpreSS-Web.git
git push -u origin main
```

Replace `YOUR-USERNAME` and confirm the real URL. On GitHub, go to **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. Wait for deployment and open the URL shown by GitHub. Check HTTPS.

- Likely URL: `https://YOUR-USERNAME.github.io/ImpreSS-Web/`
- Privacy: add `privacidade.html` to the URL.
- Terms: add `termos.html` to the URL.

See the [publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Visibility and verification

All pages contain a `noindex/noarchive` meta tag requesting that search engines do not index or archive them. `robots.txt` allows this instruction to be read. This does not guarantee invisibility: anyone with the URL can access and share the published information, and search engines may ignore the instruction. It is not an access restriction.

The website describes the current application honestly. It does not claim that automatic sending works, that the company is a Tech Provider or that Meta approved it. It does not guarantee that the domain will be accepted or that restriction 130497 will be removed. If Meta requires a custom domain, follow that requirement or choose another authorized path.

## Files

- `index.html`: application presentation and company identification.
- `privacidade.html` and `termos.html`: institutional drafts.
- `config.js`: editable data in one place.
- `app.js`: data population and theme handling.
- `style.css`: responsive visual identity.
- `assets/`: provided logo and favicon.
- `robots.txt` and `.nojekyll`: static publishing configuration.

Legal reference: [Brazilian General Data Protection Law — Law 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
