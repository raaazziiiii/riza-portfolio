# Avram Riza Deen: Portfolio (MERN)

MongoDB + Express + React (Vite) + Node.

## 1. One-time setup
1. Install Node.js 18+ (nodejs.org).
2. Get a MongoDB: either install MongoDB Community locally, or make a free cluster on MongoDB Atlas and copy its connection string.
3. Open PowerShell in this project folder (`portfolio`, the folder containing this `package.json`) and run `npm run setup`.
4. Put your MongoDB connection string in `server/.env` as `MONGO_URI=...`.
5. Only when setting up an empty database, run `npm run seed` from this same project folder. Seeding resets and recreates the portfolio collections.
6. Start both the API and website from this project folder with `npm run dev`.
7. Open http://localhost:5173.

If you prefer separate terminals, run `npm run dev --prefix server` in one and `npm run dev --prefix client` in the other; both commands must be run from the project folder. Running Vite from `client` alone starts only the website, so API requests fail unless the server is also running. If the server exits with a MongoDB connection error, check `server/.env` and make sure MongoDB is reachable. Do not run `npm run seed` from `client` or `server`; the seed command is defined at the project root and resets its collections.

## 2. Portfolio images and content
The uploaded project images are already in `client/public/images`. Their mapping, project descriptions, and display order are maintained in `shared/portfolio-content.mjs`, which is used by both the client and the seed script. Update that catalog when adding or correcting portfolio projects.

The profile portrait is served from `client/public/images/IMG_2765.PNG`.
The profile displays the current Jalan Design role and updated skills (D5 Renderer and Twinmotion); these display updates are shared by the client and seed data in `shared/profile-updates.mjs`.
The 27 aerial scenes appear in the **Concept Design (Oman)** project as a compact, horizontally browsable gallery. The gallery is collapsed until opened, and thumbnails can be viewed in the image lightbox. Optimized WebP files are served from `client/public/images/scene/`; the original full-resolution PNGs are preserved in `client/source-assets/scene/` so they are not included in production builds.
The **U Capital** commercial project includes seven optimized office renders in the same irregular gallery style under `client/public/images/u-capital/`. Its original PNGs are preserved in `client/source-assets/u-capital/`.
Exterior Design (Bahrain) is one expandable project card with four villa groups, each keeping its renderings beside its own floor plans. The additional-development renderings are in a separate residential **Sarooj Oasis** project card, listed first among residential work, followed by Bahrain and Mangalore. **Bimmah Sinkhole Concept** has its own exterior project card and a 10-image scene gallery. The selected optimized WebP images are under `client/public/images/scene-two/`; all original uploads are preserved in the ignored `client/source-assets/scene-two/` folder. **Al Shati Plaza** is a commercial project in Oman, and **Fun Zone** is in Marsa Ajman. Their optimized WebP images are under `client/public/images/al-shati-plaza/` and `client/public/images/fun-zone/`; original uploads are preserved in ignored `client/source-assets/` folders.

The dark theme uses an espresso background and surface with cream headings (`#F2E6D0`), beige body text (`#CDBBA3`), and butter highlights (`#E9D08F`), alongside the clay accents. These text colors are defined by `--cream`, `--beige`, and `--butter` at the top of `client/src/styles.css`. Plan drawings keep a white background in both themes for legibility.
The light theme uses cream-paper surfaces (`#EFE5D3` / `#F5EDE0`), maroon ink (`#3A1F22`), muted maroon text (`#6B4F4C`), and gold list-number accents (`#A67C1E`). Light-mode overrides are grouped at the bottom of `client/src/styles.css`; the dark theme is unchanged.
The opening screen zooms the cover name out from oversized text to a screen-fitting size, holds it centered for 0.6 seconds, then animates it into place over a Poiret One intro-art background. The animated name starts burgundy in light mode and cream in dark mode, then transitions to the cream cover-title color as it settles beneath “PORTFOLIO.” A gold ring draws itself around a circle, the horizon line draws across, and the ring drifts gently. It can be skipped by clicking the overlay and is automatically omitted for visitors who prefer reduced motion. The intro uses a deep burgundy (`#2B1A1C`) background in dark mode. Switching themes replays the name intro before revealing the floor plan. Intro timing lives in `client/src/components/Intro.jsx`; the artwork is in `client/src/components/IntroArt.jsx` and `client/src/components/IntroArt.css`.
The cover background is an SVG room-plan drawing without a square grid. Its lines begin drawing only after the name has finished moving beneath “PORTFOLIO” and take several seconds to complete; the layout lives in `client/src/components/FloorPlanBackground.jsx` and `client/src/components/FloorPlanBackground.css`. Colors follow the active theme, and the drawing is immediately visible for reduced-motion preferences.
The cover shows “PORTFOLIO”, the designer’s name, and the profession in that order. The title and name use Poiret One in matching cream text and the name is slightly larger; fine bars remain over the title’s O characters. Other text retains its existing fonts. Internal section links use smooth scrolling unless the visitor has reduced motion enabled, in which case scrolling is immediate.
The dashed cursor effect has been removed. The cover, profile, project cards, expanded project panels, galleries, and virtual-tour cards use theme-aware frosted-glass styling with cursor-tracked highlights. Text gently enlarges on hover except for profile copy and project description paragraphs; the profile name and photo enlarge on hover. These effects honor reduced-motion preferences; touch layouts use a brief press effect instead. Phones use a compact theme control and slide-in section menu, with single-column project galleries. The name intro and floor-plan drawing remain enabled on phones unless reduced motion is requested.

`npm run seed` still resets and recreates the MongoDB project and profile collections, so run it only against the intended database. The site uses the shared project catalog directly and does not need a database reseed to display project changes.

## 3. Adding projects
Add a project to `shared/portfolio-content.mjs` with its category, order, page number, description, hero, renders, and drawings. The site reads the project catalog directly.
To synchronize project records in MongoDB for API consumers, run `npm run seed` only after confirming the configured database target.
Or add a project live with the API (needs ADMIN_KEY from `.env`):
curl -X POST http://localhost:5000/api/projects -H "Content-Type: application/json" -H "x-admin-key: YOUR_KEY" -d '{...project json...}'

## 4. Kuula 360° virtual tours
The five tours are listed in `shared/portfolio-content.mjs` under `VIRTUAL_TOURS`. Each appears as a card in the **360° Virtual Tours** section. Poster images are stored in `client/public/images/tours/`. Selecting a card loads the Kuula viewer in-place in a 16:9 iframe; closing it unloads the viewer. No database seed is required.

The website does not navigate away, but the interactive 360° content is still delivered by Kuula. The tour must be public or unlisted and allow embedding. To host a tour independently of Kuula, export the equirectangular panorama files and use a self-hosted viewer such as Pannellum or Marzipano; Kuula collection links alone cannot be converted into a self-hosted tour.

## 5. Going live
`npm run build` then `npm start` serves site + API from one server on port 5000.
Deploy that to Render or Railway (free tiers), with MongoDB Atlas as the database. Set MONGO_URI and ADMIN_KEY as environment variables there.
