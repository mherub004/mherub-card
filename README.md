# Mherub Ahsan — Digital Business Card

Responsive static digital contact card for [card.iamahsan.org](https://card.iamahsan.org/).

## Features
- Responsive desktop, tablet and mobile layout
- QR code linking to the card URL
- Downloadable vCard contact
- Email link and copy-email action
- Personal website, LinkedIn and GitHub links
- No backend, database, cookies or analytics

## Cloudflare Pages deployment
This repository deploys the root folder to the existing Cloudflare Pages project `mherub-card` whenever `main` is updated.

Configure these GitHub Actions repository secrets:
- `CLOUDFLARE_API_TOKEN` — Account / Cloudflare Pages / Edit permission
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID

## Personal details
Edit `index.html` and `mherub-ahsan.vcf`. The QR code is a locally hosted SVG and points to `https://card.iamahsan.org/`.