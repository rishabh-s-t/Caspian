# Image and icon addresses

Put each file at exactly this address (same folder, same name, lowercase). The site uses it automatically; until then it shows the placeholder.
On github.com: open the folder → **Add file → Upload files** → drag the file in → **Commit**. The live site updates about a minute later.
Run `npm run assets` to see which files are still missing.

**Formats:** photos `.jpg` (about 1600 px wide, under 400 KB). Icons `.svg`, 24×24 viewBox, single colour using `currentColor`. Brand logos `.svg` (or rename the address in index.html if you only have PNG).

## Logo and brand — `public/assets/brand/`
| File | What | Size |
|---|---|---|
| `wordmark-header.png` | Wordmark **without** "Problem Solved", navy text, transparent background (header) | ≥ 1200 px wide |
| `wordmark-light.png` | Full wordmark, navy text (already in place — replace with your official file) | ≥ 1200 px wide |
| `wordmark-dark.png` | Full wordmark, white text, for the dark footer (already in place) | ≥ 1200 px wide |
| `logomark.svg` | Logo mark only (already in place) | — |
| `og.jpg` | Share image shown on WhatsApp / social links | 1200 × 630 |
| `icon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png` | Browser-tab and phone icons (made from your logomark) | 32, 180, 512 |

Also `public/favicon.ico` (browser tab icon, made from the logomark).

## Home page — `public/assets/home/`
| File | What | Shape |
|---|---|---|
| `hero.jpg` | Main photo: a copier in a real office or school | 4:3 |
| `refurbished.jpg` | Machine being serviced in the workshop | 16:9 |
| `new.jpg` | New machine in or next to its box | 16:9 |
| `buy.jpg` | Handover or installation at a client | 16:9 |
| `subscribe.jpg` | Machine in daily use at a school / hotel front office | 16:9 |

## About / trust — `public/assets/about/`
| File | What | Shape |
|---|---|---|
| `team.jpg` | Your father / the team | 4:3 |
| `workshop.jpg` | Workshop with machines being refurbished | 4:3 |
| `stock.jpg` | Toner and spares on shelves | 4:3 |
| `shopfront.jpg` | Shop front with signboard | 4:3 |

## Category tiles — `public/assets/categories/` (Shop by category page)
`copiers.jpg` · `printers.jpg` · `refurbished.jpg` · `brand-new.jpg` · `black-white.jpg` · `colour.jpg` · `toner-spares.jpg` · `subscriptions.jpg` · `repair-amc.jpg` (16:10)

## Brand logos — `public/assets/brands/`
`canon.svg` · `konica-minolta.svg` · `kyocera.svg` (single colour, from each brand's official media page)

## Icons — `public/assets/icons/`
| File | Where it shows |
|---|---|
| `menu.svg` | Phone menu button |
| `search.svg` | Search button in the header |
| `chevron-down.svg` | Arrow next to Shop By Category |
| `categories.svg` | Bottom bar: Categories |
| `close.svg` | Close button in the phone menu |
| `inquiry.svg` | Inquiry list (header and bottom bar) |
| `home.svg` | Bottom bar: Home |
| `machines.svg` | Bottom bar: Machines |
| `whatsapp.svg` | Every WhatsApp button (official logo) |
| `arrow-right.svg` | Industries list arrows |
| `school.svg`, `legal.svg`, `shop.svg`, `office.svg`, `hotel.svg` | Industries list |

## Machine photos — `public/assets/machines/<machine-id>/`
Each machine has its own folder. Photo `1.jpg` is the card photo, so use the front view. 4:3 landscape, same angle and plain light background for every machine.

| Machine | Condition | Folder | Photos |
|---|---|---|---|
| Canon imageRUNNER 5050 | Refurbished | `public/assets/machines/canon-ir-5050/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER 5075 | Refurbished | `public/assets/machines/canon-ir-5075/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE 6075 | Refurbished | `public/assets/machines/canon-iradv-6075/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE 6275 | Refurbished | `public/assets/machines/canon-iradv-6275/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE 6575 | Refurbished | `public/assets/machines/canon-iradv-6575/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE 8275 | Refurbished | `public/assets/machines/canon-iradv-8275/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE 8295 | Refurbished | `public/assets/machines/canon-iradv-8295/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE C3020 | Refurbished | `public/assets/machines/canon-iradv-c3020/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE C3326 | Refurbished | `public/assets/machines/canon-iradv-c3326/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE C3525 | Refurbished | `public/assets/machines/canon-iradv-c3525/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Canon imageRUNNER ADVANCE C3545 | Refurbished | `public/assets/machines/canon-iradv-c3545/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub 287 | Refurbished | `public/assets/machines/konica-bizhub-287/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub 367 | Refurbished | `public/assets/machines/konica-bizhub-367/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub 558 | Refurbished | `public/assets/machines/konica-bizhub-558/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub C258 | Refurbished | `public/assets/machines/konica-bizhub-c258/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub C368 | Refurbished | `public/assets/machines/konica-bizhub-c368/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Konica Minolta bizhub C301i | Brand new | `public/assets/machines/konica-bizhub-c301i/` | 1 front · 2 side · 3 control panel · 4 in the box |
| Kyocera TASKalfa 3011i | Refurbished | `public/assets/machines/kyocera-taskalfa-3011i/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Kyocera TASKalfa 4012i | Brand new | `public/assets/machines/kyocera-taskalfa-4012i/` | 1 front · 2 side · 3 control panel · 4 in the box |
| Kyocera TASKalfa 2554ci | Refurbished | `public/assets/machines/kyocera-taskalfa-2554ci/` | 1 front · 2 side · 3 page count on screen · 4 test print |
| Kyocera ECOSYS M2040dn | Brand new | `public/assets/machines/kyocera-ecosys-m2040dn/` | 1 front · 2 side · 3 control panel · 4 in the box |
| Canon NPG-59 Toner | Brand new | `public/assets/machines/canon-npg-59/` | 1 front |

**New machine added in the admin later?** Its folder is `public/assets/machines/<id>/`. The id is the last part of the machine's page address, e.g. `#m-canon-ir-5050` → `canon-ir-5050`.
