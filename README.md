## Fission — Hero Section + Navbar

A modern, responsive Hero Section and Navigation Bar built with React, Tailwind CSS, and Framer Motion.

- **Repo**: [`AdharshKokkula/Fission-Hero-Section`](https://github.com/AdharshKokkula/Fission-Hero-Section)
- **Live Demo**: [`fission-hero-section.vercel.app`](https://fission-hero-section.vercel.app)

A modern, responsive Hero Section and Navigation Bar built with React, Tailwind CSS, and Framer Motion.

## Features

- ✨ **Responsive Design** - Works seamlessly across all devices
- 🎨 **Modern Animations** - Smooth transitions and hover effects using Framer Motion
- 🚀 **Performance Optimized** - Built with Vite for fast development and builds
- 📱 **Mobile-First** - Responsive navigation with mobile menu
- 🎯 **Sticky Navbar** - Changes appearance on scroll with backdrop blur
- 🌈 **Gradient Backgrounds** - Beautiful gradient overlays and floating elements

### Tech Stack

- React 18
- GSAP
- Tailwind CSS
- Framer Motion
- Vite

## Quick Start

### Prerequisites

- Node.js 16+
- npm or yarn

### Install & Run

```bash
git clone https://github.com/AdharshKokkula/Fission-Hero-Section.git
cd Fission-Hero-Section
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation with mobile menu
│   └── HeroSection.jsx     # Main hero with animations
├── App.jsx                 # Main app component
├── main.jsx                # React entry point
└── index.css               # Global styles and Tailwind imports
```

## Key UX

- Navbar with scroll-based styling and hover interactions
- Animated hero copy, CTAs, and stats
- Subtle floating gradients and scroll indicator

## Customization

### Colors (in `HeroSection.jsx`)

```jsx
bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900
```

### Animation timings (Framer Motion variants)

```jsx
const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8 } },
};
```

### Typography (`tailwind.config.js`)

```js
fontFamily: {
  sans: ['Inter', 'system-ui', 'sans-serif'],
}
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview built app

## Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

### GitHub Pages

```bash
npm install --save-dev gh-pages
```

Add to `package.json` scripts:

```json
"homepage": "https://AdharshKokkula.github.io/Fission-Hero-Section",
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

Then deploy:

```bash
npm run deploy
```

## Performance Notes

- Lazy component loading
- Use `will-change` where relevant for smoother animations
- Small bundles via Vite and tree-shaking

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License

MIT — feel free to use for your own projects.
