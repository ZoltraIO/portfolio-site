# Kail Kotz portfolio site

Public portfolio for Caleb “Kail” Kotz — security operations & AI security. Plain HTML, CSS and a small local script: no build step, no framework, no remote fonts, no tracking.

## Case files

- **Trigger.dev** — memory exhaustion in self-hosted deployments. [Vendor advisory](https://github.com/triggerdotdev/trigger.dev/security/advisories/GHSA-77m6-88q3-q7v3) · [CVE-2026-145063 record](https://github.com/CVEProject/cvelistV5/blob/main/cves/2026/145xxx/CVE-2026-145063.json). On-page anchor: `#trigger`.
- **Typebot** — authorization flaw in WhatsApp preview sessions. [Vendor advisory](https://github.com/baptisteArno/typebot.io/security/advisories/GHSA-5pwf-5grc-j498). On-page anchor: `#typebot`.

## Local preview

Open `index.html` in Chrome, or serve the folder and visit it like a visitor would:

```sh
python3 -m http.server
```

Then open <http://localhost:8000/>.

## Live site

Once GitHub Pages is enabled from `main` / root and the deployed revision is verified, the live address is `https://zoltraio.github.io/portfolio-site/`, with direct case links `https://zoltraio.github.io/portfolio-site/#trigger` and `https://zoltraio.github.io/portfolio-site/#typebot`. Verify that address after publication; it is not live yet.
