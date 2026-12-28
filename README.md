# 72nd BPSC Prelims — Edu Teria Current Affairs Quiz Hub

Mobile-first, zero-dependency interactive quiz hub built from **Edu Teria डेढ़ वार्षिकी 2026** (July 2025 – Dec 2026). Works on iPhone, Android, tablet, and desktop via GitHub Pages.

## Publish on GitHub Pages (60 Seconds)

### Option A: Browser Upload (No Terminal Needed)
1. Go to [github.com/new](https://github.com/new) and create a **Public** repository named `bpsc-72-current-quiz`.
2. Click **uploading an existing file**, drag everything inside this folder (`index.html`, `manifest.json`, `README.md`, and the `data/` folder) into the browser, and click **Commit changes**.
3. Open **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. In ~1 minute, your live link will be:
   `https://abhirx.github.io/bpsc-72-current-quiz/`

### Option B: Terminal (`git push`)
```bash
cd ~/Downloads/bpsc-72-current-quiz
git init -b main
git add .
git commit -m "Launch BPSC 72nd Quiz Hub with Ch. 18 Union Budget 2026-27"
git remote add origin https://github.com/<your-username>/bpsc-72-current-quiz.git
git push -u origin main
```
Then enable **Settings → Pages → Branch: `main` → Save**.

## Adding Future Chapters
1. Drop the new chapter file into `data/` (e.g., `data/ch20_economic_survey.js`).
2. Add one `<script src="data/ch20_economic_survey.js"></script>` line right below `ch18_union_budget.js` in `index.html`.
3. Commit/push — the new chapter appears automatically on the home dashboard and feeds into the Mixed Mock and Memory Hooks sheet.
