# ZAYTOONA — extra virgin olive oil from Siwa

A bilingual, Arabic-first static storefront for a fictional olive-oil brand. Plain HTML, CSS and JavaScript: no framework, no build step, no backend. It is here as an open reference for Arabic-first product pages and an order flow that shows the real total before payment.

**Live demo:** https://zaytoona-demo.vercel.app

![Home page, Arabic](https://github.com/user-attachments/assets/09dfc803-69fd-440d-a0ce-d07c85e76a56)

## What it does

- **Arabic first, RTL throughout.** Every page is written in Egyptian Arabic with `dir="rtl"`, then mirrored into English. The AR/EN switch swaps the block, the document direction and the font stack in place, without a reload.
- **A home page built as five questions** in the order a buyer asks them: where the oil comes from, why this batch is good, what makes it different from the shelf, what it costs, and how to order.
- **Batch traceability.** Every pressing has a number (`Z-26/11/07`), a harvest date, a pressing date, an acidity figure and a lab report. The same number appears on the product page, in the order summary and on the confirmation screen.
- **A page per product.** Four packs, each with its own URL and a deep link into the order flow: `bottle-250.html`, `bottle-500.html`, `bottle-750.html`, `gift-box.html`.
- **An order page that does the arithmetic.** Pick a pack and a country and it calculates the total, the shipping and the delivery estimate in EGP, SAR, AED or KWD before payment. `order.html?pack=750` opens with that pack already selected.
- **A confirmation screen** with the order number, the batch number and the total.
- **The plumbing a public site needs:** a custom `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, canonical URLs and Open Graph tags on every page.
- **Small page weight.** No framework, no build step and no JavaScript libraries: the whole site is one CSS file and one 1.3 KB script.
- **No analytics and no cookies.** The demo order lives in the page, nothing is sent anywhere.

## Screenshots

| Home, Arabic | Home, English | Order page |
| --- | --- | --- |
| ![Arabic home](https://github.com/user-attachments/assets/09dfc803-69fd-440d-a0ce-d07c85e76a56) | ![English home](https://github.com/user-attachments/assets/74981c3b-9ffd-4211-9d4d-5a175b2c55a4) | ![Order page](https://github.com/user-attachments/assets/11f71455-ca1d-4024-aedd-395ebc7a1c8d) |

## Run it locally

The pages link to each other and the order flow reads a query string, so serve the folder instead of opening the file directly:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/. Any static server works: `npx serve`, nginx, GitHub Pages, Vercel.

## Structure

```
404.html                 custom not-found page
analysis-Z-26-11-07.pdf  the batch analysis card linked from the home page
app.js                   language switch and the batch dialog
assets/                  hero.png, grove.png
bottle-250.html          product page, 250 ml
bottle-500.html          product page, 500 ml
bottle-750.html          product page, 750 ml
gift-box.html            product page, gift box
index.html               home page, Arabic and English blocks
og-image.png             social preview card, 1200x630
order.html               order flow: pack, quantity, country, shipping, total
robots.txt               crawl rules and sitemap pointer
sitemap.xml              the six indexable URLs
styles.css               design tokens and every component style
favicon.svg              mark
```

## Design notes

- Colour and type tokens sit at the top of `styles.css`: paper, olive, copper and grass, with one type scale shared by Arabic and Latin.
- Arabic sets in Alexandria and IBM Plex Sans Arabic, English in Inter, both from Google Fonts.
- Prices live in one `PRICES` map in `order.html`, keyed by country and pack, so adding a market or changing a price is a one-line edit.
- The layout is two-column from 820 px up and single column below it.

## This is a demo

ZAYTOONA is a fictional brand. The farm, the grove, the batch, the laboratory and every number on the site are invented for a design portfolio. Every page carries a demo strip, and the analysis PDF is watermarked `SPECIMEN`. Nothing here is a real product, and no order is ever sent.

The two photographs in `assets/` are generated images made for this demo, not photographs of a real product.

## Licence

MIT, see [LICENSE](LICENSE). The generated images in `assets/` ship under the same licence. The fonts are served by Google Fonts under the SIL Open Font License.

## Author

Youssef Habshi — [habshi.vercel.app](https://habshi.vercel.app) · Instagram [@habshidev](https://instagram.com/habshidev)
