# Natibio

Natibio is a free, responsive biology learning website with course discovery, short interactive lessons, quizzes, and local progress tracking.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Open repository **Settings**.
2. Open **Pages**.
3. Under **Build and deployment**, select **GitHub Actions** or **Deploy from a branch**.
4. If using a branch, choose `main` and `/ (root)`.
5. Your site will be available at `https://melkinati2015-crypto.github.io/natiobio/`.

## Custom domain

Add `natiobio.com` under repository **Settings → Pages → Custom domain**. Create an `A` DNS record for the domain pointing to GitHub Pages IP addresses:

- `185.199.108.153`
- `185.199.109.153`
- `185.199.110.153`
- `185.199.111.153`

For `www.natiobio.com`, create a `CNAME` record pointing to `melkinati2015-crypto.github.io`.
