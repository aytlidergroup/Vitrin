# Product requirements

## Purpose and scope
Create one responsive company showcase page, not a multi-page store. Shawarma is the main subject; there are no prices, cart, checkout, ordering, or sales actions. The page keeps the previously requested Romanian/English language switch (Romanian default), light/dark modes, and original Liquid Glass-inspired appearance.

## Shawarma carousel
Present ten shawarma slots in a circular, swipeable carousel. The selected shawarma moves to the center and grows; neighboring covers remain visible at a smaller scale with a gentle blur and reduced opacity. Keep the carousel stage open and transparent, without a large panel behind the covers. Support touch swipe, mouse drag, keyboard arrows, next/previous controls, and direct selection of a visible side item. The supplied `shawarma-07.glb` is the initial 3D shawarma model, shown in front of the owner's real, illuminated rotisserie-cooker PNG. The shawarma rotates automatically and cannot be manually rotated by mouse or touch. Every slot can later receive a PNG cover or GLB model from the owner.

## Selected product information
After selecting a shawarma, show its details underneath in editable fields: display name, descriptive text, an oven/rotisserie flag, and oven/rotisserie notes that appear when that flag is enabled. Keep edits in this browser for the current prototype.

## Other meat products
Below the shawarma details, provide a horizontally swipeable cover-card strip for other meat products. Let the owner add any number of products, edit or remove them, write a name and description, and optionally add a PNG cover.

## Persistence and privacy
Store metadata in localStorage and uploaded binary assets in IndexedDB on the current browser/device only. Do not upload files to a server. This means edits and uploaded files are not automatically shared with other visitors or devices. No accounts, backend, database, or payments are part of this build.

## Accessibility and responsive behavior
Keep controls keyboard-accessible, provide accessible labels and visible focus styles, fit phones/tablets/desktops, and honor `prefers-reduced-motion`. Interface copy is Romanian and English only; owner-entered product names/descriptions may be in the owner's own language.
