# Product Gallery — Light / Dark Toggle

This is a small static product showcase gallery built with plain HTML, CSS, and JavaScript.

Features
- 3 responsive product cards
- Smooth hover effects and staggered fade-in animations
- Light / Dark theme toggle with persistence (localStorage)

Files
- `index.html` — main page
- `styles.css` — styling and variables for themes
- `script.js` — theme toggle and reveal animations

Quick local test
1. Open `index.html` in your browser (double-click or use a local static server).

Optional: run a local server (PowerShell)
```powershell
# Simple static server using Python (if installed)
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Git / GitHub (PowerShell)
```powershell
cd "c:/Users/ordinateur/Desktop/Code the Vibe From Layout to Interaction with AI"
git init
git add .
git commit -m "Initial product gallery with theme toggle and animations"

# If you have GitHub CLI installed, create and push a repo (replace name):
gh repo create the-vibe-gallery --public --source=. --remote=origin --push

# Or create a remote repo on github.com then:
git remote add origin https://github.com/<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

Notes
- I can't push to GitHub for you; run the commands above or use the GitHub web UI to create a repo and push.
