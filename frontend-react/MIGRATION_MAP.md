# Legacy Frontend -> React Migration Map

Legacy source files in `../frontend/` remain untouched. Assets are imported via Vite alias `@legacy-assets` (`../frontend/assets`) with zero duplication.

## Page Mapping

| Route | React Page | Legacy HTML | Legacy CSS | Legacy JS | React Conversion Required |
| --- | --- | --- | --- | --- | --- |
| `/` | `src/pages/Home/HomePage.jsx` | `frontend/index.html` | `assets/css/home.css` | `assets/js/home.js`, `assets/js/home-2.js` | Controlled lead form opening WhatsApp (`getWhatsAppUrl`); testimonial carousel via `useState`/`useEffect` with reduced-motion & hover/focus pause. |
| `/work` | `src/pages/Work/WorkPage.jsx` | `frontend/workList.html` | Inline `<style>` in `workList.html` | Inline `<script>` in `workList.html` | Extract styles to `WorkPage.css`; replace DOM rendering with `.map()`; search & load-more via `useState`; links use `<Link to={/work/${slug}}>`. |
| `/work/:slug` | `src/pages/WorkDetail/WorkDetailPage.jsx` | `frontend/workDetail.html` | Inline `<style>` in `workDetail.html` | Inline `<script>` in `workDetail.html` | Info accordion via `useState` + `Escape` key effect; video overlay via `useRef` + `useState`; load case study by `slug` from API/CMS when ready. |
| `/insights` | `src/pages/Insights/InsightsPage.jsx` | `frontend/blog/index.html` | `assets/css/blog-listing.css` | `assets/js/blog-listing.js` | Category filter & search via `useState`/`useMemo`; recent item jump via `useRef` + `scrollIntoView`. |
| `/insights/:slug` | `src/pages/InsightDetail/InsightDetailPage.jsx` | `frontend/blog/foundation.html`, `identity.html`, `positioning.html` | `assets/css/blog-detail.css`, `assets/css/blog-detail-2.css` | `foundation.js`, `identity.js`, `positioning.js` | Single dynamic template; comments/votes hook (`useLocalStorage` until backend exists); `<dialog>` drawer via `useRef`; share actions; TOC active state via `IntersectionObserver` hook. |
| `/privacy-policy` | `src/pages/PrivacyPolicy/PrivacyPolicyPage.jsx` | `frontend/privacy-policy.html` | Shared styles | None | Direct JSX migration inside `MainLayout`. |
| `/about`, `/what-we-do`, `/careers`, `/contact` | Dedicated page folders | New routes | Page-specific `.css` | None | Ready for implementation. |
| `*` | `src/pages/NotFound/NotFoundPage.jsx` | N/A | `NotFoundPage.css` | None | Implemented. |

## Environment & Backend Notes
- `backend/` is currently empty.
- No API endpoints exist yet; `src/services/api.js` reads `VITE_API_BASE_URL` from `.env`.
- Lead form submits to WhatsApp (`VITE_WHATSAPP_NUMBER`); blog comments currently use `localStorage`.
