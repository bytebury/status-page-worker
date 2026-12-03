# Bytebury Status Page — Cloudflare Worker

Host your [Bytebury Monitors](https://bytebury.com/monitors) status page on your own custom domain (e.g. `status.yourdomain.com`) with free HTTPS in two steps:

1. Click **Deploy to Cloudflare** from your Bytebury Monitors status page settings (or deploy this repo directly with Cloudflare Workers).
2. In Cloudflare Workers, open **Settings → Domains & Routes → Add → Custom Domain** and enter your domain (e.g. `status.yourdomain.com`).
3. Back in [Bytebury Monitors](https://bytebury.com/monitors), enter that same domain under **Custom domain** and click **Verify domain**.

Your status page (`/`), live SVG badge (`/badge.svg`), and JSON feed (`/status.json`) will all be served from your custom domain.
