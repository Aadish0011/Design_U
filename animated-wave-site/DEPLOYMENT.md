# Umang Atelier - Deployment Guide

This guide provides instructions on how to deploy the Umang Atelier interior design portfolio website.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Project Structure

- `src/`: Contains React components, styles, and assets.
- `src/App.jsx`: Main application structure and contact form logic.
- `src/styles/globals.css`: Dynamic CSS theme system (Light/Dark mode).
- `src/components/WaveHero.jsx`: Canvas-based interactive wave animation.
- `dist/`: Generated production build (after running `npm run build`).

## Local Development

To run the project locally:

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Production Build

To create a production-ready bundle:

```bash
npm run build
```

This will create a `dist/` folder containing the optimized HTML, CSS, and JavaScript files.

## Deployment Options

### 1. Netlify (Recommended)

Netlify is excellent for React projects.

**Option A: Manual Drag and Drop**
1. Run `npm run build`.
2. Drag the `dist/` folder onto the [Netlify Drop](https://app.netlify.com/drop) zone.

**Option B: GitHub Integration (Continuous Deployment)**
1. Push your code to a GitHub repository.
2. Connect the repository to Netlify.
3. Use the following build settings:
   - **Build Command:** `npm run build`
   - **Publish directory:** `dist/`

### 2. Vercel

Vercel is the creators of Next.js and has excellent support for Vite/React projects.

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project root and follow the prompts.
3. Vercel will automatically detect the Vite configuration.

### 3. GitHub Pages

To deploy to GitHub Pages:

1. Install the `gh-pages` package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Add the following to your `package.json`:
   ```json
   "homepage": "https://your-username.github.io/your-repo-name",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run `npm run deploy`.

## Implementation Details

### WhatsApp Integration
The contact form is configured to send details directly to Umang Sharma's WhatsApp:
- **Number:** +91 89507 99318
- **Logic:** The `handleFormSubmit` function in `App.jsx` gathers the name, email, and project essence, formats them into a message, and opens the WhatsApp API link.

### Theming System
The website features a physical **Hanging Lamp** toggle that switches between:
- **Dark Mode:** Deep cocoa and amber tones.
- **Light Mode:** High-contrast bone-white and espresso tones.
- Values are managed via CSS Variables in `src/styles/globals.css`.

---
© 2024 Umang Atelier. All rights reserved.
