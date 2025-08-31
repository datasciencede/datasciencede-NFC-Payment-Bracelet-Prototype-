# NFC Payment Bracelet Prototype — Static HTML

This repository is prepared to deploy **static HTML/CSS/JS** directly to **GitHub Pages** using **GitHub Actions** (no build step).

## Quick start

1. Create a new GitHub repository (or open your existing one).
2. Push the contents of this folder to the repository's **`main`** branch.
3. Go to **Settings → Pages** and set **Source** to **GitHub Actions** (if it is not already).
4. On the **Actions** tab, run the workflow **“Deploy static HTML to GitHub Pages”** (or push to `main` to trigger it).
5. Your site will be published at the URL shown in the workflow summary (usually `https://<user>.github.io/<repo>`).

> This template includes:
> - `.nojekyll` to bypass Jekyll processing.
> - An auto-generated `index.html` at the repository root if none was present.
> - A GitHub Actions workflow at `.github/workflows/deploy-static.yml`.

## Local preview

Open `index.html` in your browser, or serve the repo with any static server, e.g.:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500/`.

---

**Note:** If your app expects assets in specific paths, keep the same folder structure in the repository.
# datasciencede-NFC-Payment-Bracelet-Prototype-
