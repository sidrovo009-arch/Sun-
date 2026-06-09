<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# 🌻 Sun - A Special Project

This is a beautiful React + TypeScript + Vite + Tailwind CSS web application.

View your app in AI Studio: https://ai.studio/apps/dcc07fd1-987a-4ba5-a0af-f808e75e719c

## Prerequisites

- **Node.js** 18 or higher
- **npm** or **yarn**

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables by creating `.env.local` (copy from `.env.example`):
```bash
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

3. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key

## Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Linting

Check TypeScript types:
```bash
npm run lint
```

## Project Structure

```
├── src/
│   ├── main.tsx          # React entry point
│   ├── App.tsx           # Main App component
│   ├── App.css           # App styles
│   └── index.css         # Global styles
├── index.html            # HTML template
├── vite.config.ts        # Vite configuration
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── package.json          # Project dependencies
```

## Technologies

- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite 6** - Lightning fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Firebase** - Backend services
- **Google Generative AI** - AI integration
- **Lucide React** - Icon library
- **Motion** - Animation library

## Features

✨ Beautiful sunflower-themed UI
⚡ Lightning-fast Vite development
🎨 Tailwind CSS styling
🔥 Firebase integration
🤖 Google Generative AI support
📱 Responsive design
🎬 Smooth animations with Motion

## License

MIT
