# Wedding Invitation Posters (GitHub Auto-Rebuild Edition)

Single-page WhatsApp wedding invitation posters (**16 themes × English & Marathi = 32 JPG posters**) powered by one central config file (`poster-data.js`) and automatic GitHub Actions JPG regeneration.

## How to Use on GitHub

1. **Upload this entire folder's contents to a GitHub repository**
   Make sure `.github/workflows/export-posters.yml`, `poster-data.js`, `index.html`, `.nojekyll`, `css/`, `js/`, `assets/`, `exports/`, and `scripts/` sit at the **root** of your GitHub repository.

2. **Enable GitHub Pages & GitHub Actions**
   - In GitHub repo **Settings → Actions → General → Workflow permissions**, ensure **Read and write permissions** is enabled (also granted in the workflow file).
   - In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions** (this ensures every auto-rebuilt JPG goes live automatically!).
   - Go to **Actions → Rebuild & Deploy Wedding Posters → Run workflow** once to publish immediately if Pages was enabled after your first push.

3. **Change details anytime & download fresh JPGs**
   - Open [`poster-data.js`](poster-data.js) directly on GitHub.com and click the **Edit (pencil)** icon.
   - Change any name, parent name, date, time, venue, contact number, or event, then **Commit changes**.
   - GitHub Actions automatically launches headless Chromium (~45 seconds) and updates every JPG in `exports/` and root `Gaurav-Dnyaneshwari-Invitation-*.jpg`.
   - Open your GitHub Pages URL (`https://<username>.github.io/<repo>/`) and click **Download JPG** on any theme!

## Local Export (Optional)
```bash
pip install -r scripts/requirements.txt
playwright install chromium
python scripts/export_posters.py
```
