## 🚀 Quick Start / Local Preview

You can open `index.html` directly in any web browser, or launch a lightweight local server:

### Option A: Using Python
```bash
cd "portfolio-prajjwal"
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

### Option B: Using Node.js (npx)
```bash
cd "portfolio-prajjwal"
npx serve .
```

---

## 🌐 Free 1-Click Deployment Options

### 1. GitHub Pages (Recommended)
1. Initialize git in this folder or copy files into your repository (e.g. `PrajjwalDewangan.github.io` or `portfolio`):
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/username/<repo-name>.git
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings** > **Pages**.
3. Under **Build and deployment**, select `main` branch and `/ (root)`, then click **Save**.
4. Your site will be live at `https://username.github.io/<repo-name>/`!

### 2. Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in this directory and follow the prompts.

### 3. Netlify
- Drag and drop this folder directly into [Netlify Drop](https://app.netlify.com/drop).

---

## 📂 Project Structure

```
portfolio-prajjwal/
├── index.html       # Semantic single-page HTML layout
├── styles.css       # Custom design system, dark/light themes, animations & print styles
├── script.js        # Interactive simulator, theme toggle, filters, modal, and animations
└── README.md        # Documentation and deployment guide
```
