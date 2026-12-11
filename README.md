# Mateusz Sojka – DevOps & Cloud Engineer Portfolio

A static, responsive portfolio built with **React + Vite**. No backend, no secrets, ready for **GitHub Pages**.

## Features
- **Cluster-dashboard theme**: sidebar "namespaces" (Overview, Skills = Pods, Experience = Deployments, Projects = Jobs, Credentials = Certificates, Contact = Ingress), hash-routed pages (`#/skills`), so it works on any GitHub Pages path
- **Built-in simulated kubectl terminal**: open it from the sidebar, the top bar or **Ctrl+`**. Try `kubectl get nodes`, `kubectl get pods -n skills`, `kubectl rollout history deployment/career`, `kubectl get deployments -n projects`, `kubectl get secrets -n credentials`, `kubectl get ingress -n contact`, `kubectl get all -A`, `kubectl describe pod mateusz`, or `kubectl get events`. The terminal is a read-only portfolio simulation, not a live Kubernetes cluster. Tab completes, ↑/↓ browse history, `k` aliases `kubectl`, and the copy control copies the current command. "Run in terminal" buttons on the pages send commands to it
- Dark theme by default with light/dark toggle (remembered in `localStorage`)
- Expandable experience and project cards, animated counters (verified stats only)
- Mobile navigation drawer and bottom-sheet terminal, keyboard accessible, `prefers-reduced-motion` respected
- SEO metadata and relative asset paths (`base: './'`)

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # serve the production build
```

## Content and privacy
All content is in `src/data.js`. **No phone number is stored anywhere in this project.**

Contact details are injected at build time from environment variables so they are never hard-coded:

| Variable | Purpose |
|---|---|
| `VITE_CONTACT_EMAIL` | Shows the "Get in touch" button (mailto) |
| `VITE_LINKEDIN_URL` | Shows a LinkedIn button (optional) |
| `VITE_GITHUB_URL` | Shows a GitHub button (optional) |

- **Locally:** copy `.env.example` to `.env.local` and fill in the values.
- **On GitHub:** repo **Settings → Secrets and variables → Actions → Variables** and add `CONTACT_EMAIL`, `LINKEDIN_URL`, `GITHUB_URL`.

Note: anything built into a public static site is visible to visitors, so only use an address you are happy to publish.

## Deploy to GitHub Pages
1. Create a repo. For `username.github.io`, name it exactly `username.github.io`; otherwise any name works.
2. Push this project to the `main` branch.
3. In **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Add the repository variables above (optional but needed for the contact button).
5. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `dist`.

## Custom domain (e.g. myname.com)
1. Create `public/CNAME` containing only your domain, e.g. `myname.com`.
2. In **Settings → Pages → Custom domain**, enter the domain and enable **Enforce HTTPS**.
3. At your DNS provider:
   - Apex domain (`myname.com`): add `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and optionally the matching `AAAA` records from GitHub's docs).
   - `www`: add a `CNAME` record pointing to `username.github.io`.
4. Wait for DNS to propagate. No code change is needed because the build uses relative paths.

## Project structure
```
src/
  data.js               all content (skills, experience, projects, certifications)
  App.jsx               layout, hash routing, theme, terminal state
  terminal/commands.js  pure kubectl command engine (add commands here)
  components/           Sidebar, Terminal, Counter, RunButton
  pages/                Overview, Skills, Experience, Projects, Credentials, Contact
  styles.css            design tokens and styles
```

## Customising
- Add real repositories to the placeholder in `src/pages/Projects.jsx`.
- Add new terminal commands in `src/terminal/commands.js`.
- Add a social preview image to `public/` and reference it in `index.html` (`og:image`).
