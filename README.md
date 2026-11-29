# Sabzi Panda

Mobile-friendly vegetable ordering website for a limited local delivery area in Lahore, Pakistan.

## Features
- English-only customer storefront.
- Vegetables, salad ingredients, herbs and everyday cooking essentials commonly available in Pakistan.
- Shopping cart and WhatsApp order handoff.
- Admin price panel at `/admin.html`.
- Shared prices stored in Cloudflare D1 and served to every customer through `/api/prices`.

## One-time Cloudflare Pages setup
1. Create a Cloudflare D1 database named `sabzi-panda-prices`.
2. In the Cloudflare Pages project settings, add a D1 binding named **DB** and select that database.
3. Add a Pages secret named **ADMIN_PASSWORD**. Use a strong, unique password and keep it private.
4. In the D1 console, run the SQL in `schema.sql`.
5. Deploy the Pages project from this repository, then open `/admin.html` to set prices.

Until the D1 binding and secret are configured, the price panel and live prices will not work. Never put the admin password in website code or GitHub.

## Delivery area
The intended service area is a strict 2 km radius from the operator's home/base location. The exact base coordinates have not yet been provided/configured, so automatic address-level distance enforcement remains to be completed once that location is supplied. Do not treat all of Lahore as serviceable.
