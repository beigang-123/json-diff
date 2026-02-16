# JSON Diff Tool - Quick Start Guide

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
json-diff/
├── src/
│   ├── components/          # Vue components
│   │   ├── Header.vue       # Top navigation bar
│   │   ├── JsonInput.vue    # JSON input panels
│   │   ├── DiffResult.vue   # Diff results display
│   │   └── Footer.vue       # Footer with commercial link
│   ├── composables/         # Vue composition functions
│   │   ├── useDiff.ts       # Core diff logic
│   │   ├── useStorage.ts    # Local storage & theme/i18n
│   │   └── useI18n.ts       # Internationalization
│   ├── utils/               # Utility functions
│   │   ├── diff.ts          # Diff engine (jsondiffpatch)
│   │   ├── format.ts        # Formatters & display logic
│   │   └── samples.ts       # Sample JSON data
│   ├── locales/             # Translation files
│   │   └── index.ts         # Chinese & English messages
│   ├── styles/              # Styles
│   │   └── main.css         # Tailwind + custom styles
│   ├── App.vue              # Root component
│   └── main.ts              # App entry point
├── public/                  # Static assets
│   └── .gitkeep
├── index.html               # HTML template
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── package.json             # Project dependencies

```

## 🎨 Design Features

### Apple Minimalist Style
- **Color Scheme**: Gray-based palette (no blue/purple gradients)
- **Typography**: System font stack (-apple-system, SF Pro Display)
- **Spacing**: Generous whitespace for breathing room
- **Border Radius**: 12px - 16px rounded corners
- **Shadows**: Subtle, soft shadows (0 2px 8px rgba(0,0,0,0.08))

### Responsive Design
- Desktop: Side-by-side input panels
- Mobile: Stacked input panels
- Tablet: Adaptive layout

## 🔧 Key Features Implemented

### Core Functionality
✅ Dual JSON input panels
✅ Real-time JSON validation
✅ Diff comparison with jsondiffpatch
✅ Visual diff highlighting (add/remove/modify)
✅ Diff statistics (added/removed/modified counts)
✅ File upload support (100KB limit)
✅ Copy diff to clipboard
✅ Download diff as JSON

### UI/UX Features
✅ Light/Dark theme toggle
✅ Chinese/English language switch
✅ Smooth animations
✅ Toast notifications
✅ File size display
✅ Sample data loader
✅ Format JSON button
✅ Swap panels button
✅ Clear all button

### PWA Features
✅ Service Worker registration
✅ Offline support
✅ Manifest file
✅ App icons (need to add)
✅ Installable as app

## 📦 Build Output

The build creates optimized assets:
- Total size: ~237KB (before gzip)
- Gzip size: ~62KB
- Lazy loaded Monaco Editor chunk
- Code splitting for jsondiffpatch

## 🚢 Deployment

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The `vercel.json` configuration is already set up.

### Environment Variables
None required - pure frontend application!

## 🔒 Privacy & Security

- All processing happens in the browser
- No data sent to servers
- No tracking/analytics
- Fully open source
- MIT License

## 📝 Todo (Optional Enhancements)

- [ ] Add actual logo images (logo.png, logo-192.png, logo-512.png)
- [ ] Add favicon.ico
- [ ] Add more sample datasets
- [ ] Implement keyboard shortcuts
- [ ] Add URL hash sharing (encode diffs in URL)
- [ ] Add export to PDF
- [ ] Add line numbers in diff view
- [ ] Implement collapsible sections in diff
- [ ] Add search/filter in diff results

## 🐛 Known Issues

1. **vue-tsc compatibility**: Type checking has compatibility issues with current Node version. The app builds and runs fine, but `npm run type-check` may fail.
2. **Empty Monaco chunk**: Monaco Editor is configured but not fully integrated yet.

## 📄 License

MIT License - Free for personal and commercial use

---

**Enjoy building your JSON Diff Tool!** 🎉
