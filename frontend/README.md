# BrandShaala frontend

Static HTML, CSS and vanilla JavaScript. No npm install or build required.

## Preview
From the frontend directory run `python -m http.server 8000` and open http://localhost:8000/.

## Deploy
Upload the contents of frontend (not the parent ZIP) to your static hosting document root, or set the publish directory to frontend. For Netlify drag-and-drop, select the extracted frontend folder. For cPanel upload the contents to public_html. No build command is needed. Keep directory structure intact. Use HTTPS for sharing and clipboard features.

## Source mapping
- index.html: uploaded BrandShaala_Homepage_Updated.html
- blog/index.html: uploaded brandshala blog recent
- blog/identity.html: uploaded brandshala blog detail
- blog/foundation.html and blog/positioning.html: existing project refined detail pages 1 and 2, included to resolve the listing and related article links.

Original layout, copy, inline SVG and interactions retained. Embedded image bytes extracted without conversion, duplicates shared. CSS and JS moved into assets; internal navigation paths updated.

## Before public launch
Comments/votes use localStorage only, not a shared database. Enquiry form opens WhatsApp; it does not save leads or calculate a diagnostic score. Verify contact information, draft articles, reading times, publication dates and testimonial placeholders before publishing. Backend, authentication, moderation and analytics are not included. Local links and JS syntax checked; browser interaction/visual QA not performed.
