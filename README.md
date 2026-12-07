# A Letter From My Heart

An interactive keepsake built with Vue 3, Vue Router, and Vite. Open the wax-sealed envelope, read six chapters, flip the memory cards, and listen to the optional synthesized music box.

## Local development

Use Node.js 22.12+ and npm. Run `npm ci` to install the locked dependencies, then `npm run dev` to start the development server.

Run `npm run build` to create the production site in `dist/`. Use `npm run preview` to serve that build locally.

## Structure

- `src/views/` contains the envelope and continuous reader.
- `src/chapters/` contains the original letter and chapter content.
- `src/components/` contains shared artwork, navigation, and interactive cards.
- `src/data/` holds the chapter index and memory-card records.
- `src/state/music.js` manages playback across navigation using Vue reactivity and the Web Audio API.
- `images/` contains the original photographs and icon. Vite bundles them for production.

Chapter links such as `/#/read/moments` work on static hosting and survive refreshes. Reading progress follows scrolling, and reduced-motion preferences skip the envelope animation.
