# Mohammad Reza Akbari — Portfolio

A dark, neon-accented developer portfolio built with React, Vite, and Tailwind CSS.

## Run locally

Requires Node.js 20.19+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify the production site:

```bash
npm run build
npm run preview
```

On Windows PowerShell, if script execution blocks `npm`, use `npm.cmd` instead.

## Deploy to GitHub Pages

1. Create a GitHub repository and push these files to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` deploys automatically on every push to `main`.

The site works at both `https://MhmdrzAk.github.io/<repository-name>/` and the root of a `MhmdrzAk.github.io` repository. The website itself is fully static; projects link to their GitHub repositories rather than requiring a backend.

## Customize

- Portfolio copy, skills, projects, and links: `src/App.jsx`
- Colors and design: `src/styles.css`
- Profile image: replace `public/profile.jpg`
