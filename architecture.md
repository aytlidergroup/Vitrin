# Architecture and visual direction

## Product
A one-page, client-side showcase for a shawarma and meat company. Romanian is the default interface language, with English available. It is not a store and has no commerce controls. The core interaction is a ten-slot circular shawarma coverflow with the selected item centered and largest, adjacent covers smaller and gently softened, and no large backdrop behind the floating covers. The supplied `shawarma-07.glb` auto-rotates without manual camera input in front of the user's real, illuminated rotisserie-cooker PNG. Under it, editable detail fields and a separate horizontally scrolling meat-product strip let the owner curate content.

## Architecture
- Vanilla HTML, CSS, and JavaScript, plus the pinned Google `<model-viewer>` web component for the supplied GLB; no framework, application server, or database.
- `index.html` is one semantic page with RO/EN controls, light/dark theme controls, the carousel, editable details, a product-strip editor dialog, and accessible status output.
- `styles.css` implements responsive Liquid Glass surfaces, coverflow transforms/blur, motion reduction, and both color schemes.
- `app.js` manages carousel selection and gestures, editable product metadata, local asset uploads (PNG and GLB), the secondary meat strip, language/theme state, and browser persistence.
- `assets/shawarma-07.glb` and `assets/rotisserie-cooker.png` are user-provided product assets. The selected GLB auto-rotates in front of the bundled real-cooker image. Additional user assets are saved as blobs to IndexedDB; editable copy is stored in localStorage. All owner edits remain local to that browser/device and are not shared between visitors.
- `manus-routes.json` exposes the single `/` route. The platform-managed Python HTTP server serves Preview on port 3000; static build copies the HTML, CSS, JS, route manifest, and bundled sample GLB into `dist/`.

## Visual direction
### Considered styles
- Editorial Liquid Glass shawarma coverflow — 0.88
- Classic butcher-shop chalkboard — 0.06
- High-contrast street-food poster — 0.06

### Chosen: Editorial Liquid Glass shawarma coverflow
- **Design Movement:** Original iOS-inspired Liquid Glass interpretation: translucent layered surfaces, blurred light, bright edge reflections, and tactile control capsules without copying system UI.
- **Core Principles:** make the selected shawarma unmistakably primary; keep neighboring covers present but atmospheric; make owner editing discoverable; preserve legibility across light and dark themes.
- **Color Philosophy:** warm ivory and smoked olive by day; deep charcoal-green and soft ivory at night; ember terracotta signals selection and the rotisserie motif.
- **Layout Paradigm:** a single-page editorial vertical flow: intro, large coverflow stage, selected item’s editable detail shelf, then a horizontal rail of other meat products.
- **Signature Elements:** central 3D shawarma rotating automatically in front of a photorealistic lit stainless rotisserie cooker, floating cover cards on an open stage, and sideways-peeking meat cards with glass rims.
- **Interaction Philosophy:** direct manipulation through tap, swipe, drag, and arrow controls; selection always resolves to the center; edits autosave locally with no commerce flow.
- **Animation:** eased 450–650 ms coverflow movement, restrained glass shimmer, no autoplay; honor reduced-motion preferences.
- **Typography System:** Manrope for interface copy and Cormorant Garamond for editorial display text.
- **Brand Essence:** a polished company showcase for shawarma and meat specialties; warm, crafted, confident.
- **Brand Voice:** concise, sensory, and free of unsupported product claims. Examples: “Shawarma, în centrul atenției.” / “Shawarma, in the spotlight.”
- **Wordmark & Logo:** small-caps VATRA wordmark with an ember line-mark; editable brand identity can be refined later.
- **Signature Brand Color:** restrained ember terracotta for active carousel state, oven/rotisserie labels, and focus.

## Runtime and persistence
The page uses native browser APIs. `localStorage` stores current language, theme, carousel selection and product metadata; IndexedDB stores user-added PNG/GLB blobs. The bundled example GLB is served locally from `/assets/shawarma-07.glb`. This prototype does not synchronize owner changes across devices or publish visitor-visible changes from a local edit session.
