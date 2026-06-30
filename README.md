# Book Your Vacations — Travel Website

> A professional, modern, fully responsive travel website built with pure HTML5, CSS3, and JavaScript. No frameworks required.

---

## 📋 Project Overview

**Agency:** Book Your Vacations  
**Tagline:** Travel with Trust  
**Location:** Cyber Towers, Hitech City, Hyderabad – 500081  
**Phone:** +91 9492738273  
**Email:** info@bookyourvacations.in  

---

## 📁 Folder Structure

```
book-your-vacations/
├── index.html          → Home (video hero)
├── about.html          → About Us
├── packages.html       → Tour Packages
├── gallery.html        → Travel Gallery
├── contact.html        → Contact & Booking
├── success.html        → Booking Success
├── css/
│   ├── style.css       → Global styles, variables, utilities
│   ├── navbar.css      → Sticky navbar + mobile drawer
│   ├── hero.css        → Video hero section
│   ├── components.css  → All section/component styles
│   ├── animations.css  → Keyframes, scroll-reveal
│   └── responsive.css  → Media queries (mobile to desktop)
├── js/
│   ├── main.js         → Navbar, counters, mobile menu, scroll-to-top, FAQ
│   ├── packages.js     → Package filter + modal popups
│   ├── gallery.js      → Gallery filter + lightbox
│   ├── form.js         → Booking form validation
│   └── slider.js       → Testimonials carousel
└── README.md
```

---

## ✨ Features

### Design
- 🎬 Fullscreen auto-playing muted background video on homepage (like reference site)
- 🎨 Deep Navy + Gold + Cream premium color palette
- ✍️ Playfair Display (headings) + Inter (body) Google Fonts
- 💎 Glassmorphism elements (hero search bar)
- 🌟 Smooth animations and hover effects throughout

### Pages
| Page | Features |
|------|---------|
| Home | Video hero, destinations strip, featured packages, why-choose-us, stats, testimonials, newsletter |
| About | Company story, mission/vision/values, trust stats, company timeline, CTA |
| Packages | 9 destinations, filter by type/budget, view details modal |
| Gallery | 18 photos, category filter, lightbox with keyboard/swipe |
| Contact | Info cards, Google Maps embed, booking form with validation, FAQ accordion |
| Success | Confetti animation, success confirmation |

### JavaScript Features
- ✅ Sticky navbar (transparent → white on scroll)
- ✅ Mobile hamburger menu (slide-in drawer)
- ✅ Animated counters (scroll-triggered)
- ✅ Package category filter (All, Domestic, International, Budget, Premium)
- ✅ Package detail modals (full itinerary, inclusions, exclusions)
- ✅ Gallery lightbox (prev/next, keyboard arrows, touch swipe)
- ✅ Gallery category filter
- ✅ Booking form validation (real-time + on submit)
- ✅ Testimonials carousel (auto-play, swipe, dots)
- ✅ FAQ accordion
- ✅ Scroll-to-top button
- ✅ Confetti animation on success page

### SEO
- ✅ Unique title + meta description per page
- ✅ One `<h1>` per page with proper hierarchy
- ✅ Semantic HTML5 (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ✅ Alt text on all images
- ✅ Canonical URL tags
- ✅ ARIA labels for accessibility

### Responsive
- ✅ Mobile (320px+)
- ✅ Tablet (768px+)
- ✅ Laptop (1024px+)
- ✅ Desktop (1280px+)

---

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in any modern browser (Chrome, Firefox, Edge, Safari).

> **Note:** The hero video loads from Pexels CDN. An internet connection is required for the video and Unsplash images to load.

### Option 2: Local Development Server
```bash
# Using Python (built-in)
python -m http.server 8080
# Then open: http://localhost:8080

# Using Node.js (if installed)
npx serve .
# Then open: http://localhost:3000
```

---

## 🌐 Deployment

### Netlify
1. Drag and drop the entire `book-your-vacations/` folder to [netlify.com/drop](https://app.netlify.com/drop)
2. Your site is live instantly!

### GitHub Pages
1. Create a new GitHub repository
2. Push all files to the `main` branch
3. Go to Settings → Pages → Select branch `main` → Save
4. Your site will be at `https://yourusername.github.io/book-your-vacations/`

---

## 🛠️ Customisation

### Change Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --navy: #0A1628;    /* Primary dark color */
  --gold: #C9A84C;    /* Accent gold color  */
  --cream: #F8F4EE;   /* Background cream   */
}
```

### Change Hero Video
In `index.html`, replace the `<source src="...">` URL with any other `.mp4` video URL.

### Add/Edit Packages
In `js/packages.js`, add a new entry to the `packageData` object and add a corresponding card in `packages.html`.

### Update Contact Details
Search for `9492738273` and `bookyourvacations.in` across all HTML files to update contact info.

---

## 📱 Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 📄 License
This project was created for educational purposes (university assignment). All images are from Unsplash (royalty-free). Video footage from Pexels (royalty-free).

---

*Built with ❤️ for Book Your Vacations — Travel with Trust*
