# Landing 3 Themes - Design System

A comprehensive design system with **3 stunning themes**, fluid typography, and **7 production-ready components**. Switch themes instantly and watch your entire interface transform.

![Design System Preview](https://via.placeholder.com/1200x600/1a2332/2d8b8b?text=3+Theme+Design+System)

## 🎨 Themes

### 1. Ocean Depths
Professional teal/navy palette perfect for corporate, financial, and trust-building content.
- Primary: `#1a2332`
- Accent: `#2d8b8b`
- Secondary: `#a8dadc`

### 2. Sunset Boulevard
Warm coral/orange tones ideal for creative brands, marketing, and lifestyle content.
- Primary: `#264653`
- Accent: `#e76f51`
- Secondary: `#f4a261`

### 3. Tech Innovation
Dark mode with electric blue accents for tech startups, software, and digital innovation.
- Primary: `#1e1e1e`
- Accent: `#0066ff`
- Secondary: `#00ffff`

## 🧩 Components

| Component | Description |
|-----------|-------------|
| **Header** | Fixed navigation with logo, nav links, CTA button, and mobile menu |
| **Hero Banner** | Full-viewport section with image overlay, title, description, and dual CTAs |
| **Cards** | Grid layout with image, badge, category, title, description, and footer |
| **Columns** | 12-column grid with reversible layout and feature lists |
| **Accordion** | Expandable FAQ sections with smooth CSS animations |
| **Teaser** | Promotional CTA banner with pattern background |
| **Footer** | Multi-column with brand info, navigation, social links, and legal |

## 📐 Design Foundation

### Typography Scale (Fluid)
```css
--font-size-xs:  clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)   /* 12-14px */
--font-size-sm:  clamp(0.875rem, 0.8rem + 0.35vw, 1rem)      /* 14-16px */
--font-size-base: clamp(1rem, 0.925rem + 0.4vw, 1.125rem)    /* 16-18px */
--font-size-lg:  clamp(1.125rem, 1rem + 0.6vw, 1.25rem)      /* 18-20px */
--font-size-xl:  clamp(1.25rem, 1.1rem + 0.75vw, 1.5rem)     /* 20-24px */
--font-size-2xl: clamp(1.5rem, 1.25rem + 1.25vw, 2rem)       /* 24-32px */
--font-size-3xl: clamp(1.875rem, 1.5rem + 1.875vw, 2.5rem)   /* 30-40px */
--font-size-4xl: clamp(2.25rem, 1.75rem + 2.5vw, 3rem)       /* 36-48px */
--font-size-5xl: clamp(3rem, 2.25rem + 3.75vw, 4rem)         /* 48-64px */
```

### Spacing System (8px base)
```css
--space-1:  0.25rem   /* 4px */
--space-2:  0.5rem    /* 8px */
--space-3:  0.75rem   /* 12px */
--space-4:  1rem      /* 16px */
--space-6:  1.5rem    /* 24px */
--space-8:  2rem      /* 32px */
--space-12: 3rem      /* 48px */
--space-16: 4rem      /* 64px */
--space-24: 6rem      /* 96px */
```

### Border Radius
```css
--radius-sm:   0.25rem  /* 4px */
--radius-md:   0.5rem   /* 8px */
--radius-lg:   0.75rem  /* 12px */
--radius-xl:   1rem     /* 16px */
--radius-2xl:  1.5rem   /* 24px */
--radius-full: 9999px
```

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/anthropics/landing3themes.git
cd landing3themes
```

### 2. Open in browser
Simply open `index.html` in your browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

### 3. Switch themes
Change the `data-theme` attribute on the `<html>` element:
```html
<!-- Ocean Depths (default) -->
<html data-theme="ocean-depths">

<!-- Sunset Boulevard -->
<html data-theme="sunset-boulevard">

<!-- Tech Innovation -->
<html data-theme="tech-innovation">
```

Or use the built-in theme switcher in the top-right corner!

## 📁 File Structure

```
landing3themes/
├── index.html              # Main landing page
├── css/
│   ├── design-tokens.css   # CSS variables, themes, typography, spacing
│   └── components.css      # All 7 component styles
├── js/
│   └── main.js             # Theme switcher, accordion, mobile menu
└── README.md
```

## 🎯 Features

- ✅ **3 Premium Themes** - Instantly switchable via data attribute
- ✅ **7 Production-Ready Components** - Fully styled and responsive
- ✅ **Fluid Typography** - Scales smoothly using `clamp()`
- ✅ **8px Spacing System** - Consistent vertical rhythm
- ✅ **CSS Custom Properties** - Easy customization
- ✅ **Mobile-First** - Responsive from 320px to 4K
- ✅ **Accessible** - WCAG 2.1 AA compliant colors
- ✅ **No Build Tools** - Pure HTML, CSS, and vanilla JS
- ✅ **Lightweight** - ~35KB total (unminified)

## 🛠 Customization

### Creating a New Theme

Add a new theme block in `css/design-tokens.css`:

```css
[data-theme="your-theme"] {
  --color-primary: #your-color;
  --color-primary-light: #lighter;
  --color-primary-dark: #darker;
  --color-accent: #accent;
  --color-accent-light: #accent-light;
  --color-accent-dark: #accent-dark;
  --color-secondary: #secondary;
  --color-background: #background;
  --color-background-alt: #alt-background;
  --color-surface: #surface;
  --color-text: #text;
  --color-text-muted: #muted;
  --color-text-inverse: #inverse;
  --color-border: #border;
  --color-border-light: #border-light;
  
  /* Gradients */
  --gradient-primary: linear-gradient(...);
  --gradient-accent: linear-gradient(...);
  --gradient-hero: linear-gradient(...);
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(...);
  --shadow-md: 0 4px 6px rgba(...);
  --shadow-lg: 0 10px 25px rgba(...);
  --shadow-xl: 0 20px 50px rgba(...);
}
```

### Overriding Tokens

Override any token in your own stylesheet:

```css
:root {
  --font-family-heading: 'Your Font', sans-serif;
  --radius-lg: 1rem;
}
```

## 📱 Browser Support

- Chrome 88+
- Firefox 78+
- Safari 14+
- Edge 88+

## 📄 License

MIT License - free for personal and commercial use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using modern CSS and vanilla JavaScript.
