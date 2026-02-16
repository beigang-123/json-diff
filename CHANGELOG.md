# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-16

### Added
- 🎉 Initial release of JSON Diff Tool
- 🚀 Fast JSON comparison with jsondiffpatch
- 🎨 Apple-style minimalist design
- 📊 Visual diff display with color coding (green for added, red for removed, yellow for modified)
- 🌍 Bilingual support (Chinese and English)
- 🌓 Dark/Light theme toggle
- 📱 PWA support for offline usage
- 📥 File upload support (100KB limit)
- 📋 One-click copy diff result
- 📥 Download diff as JSON file
- 📝 Real-time JSON validation
- 🎯 Diff statistics (added, removed, modified counts)
- 🔄 Swap JSON inputs
- 🗑️ Clear all inputs
- 📂 Load sample data for testing
- 🎨 Smooth animations and transitions
- 📱 Fully responsive design

### Fixed
- ✅ Fixed Chinese error messages and toast notifications
- ✅ Fixed diff statistics calculation to correctly identify added, removed, and modified fields
- ✅ Fixed language toggle to work across all components (singleton pattern)
- ✅ Fixed handling of single-element arrays in jsondiffpatch delta format
- ✅ Fixed color display for modified fields (yellow instead of red+green)

### Technical
- Built with Vue 3 + TypeScript + Vite
- Styled with Tailwind CSS
- Diff engine: jsondiffpatch
- Editor: Monaco Editor
- Deployed on Vercel

[1.0.0]: https://github.com/beigang-123/json-diff/releases/tag/v1.0.0
