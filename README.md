<div align="center">

<img src="assets/zera-mark.svg" alt="Zera mark" width="72" height="72">

<h1>Zera Documentation</h1>

<p><strong>The official manual for Zera — a Django storefront, studio booking desk and visual CMS in one application.</strong></p>

<a href="https://zera.dakidarts.com"><img src="https://img.shields.io/badge/docs-zera.dakidarts.com-6f745c?style=flat-square" alt="Documentation"></a>
<a href="https://demo-zera.dakidarts.com"><img src="https://img.shields.io/badge/live-demo-zera.dakidarts.com-16170f?style=flat-square" alt="Live demo"></a>
<a href="https://zera.dakidarts.com"><img src="https://img.shields.io/badge/version-1.0.0-6f745c?style=flat-square" alt="Version"></a>
<a href="https://www.djangoproject.com/"><img src="https://img.shields.io/badge/django-5.2-0c4b33?style=flat-square" alt="Django"></a>
<a href="https://www.python.org/"><img src="https://img.shields.io/badge/python-3.11%2B-3776ab?style=flat-square" alt="Python"></a>
<a href="https://dakidarts.com/shop/zera"><img src="https://img.shields.io/badge/license-commercial-16170f?style=flat-square" alt="License"></a>

<img src="assets/shots/storefront-home.jpg" alt="Zera storefront" width="820">

<p><strong>Read the manual:</strong> <a href="https://zera.dakidarts.com">https://zera.dakidarts.com</a> &nbsp;·&nbsp; <strong>Try the demo:</strong> <a href="https://demo-zera.dakidarts.com">https://demo-zera.dakidarts.com</a></p>

</div>

---

## What is in this repository?

This repository is the public HTML manual for **Zera**, generated from the product documentation and deployed as a static site. It is its own Git repository, separate from the application source.

The manual covers:

- **Content Studio** — a visual page and layout editor with a section library, live preview, revisions, regions, translations, a theme panel and a full SEO panel.
- **Commerce & payments** — catalogue, variants, cart, checkout, orders, returns, refunds with Stripe, PayPal and Flutterwave v4, reconciliation and payout reports.
- **Marketing** — Email Studio with a rich WYSIWYG editor, transactional and campaign template libraries, media library images, campaigns, segments, deliverability and banner/popup templates.
- **Media library** — local storage or S3 + CloudFront delivery, local-to-CDN sync, responsive variants, usage telemetry and a rich drawer.
- **Customer account centre** — profile photos, left navigation, orders, wishlist, addresses, loyalty, security and notifications.
- **Operations** — support tickets, SLAs, notifications, audit log, first-party analytics, licensing, editions and distribution.
- **Six languages** — English, French, Spanish, German, Portuguese and Arabic (RTL), all hand-written.

## Manual map

