# Shlomo Holdings LLC — Website

Digital marketing agency website. Static HTML/CSS/JS with Tailwind CSS.

## Deployment

Static site — deploy via Nginx on Coolify. No build step required.

1. Push to GitHub: `shlomoholdingsllc-ai/SHnewSite`
2. In Coolify, create a new Static site resource pointing to this repo
3. Set base directory to `/`
4. Deploy

## Form Setup

The contact form uses Formspree. To activate:
1. Create account at formspree.io
2. Create a new form
3. Replace `YOUR_FORM_ID` in `contact.html` with your Formspree form ID

## Structure

- `index.html` — Homepage
- `services.html` — 10 service detail sections
- `about.html` — Company story, team, process
- `case-studies.html` — 4 case studies with metrics
- `blog.html` — 6 articles with category filtering
- `contact.html` — Strategy session request form
- `components/` — Shared header and footer
- `assets/` — CSS and images
