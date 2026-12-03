# Hiver Aircon website redesign

Static, dependency-free redesign of hiver.co.in (HTML + CSS + vanilla JS). No build step.

## Structure
- `index.html` page shell
- `css/styles.css` styles and animations
- `js/data.js` all content (products, services, images, contacts), edit here
- `js/app.js` hash router, pages, animations, finder, lightbox, enquiry form
- `images/` photos downloaded from hiver.co.in

## Run locally
Open `index.html`, or serve the folder: `python -m http.server 8000`

## Deploy on GitHub Pages
Push to GitHub, then Settings > Pages > Deploy from branch > `main` / root.

## Notes
- Enquiry form opens the visitor's email app (mailto) addressed to sales@hiver.co.in. Swap in a form service (Formspree, Netlify Forms) or your PHP endpoint for server-side delivery.
- Animations respect `prefers-reduced-motion`.
- Text and images belong to Hiver Aircon Pvt. Ltd.