- [Overview](https://zera.dakidarts.com/overview.html) — What Zera is and how the Django platform is arranged.
- [Installation](https://zera.dakidarts.com/installation.html) — From clone to a seeded storefront in five commands.
- [Configuration](https://zera.dakidarts.com/configuration.html) — Branding, theme, commerce, SEO, email, storage/CDN and payments - all in the dashboard.
- [Features](https://zera.dakidarts.com/features.html) — Everything in the box, edition by edition.
- [Content Studio](https://zera.dakidarts.com/content-studio.html) — The WYSIWYG page and layout editor.
- [Commerce](https://zera.dakidarts.com/commerce.html) — Catalogue, carts, checkout, orders, payments and reviews.
- [Services & bookings](https://zera.dakidarts.com/services.html) — The studio service catalogue and booking workbench.
- [Marketing & Email Studio](https://zera.dakidarts.com/marketing.html) — Newsletter, rich Email Studio, campaign and banner libraries, providers and popups.
- [Operations](https://zera.dakidarts.com/operations.html) — Support, banners, notifications, media/CDN and analytics.
- [Languages](https://zera.dakidarts.com/i18n.html) — Six locales including Arabic RTL, with hand-written translations.
- [Deployment](https://zera.dakidarts.com/deployment.html) — Production, the public demo and the docs host.
- [Licensing](https://zera.dakidarts.com/licensing.html) — LicenseHub activation and enforcement.
- [Distribution](https://zera.dakidarts.com/distribution.html) — The three editions and how archives are built and verified.
- [Testing & QA](https://zera.dakidarts.com/testing.html) — The suite and the browser checklist.
- [Reference](https://zera.dakidarts.com/reference.html) — Environment, commands, routes and webhooks.

## Screenshots

Every screenshot below is captured from a seeded Zera install by `scripts/capture_docs_shots.py` in the application repository.

<table>
<tr><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/storefront-home.jpg" alt="The storefront" width="420"></a><br><strong>The storefront</strong><br><sub>A CMS page rendered from sections: hero, categories, product rails, editorial, testimonials and the journal.</sub></td><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-editor-seo.jpg" alt="Content Studio SEO panel" width="420"></a><br><strong>Content Studio SEO panel</strong><br><sub>SEO title, description, canonical URL, OG image picker from the media library, noindex, sitemap/sign-in toggles and live search/social previews.</sub></td></tr>
<tr><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-email-studio.jpg" alt="Email Studio" width="420"></a><br><strong>Email Studio</strong><br><sub>Every transactional and campaign template with a live rendered preview inside its preview box.</sub></td><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-email-editor.jpg" alt="Email Studio editor" width="420"></a><br><strong>Email Studio editor</strong><br><sub>The rich WYSIWYG block editor: structure rail, live email preview, inspector, media library picker, undo/redo and publish.</sub></td></tr>
<tr><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-banner-editor.jpg" alt="Banner editor" width="420"></a><br><strong>Banner editor</strong><br><sub>Rich body, layered inspector, device preview, media library images and video, targeting and schedule.</sub></td><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-media-drawer.jpg" alt="Media drawer" width="420"></a><br><strong>Media drawer</strong><br><sub>Right-side drawer with rich telemetry, variants, usage references, copy actions, metadata editing and S3/CDN sync.</sub></td></tr>
<tr><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/account-overview.jpg" alt="Account overview" width="420"></a><br><strong>Account overview</strong><br><sub>Profile photo, greeting, quick cards, orders, saved pieces and notifications in one rich account centre.</sub></td><td align="center" width="50%"><a href="https://zera.dakidarts.com/index.html"><img src="assets/shots/studio-dashboard.jpg" alt="Dashboard overview" width="420"></a><br><strong>Dashboard overview</strong><br><sub>Revenue, orders and the health of the whole studio at a glance.</sub></td></tr>
</table>

## Quick start

```bash
# 1. Clone the application repository and install dependencies
python3.11 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# 2. Configure and migrate
cp .env.example .env
python manage.py migrate

# 3. Seed the demo storefront and studio
python manage.py seed_zera --demo-users --demo

# 4. Run locally
python manage.py runserver
```

Open `http://127.0.0.1:8000/` for the storefront and `http://127.0.0.1:8000/space/` for the studio.

## Documentation site

This repository is built and deployed from the application repository:

```bash
python scripts/build_documentation.py      # writes the HTML manual into documentations/
python scripts/capture_docs_shots.py       # captures fresh screenshots (requires Playwright)
```

The generated site is deployed to [https://zera.dakidarts.com](https://zera.dakidarts.com) with internal links, a search index, sitemap and `robots.txt`.

## Editions

| Edition | Licensing | Where it is sold |
| --- | --- | --- |
| **DakidArts** | LicenseHub enforcement, locked edition marker | [dakidarts.com/shop/zera](https://dakidarts.com/shop/zera) |
| **Codester** | Marketplace license, licensing app pruned | [codester.com](https://codester.com) |
| **Demo** | Read-only public preview | [demo-zera.dakidarts.com](https://demo-zera.dakidarts.com) |

## License

Zera is a commercial script by **DakidArts**. The documentation content is provided for buyers and evaluators of Zera. See the purchase licence for the terms that apply to your edition.

<div align="center"><sub>Generated by <code>scripts/build_documentation.py</code> — do not edit the generated HTML by hand.</sub></div>
