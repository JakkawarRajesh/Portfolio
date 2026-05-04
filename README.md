# J Rajesh — Portfolio

Personal portfolio website built with React, Vite, and Tailwind CSS.

---

## Tech Stack

- React.js + Vite
- Tailwind CSS v4
- react-icons
- LocatorJS (dev debugging)

---

## Getting Started

```bash
npm install
npm run dev
```

---

## SEO — What's Already Done

| # | Item | Status |
|---|------|--------|
| 1 | Meta title & description | ✅ Done |
| 2 | Open Graph tags (LinkedIn / Facebook preview) | ✅ Done |
| 3 | Twitter Card tags | ✅ Done |
| 4 | Canonical URL | ✅ Done |
| 5 | robots meta tag (index, follow) | ✅ Done |
| 6 | Semantic HTML (section, nav, main, footer) | ✅ Done |
| 7 | Image alt text | ✅ Done |
| 8 | lang="en" on html tag | ✅ Done |
| 9 | sitemap.xml | ✅ Done |
| 10 | robots.txt | ✅ Done |
| 11 | JSON-LD Person structured data | ✅ Done |

---

## SEO — What You Need To Do Next

### Step 1 — Get a Domain
- Buy a domain like `jrajesh.dev` or `jrajesh.in` from:
  - [Namecheap](https://www.namecheap.com)
  - [GoDaddy](https://www.godaddy.com)
  - [Google Domains](https://domains.google)
- Once you have a domain, update these 3 files with your real URL:
  - `index.html` — replace all `https://jrajesh.dev` with your domain
  - `public/sitemap.xml` — replace all `https://jrajesh.dev` with your domain
  - `public/robots.txt` — replace `https://jrajesh.dev/sitemap.xml` with your domain

---

### Step 2 — Deploy Your Portfolio
Deploy to a hosting platform so it's live on the internet:

**Recommended (Free):**
- [Vercel](https://vercel.com) — easiest, connect GitHub repo and deploy in 1 click
- [Netlify](https://netlify.com) — also free, drag and drop or GitHub connect

**Steps for Vercel:**
1. Push your code to GitHub
2. Go to vercel.com → New Project
3. Import your GitHub repo
4. Click Deploy
5. Connect your custom domain in Vercel settings

---

### Step 3 — Google Search Console
After deploying with your domain:

1. Go to [https://search.google.com/search-console](https://search.google.com/search-console)
2. Click **Add Property** → enter your domain
3. Verify ownership (Vercel/Netlify make this easy via DNS)
4. Go to **Sitemaps** → submit `https://yourdomain.com/sitemap.xml`
5. Wait 3–7 days for Google to index your site
6. Monitor **Coverage** and **Performance** tabs

---

### Step 4 — Bing Webmaster Tools
1. Go to [https://www.bing.com/webmasters](https://www.bing.com/webmasters)
2. Sign in with Microsoft account
3. Add your site URL
4. Submit your sitemap
5. Bing also covers Yahoo search results

---

### Step 5 — Google Analytics (Optional but Recommended)
Track who visits your portfolio:

1. Go to [https://analytics.google.com](https://analytics.google.com)
2. Create a new property → get your **Measurement ID** (looks like `G-XXXXXXXXXX`)
3. Add this inside `<head>` in `index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

### Step 6 — LinkedIn Profile Update
- Add your portfolio URL to your LinkedIn profile under **Contact Info → Website**
- This creates a backlink which helps SEO ranking

---

### Step 7 — GitHub Profile README
- Add your portfolio link to your GitHub profile README
- Go to `github.com/JakkawarRajesh` → Edit profile → add website URL

---

### Step 8 — Keep Content Fresh
Google ranks fresh content higher:
- Update your projects section when you complete new work
- Add new certifications as you earn them
- Update your skills list as you learn new technologies

---

### Step 9 — Page Speed (Performance SEO)
Google uses page speed as a ranking factor. After deploying:

1. Go to [https://pagespeed.web.dev](https://pagespeed.web.dev)
2. Enter your live URL
3. Aim for **90+ score** on both Mobile and Desktop
4. Common fixes:
   - Compress your `portfolio_img.png` using [squoosh.app](https://squoosh.app)
   - Convert image to `.webp` format for smaller file size

---

### Step 10 — Backlinks
The more sites that link to your portfolio, the higher it ranks:
- Share your portfolio on LinkedIn posts
- Add it to your email signature
- Post on developer communities (Dev.to, Hashnode)
- Add to job profiles (Naukri, LinkedIn, Indeed)

---

## Checklist Summary

| Step | Task | Done? |
|------|------|-------|
| 1 | Buy a domain | ⬜ |
| 2 | Deploy to Vercel/Netlify | ⬜ |
| 3 | Update domain in index.html, sitemap.xml, robots.txt | ⬜ |
| 4 | Submit sitemap to Google Search Console | ⬜ |
| 5 | Submit sitemap to Bing Webmaster Tools | ⬜ |
| 6 | Add Google Analytics | ⬜ |
| 7 | Add portfolio URL to LinkedIn | ⬜ |
| 8 | Add portfolio URL to GitHub profile | ⬜ |
| 9 | Compress profile image to .webp | ⬜ |
| 10 | Test on PageSpeed Insights | ⬜ |
| 11 | Share portfolio link on LinkedIn | ⬜ |

---

## License

© 2025 J Rajesh. All rights reserved.  
Built with React, Tailwind CSS & AI assistance.
