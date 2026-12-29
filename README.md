# Cisca Makeovers

A feminine, mobile-first multi-page website concept for Cisca Makeovers.

## Files

- `index.html` — homepage
- `services.html` — Beauty Studio services and supplied prices
- `booking.html` — appointment diary interface demonstration
- `shop.html` — searchable catalogue of all 163 supplied products
- `academy.html` — training programmes and student resource information
- `lookbook.html` — filterable visual portfolio
- `about.html` — brand story
- `contact.html` — contact details
- `styles.css` — shared responsive design system
- `script.js` — shared navigation, rendering and page interactions
- `images.js` — central image directory for the entire website
- `images/` — place local image assets here when ready

## Run locally

Because the JavaScript uses ES modules, open the folder using a local development server rather than opening `index.html` directly.

For example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Replacing photographs

All image references are centralised in `images.js`. Replace the Unsplash URLs with local paths such as:

```js
homeHero: "./images/home-hero.webp"
```

Keep the existing property names. The pages use those keys to load images.

## Important implementation note

This is a front-end repository and design prototype. The booking interface validates selections locally and displays a sample appointment ticket. It does not create a real booking, check live availability, upload images to a server or process payment.

The shop displays all 163 supplied products as sold out with no prices, as requested. There is no cart or checkout because none of the catalogue products is currently available for purchase.

Before production, connect a secure backend and database for authentication, appointment availability, booking conflict protection, file uploads, payment verification and order management. Connect Paystack through server-side endpoints and verified webhooks. Do not store secret keys in browser JavaScript.

The product inventory and course availability are not fabricated. Course fees and dates remain unconfirmed.
