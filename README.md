# Fission - Hero Section + Navbar

A modern, responsive Hero Section and Navigation Bar built with React, Tailwind CSS, and Framer Motion.

## Features

- ✨ **Responsive Design** - Works seamlessly across all devices
- 🎨 **Modern Animations** - Smooth transitions and hover effects using Framer Motion
- 🚀 **Performance Optimized** - Built with Vite for fast development and builds
- 📱 **Mobile-First** - Responsive navigation with mobile menu
- 🎯 **Sticky Navbar** - Changes appearance on scroll with backdrop blur
- 🌈 **Gradient Backgrounds** - Beautiful gradient overlays and floating elements

## Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Vite** - Fast build tool and dev server

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fission
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

### GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to package.json scripts:
```json
"homepage": "https://yourusername.github.io/fission",
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Deploy:
```bash
npm run deploy
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component with sticky behavior
│   └── HeroSection.jsx     # Main hero section with animations
├── App.jsx                 # Main app component
├── main.jsx               # React entry point
└── index.css              # Global styles and Tailwind imports
```

## Key Features Implemented

### Navbar
- Sticky navigation that changes appearance on scroll
- Responsive mobile menu with smooth animations
- Hover effects on menu items
- Logo with hover scaling effect

### Hero Section
- Gradient background with floating animated elements
- Staggered text animations on load
- Interactive CTA buttons with hover effects
- Statistics section with hover animations
- Scroll indicator with infinite animation

## Customization

### Colors
Modify the gradient colors in `HeroSection.jsx`:
```jsx
bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900
```

### Animations
Adjust animation timing in Framer Motion variants:
```jsx
const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8 } }
}
```

### Typography
Update font settings in `tailwind.config.js`:
```js
fontFamily: {
  'sans': ['Inter', 'system-ui', 'sans-serif'],
}
```

## Performance Optimizations

- Lazy loading of components
- Optimized animations with `will-change` CSS property
- Minimal bundle size with tree shaking
- Efficient re-renders with React hooks

## Browser Support

- Chrome 88+
- Firefox 85+
- Safari 14+
- Edge 88+

## License

MIT License - feel free to use this project for your own purposes.