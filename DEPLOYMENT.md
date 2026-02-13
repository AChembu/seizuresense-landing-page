# Deployment Guide

This guide covers multiple ways to deploy your SeizureSense landing page.

## 🚀 Quick Deploy Options

### Option 1: Vercel (Recommended - Easiest)

**Best for**: Quick deployment, automatic updates, custom domains

1. **Push your code to GitHub** (if not already done)
   ```bash
   git add .
   git commit -m "Ready for deployment"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Import your repository
   - Vercel auto-detects Vite settings
   - Click "Deploy"
   - Your site will be live in ~2 minutes!

3. **Custom Domain** (optional):
   - In Vercel dashboard → Settings → Domains
   - Add your custom domain

**URL Format**: `your-project-name.vercel.app`

---

### Option 2: Netlify

**Best for**: Similar to Vercel, drag-and-drop option

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign in with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy site"

**URL Format**: `your-project-name.netlify.app`

---

### Option 3: GitHub Pages

**Best for**: Free hosting, already using GitHub

#### Setup Steps:

1. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Settings → Pages
   - Source: "GitHub Actions"
   - Save

2. **Configure for your repository name**:
   - If your repo is `seizuresense-landing-page`, uncomment the base path in `vite.config.js`:
   ```js
   base: '/seizuresense-landing-page/',
   ```
   - If deploying to a custom domain or `username.github.io`, leave base as `/`

3. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Add GitHub Pages deployment"
   git push origin main
   ```

4. **Automatic Deployment**:
   - The GitHub Actions workflow will automatically build and deploy
   - Check Actions tab to see deployment progress
   - Your site will be at: `https://yourusername.github.io/seizuresense-landing-page/`

**Note**: First deployment may take a few minutes. Subsequent pushes to `main` will auto-deploy.

---

### Option 4: Cloudflare Pages

**Best for**: Fast global CDN, free tier

1. **Push to GitHub**

2. **Deploy to Cloudflare Pages**:
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
   - Pages → Create a project
   - Connect your GitHub repository
   - Build settings:
     - **Framework preset**: Vite
     - **Build command**: `npm run build`
     - **Build output directory**: `dist`
   - Click "Save and Deploy"

**URL Format**: `your-project.pages.dev`

---

## 🔧 Manual Build & Deploy

If you want to deploy manually:

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Preview locally (optional)
npm run preview
```

The `dist/` folder contains your production-ready site. Upload its contents to any static hosting service.

---

## 📝 Custom Domain Setup

### Vercel/Netlify:
- Add domain in dashboard settings
- Follow DNS configuration instructions
- Usually takes a few minutes to propagate

### GitHub Pages:
- In repository Settings → Pages → Custom domain
- Add your domain
- Configure DNS:
  - Create CNAME record pointing to `yourusername.github.io`
  - Or A records pointing to GitHub Pages IPs

---

## ✅ Post-Deployment Checklist

- [ ] Test all links (especially "View on GitHub" button)
- [ ] Verify responsive design on mobile
- [ ] Check that animations work correctly
- [ ] Test page load speed
- [ ] Verify SEO meta tags (if added)
- [ ] Test on different browsers

---

## 🐛 Troubleshooting

### Build Fails
- Check Node.js version (should be 16+)
- Run `npm install` locally to check for errors
- Review GitHub Actions logs

### 404 Errors on GitHub Pages
- Ensure `base` path in `vite.config.js` matches your repository name
- Check that `dist/` folder is being deployed correctly

### Styles Not Loading
- Clear browser cache
- Check that Tailwind CSS is building correctly
- Verify all assets are in `dist/` folder

---

## 🎯 Recommended Choice

**For beginners**: **Vercel** - Zero configuration, automatic deployments, free SSL, custom domains

**For GitHub users**: **GitHub Pages** - Already set up with the workflow file, free, integrated with your repo

**For performance**: **Cloudflare Pages** - Fastest global CDN, excellent free tier

---

Need help? Check the deployment platform's documentation or open an issue!
