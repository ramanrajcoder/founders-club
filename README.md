# THE FOUNDERS CLUB — Website

React + Vite implementation of the Google Stitch design.

## Run

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build: `npm run build`, then `npm run preview`. The output is in `dist/`.

The site uses clean URLs, so the host must serve `index.html` for unknown paths
(an "SPA rewrite"); `vercel.json` does this on Vercel. It also expects to be served from the domain root.

## Pages

| Route          | Stitch screen                    |
| -------------- | -------------------------------- |
| `/`            | Landing page                     |
| `/experiences` | Exclusive experiences and booking |
| `/apply`       | Membership application           |

## Structure

```
src/
  components/   header, footer, dialogs, form field
  sections/     landing page sections, in page order
  pages/        one file per route
  data/         experiences, membership circles, demonstration community content
  services/     api.js (backend integration point)
  utils/        form validation
  styles/       plain CSS; design tokens are at the top of base.css
  assets/       images from the design, converted to WebP
```

## Demonstration mode and backend integration

By default **nothing is transmitted or stored**, and the forms say so. To connect a
backend, copy `.env.example` to `.env` and set `VITE_API_URL`. The site then sends:

- `POST {VITE_API_URL}/applications` — membership application (JSON)
- `POST {VITE_API_URL}/reservations` — seat request (JSON)

A 2xx response shows the sent state; anything else shows an error and keeps the input.
The server must repeat all validation and allow the site's origin (CORS).

Not yet connected: member login (`components/Dialogs.jsx`), concierge contact,
social and legal links. The community portal, people, gatherings, member ID and QR
code are fictional illustrations; the QR code is not scannable.

## Changes from the Stitch export

- Success messages that claimed data was received now state that it was not.
- The landing page's short application pop-up is replaced by the full `/apply` page.
- A phone number field was added to the application, and "Perspective & Intent" is labelled "Short Introduction".
- Lucide icons replace Material Symbols; fonts are bundled instead of loaded from Google.
- The desktop menu appears from 1280px wide; narrower screens use the drawer.

## Before launch

- Confirm the experience details, seat counts, salon cities and card features are accurate.
- Publish privacy and terms pages before collecting applications.
- Supply a larger hero photograph (the design's is 1376px wide and softens on large screens).
