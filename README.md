# ຫໍພິພິທະພັນແຂວງຈຳປາສັກ · Champasak Provincial Museum

One-page promotional site for the Champasak Provincial Museum in Pakse, Laos. Lao and English, built with React 19.2 and Vite.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static files in dist/
```

## Where to edit

- `src/content.js`: all text (Lao and English), opening hours, phone, map coordinates.
- `src/images.js`: photos and their credits. Photos currently load from Wikimedia Commons. To use your own, put files in `public/` and change `src` / `srcSmall` to `./your-file.jpg`, then update the credit fields.

## Publish

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`/`master`. Enable it once in **Settings → Pages → Source: GitHub Actions**.

## Photo credits

All photos are from Wikimedia Commons under CC BY, CC BY-SA or public-domain licences. The full list with authors and links is in the site footer and in `src/images.js`. CC BY-SA requires keeping that attribution visible.
