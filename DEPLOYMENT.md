# 🚀 Deployment Guide for Flappy Sparrow

This guide will help you deploy your Flappy Sparrow game to various platforms.

## 📋 Prerequisites

Before deploying, make sure:
- All changes are committed to git
- The game runs correctly locally (`npm start`)
- Build works without errors (`npm run build`)

## 🌐 Deploy to GitHub Pages (Recommended)

GitHub Pages is free and perfect for React apps!

### Step 1: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 2: Verify package.json
Make sure your `package.json` has these lines (already added):
```json
"homepage": "https://gaurav0xA1.github.io/flappy-sparrow",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

### Step 3: Deploy
```bash
npm run deploy
```

This will:
1. Build your app
2. Create/update the `gh-pages` branch
3. Push to GitHub
4. Your site will be live at: https://gaurav0xA1.github.io/flappy-sparrow

### Step 4: Enable GitHub Pages
1. Go to your repo: https://github.com/gaurav0xA1/flappy-sparrow
2. Click **Settings** → **Pages**
3. Under **Source**, select branch: `gh-pages` and folder: `/ (root)`
4. Click **Save**
5. Wait 2-3 minutes for deployment

---

## 🎯 Alternative: Deploy to Vercel

Vercel offers automatic deployments from GitHub.

### Method 1: Import from GitHub (Easiest)
1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Import `gaurav0xA1/flappy-sparrow`
4. Click **Deploy**
5. Done! Auto-deploys on every push

### Method 2: Using CLI
```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts and your site will be live!

---

## 🔷 Alternative: Deploy to Netlify

### Method 1: Drag and Drop
1. Build your app: `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `build` folder to the drop zone
4. Done!

### Method 2: Connect GitHub (Auto-deploy)
1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **"New site from Git"**
3. Choose GitHub → Select `flappy-sparrow` repo
4. Build command: `npm run build`
5. Publish directory: `build`
6. Click **Deploy**

---

## 📱 Test on Mobile/Smartwatch

After deployment, test on your devices:

### Test on Phone:
1. Open the deployed URL on your phone browser
2. Try adding to home screen for app-like experience
3. Test touch controls and sound

### Test on Smartwatch:
1. Open the deployed URL on your watch browser
2. Game should auto-adjust for small screen
3. Verify all elements are visible

---

## 🔧 Common Issues & Solutions

### Issue: Game not loading after deployment
**Solution**: Clear browser cache or use incognito mode

### Issue: Audio not playing
**Solution**: Browser autoplay policy - user must interact first (click mute button)

### Issue: GitHub Pages shows 404
**Solution**: 
1. Check Settings → Pages is enabled
2. Wait 2-3 minutes for deployment
3. Clear cache and try again

### Issue: Build fails
**Solution**:
```bash
rm -rf node_modules
npm install
npm run build
```

---

## 📊 Post-Deployment Checklist

- [ ] Game loads on desktop
- [ ] Game loads on mobile
- [ ] Game loads on smartwatch (if available)
- [ ] Audio works after user interaction
- [ ] Mute button works
- [ ] Touch controls work on mobile
- [ ] Score tracking works
- [ ] Restart button works
- [ ] Performance is smooth (60 FPS)

---

## 🎉 Share Your Game!

Once deployed, share your game:
- Tweet the link with #FlappySparrow
- Share on Reddit r/webdev or r/gamedev
- Add to your portfolio
- Share with friends!

---

## 🔄 Update/Redeploy

To update the game after making changes:

```bash
# Make your changes
git add .
git commit -m "Update game"
git push origin main

# Redeploy to GitHub Pages
npm run deploy
```

For Vercel/Netlify with auto-deploy: just push to GitHub!

---

## 📈 Analytics (Optional)

Add Google Analytics to track players:

1. Get a Google Analytics tracking ID
2. Add to `public/index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR-GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR-GA-ID');
</script>
```

---

Need help? Open an issue on GitHub! 🐛
