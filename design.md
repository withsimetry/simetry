# Simetry design

Simetry is a campus dating concept for university students. The site is an English-language marketing and concept preview about meeting someone on your campus, finding something in common, and saying hello.

The live site presents example profiles, matches, and conversations through its copy and notifications. The App Store and Google Play buttons have no link until the listings exist.

## Visual identity

The site looks like the Simetry app: a cool near-white canvas, solid white surfaces, charcoal to read and blue to act. Primary buttons are flat charcoal pills and secondary ones white pills with a hairline. Blue marks what is selected or in focus: the rotating phrase, shared-interest chips and the closing panel. Yellow is the second brand colour, kept to small details: Maya's half of the date ticket, the soft glow in the Profile card and the waving hand on the match screen. The lock on that screen is pink (`#D33BBC`). White surfaces carry one soft shadow. The logo is the two-hook mark with the name ([public/brand](public/brand)), as in the app; the browser icon is the app icon.

Phones show real app screens. The hero has no phones: campus logos are scattered around the headline at three depths, with no discs behind them. The closing panel uses the blue grain of the app's match card, Photos keep their original colours.

### Colour tokens

The source of truth is [colors.css](src/app/colors.css). The tokens are available as CSS custom properties and Tailwind utilities.

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F8F9FB` | Page background |
| `surface` | `#FFFFFF` | Cards, dialog, secondary buttons and selected navigation indicator |
| `surface-muted` | `#ECEFF4` | Soft surfaces |
| `surface-dark` | `#11151B` | Dark media backdrops |
| `divider` | `#D2D7E1` | Document table-of-contents rule |
| `foreground` | `#181C25` | Headings and primary text |
| `foreground-secondary` | `#424957` | Supporting text, navigation labels and footer |
| `foreground-muted` | `#5B6372` | Quiet labels |
| `foreground-on-dark` | `#FFFFFF` | Text on buttons, the blue panel and dark media |
| `action-primary` | `#181C25` | Primary buttons and links styled as actions |
| `accent` | `#2447FF` | Rotating headline phrase, selected chips and the blue panel |
| `accent-soft` | `#E7ECFF` | Step panel |
| `accent-deep` | `#173499` | Deep end of the blue panel |
| `yellow` | `#FDC82C` | Second brand colour, small details |
| `focus` | `#2447FF` | Keyboard focus outline; white on the blue panel |

Use classes such as `bg-canvas text-foreground`, `bg-action-primary text-foreground-on-dark`, or `text-accent`. In component rules, use the same colours through variables such as `var(--color-accent)`. The RGB channel variables in the palette supply translucent fills, scrims, and shadows.

### Typography and spacing

**General Sans Medium** is the main typeface. Body text starts at 16px, and standard descriptive paragraphs use 18px with 27px line height.

| | Desktop, 992px and up | Tablet, 768–991px | Mobile, up to 767px |
| --- | ---: | ---: | ---: |
| Horizontal gutter | 64px | 40px | 24px |
| Section spacing | 112px | 72px | 40px |
| Hero headline | 84px | 52px | 40px |
| Standard section heading | 60px | 44px | 30px |
| Feature grid | Three columns | One column | One column |

Wide navigation, feature grids, and comparable content areas cap at 1280px. The hero copy caps at 768px. The hero fills the small viewport height with its copy in the middle, between 580px and 1000px from 992px. Fourteen campus logos sit around it at three depths (nearer ones larger and sharper); below 992px ten of them sit above and below the copy. Logos may pass the hero's lower edge; only sideways is clipped. The three step cards sit in one row on desktop and one column below 992px. Hero and closing actions stack at full width on mobile.

The header uses a translucent pill with 32px-high navigation items. Buttons are pills: 52px high, or 40px in the header. Feature cards use 32px corners.

## Page structure

| Section | Content and behaviour |
| --- | --- |
| Header | The Simetry logo returns to `#top`. **Why Simetry**, **How it works**, **Features**, and **Campuses** navigate to the corresponding sections. **Get the app** goes to the store buttons in the closing section. |
| Hero · `#top` | **The dating app for your campus** sits above the **App Store** and **Google Play** buttons, with campus logos around it. **See how it works** below them leads to the three steps. |
| Why Simetry · `#the-idea` | A rotating headline imagines seeing someone at the library, a lecture, the café, or a club fair. A video expands with scroll on tablet and desktop. |
| First dates between classes | An 11-card carousel suggests campus date ideas, including swapping reading lists and finding a student-budget café. Previous and next buttons wrap through the cards. |
| How it works · `#how-it-works` | **From campus to first date** shows the three steps as overlapping tilted cards, each with something to play with: a pile of student cards to tap through, a profile photo with interest stickers to drag, and a date ticket whose halves meet and offers two times. On desktop the cards fan out of one stack, take turns playing, and the pointed one lifts and takes the top after its neighbours make room. Below 992px they sit in one column and the card in the middle of the screen plays. With reduced motion everything rests in its finished state. |
| Social | **Something in common before the first date** sits on a photo of two students at a laptop, with an example profile card. From 992px the copy is at the bottom left, under both faces. Below that the photo has its own block above the copy and card. |
| Features · `#features` | **Dating that fits campus life** introduces dating people from your campus, profiles that start a chat, and the Friends tab last. Copy across the page leads with dating; friends and plans are secondary. Three illustrated cards pair the copy with phone imagery that shifts on scroll. |
| Campuses · `#campuses` | **Dating is coming to your campus** shows the first shortlist by country. The country dropdown uses the light button style with a rolling label. Flags and names identify each choice. The sign-up status links to Updates. Under the logos, **Don’t see your university?** is followed by the text link **Request your university**, which opens a dialog that takes a personal email and a university email domain, with the app’s request photo: a bottom sheet on phones, photo beside the form from 768px. While it sends, the button shows the app’s ring loader in place of its label. It shows only when `SIMETRY_API_URL` is set. |
| Match · after Campuses | **Maya liked you.** The visitor swipes her card right, or taps the heart, and the app’s match screen plays over the whole window, header included: the blue line paints it, a photo booth strip prints, the heart lock lands, then **it is a match**. The top frame is left as **Your photo here**. **Say hello** closes it and goes to the store buttons; **Keep looking** or Escape closes it and puts the card back. The page behind does not scroll while it is open. Timing follows `AppMotion.match` in the app; reduced motion shows the finished screen. |
| Questions · `#questions`, last section before the closing panel | **Questions, answered** sits at the left and stays in view while nine large questions, divided by hairlines and with no card, pass on the right; below 992px it sits above them. The first is open on load and one opens at a time: the open question is charcoal, the others grey, and its plus folds into a minus. Closed answers stay in the page, so search engines and the browser’s own search find them. The number of universities follows the campus list, and the answer about a missing one names the request form only when it shows. **More answers in Support** sits under the title. The answers describe what the app does; change them with it. |
| Closing · `#bottom` | **Ready for a date on campus?** repeats the hero actions on a blue grain panel. The footer links sit below on the canvas. |

The footer links to **Privacy notice** at `/privacy`, **Terms of service** at `/terms`, **Community guidelines** at `/community`, **Support** at `/support`, and **Updates** at `/changelog`. Their copy lives in [_content](src/app/%5Blang%5D/%5Bdocument%5D/_content), one folder per language.

### Languages

The site is in English, Bahasa Indonesia and Bahasa Melayu. English keeps the plain address; the others sit under `/id` and `/ms`. Every visitor gets English, whatever their browser or country, until they pick another; the pill beside **Get the app** (a globe and `EN`, `ID` or `MS`) changes it; only that choice is remembered, in a cookie for a year. Every page names its twins for search engines, and so does the sitemap. Short words live in [dictionaries](src/i18n/dictionaries), one file per language, and the written pages in one folder per language. `pnpm check:i18n` fails when a phrase or sentence is missing or still English. The glossary is in the app's `docs/localization.md`. The bold names quoted in this document are the English ones. The phone screenshots are still in English.

### Campus rollout

The first shortlist covers 36 universities, grouped by country: ten each in Indonesia, Malaysia, and Australia, and the six autonomous universities of Singapore. The list, names, and marks are generated from `simetry_be/deploy/local/campuses.json` by `simetry_be/deploy/local/sync_campuses.py`; change the list there. **All countries** is selected on load and shows all 36 universities with their country names. Every mark sits in a box of the same size, so a long wordmark does not outgrow a crest: at most five to a row on desktop and three on mobile, with a short last row centred. From 768px the row is capped so the list fills evenly: five for ten marks, four for all 36, three for six. The name and country show on hover or focus. The logos are transparent PNGs that retain their original colours and proportions. The country dropdown opens near its trigger and flips upward when space is limited. The logo strip fades in when it enters the viewport. Selecting a country reuses the 550ms crossfade from **How it works**, and reduced motion switches panels instantly.

### Subpages

The five footer pages share one plain layout: the logo and the language pill, a **Back to the home page** link, a title with a short lead and the date of the last change, then **On this page** beside the text. The text sits on the canvas in one column of 640px, with no cards, dividers or coloured boxes; only the emergency numbers on Support and the entries on Updates are white cards with a hairline. The active entry in **On this page** follows the section in view, and below 992px the list sits open above the text. Privacy, Terms of service and Community guidelines open with a short list of the points a reader should not miss.

Links sent from the app open two pages of their own: `/plan/<id>` shows a shared plan's title, day and open spots over its category picture, never people, campus or place, and `/invite` introduces the app to a friend. Both are one white card with a picture beside or above the text, stay out of search engines, and offer the store buttons once `storeLinks` has addresses. Without `SIMETRY_API_URL` the plan page shows a general invitation.

The copy describes what the app and backend do; change it in the same work that changes the behaviour. Contact addresses and the reply time are in [operator.ts](src/app/%5Blang%5D/%5Bdocument%5D/_content/operator.ts). No company, data protection officer or service provider is named, and nothing is said about backups; add them to the privacy notice once they exist.

### App screens

The phones are the 3D artwork from the first landing-page build with real app screenshots laid onto their screens, one flat image each in [public/app](public/app), shown through [app-phone.tsx](src/components/common/app-phone.tsx). The original artwork stays in `public/good-times`. The screens show example profiles and data. When the app's design changes, the screens have to be laid on again.

| Place | Images in display order |
| --- | --- |
| Dating that fits campus life | `feature-friends`, `feature-profile-common`, `feature-date-logo` |

The three feature cards keep the first build's layout: coloured glows behind and in front of the phone, turned blue by `--art-tint`, the middle card with its copy on top, and phones that shift with scroll.

## Motion and interaction

- **Scrolling and navigation.** Lenis smooths wheel input and in-page links. Touch uses native scrolling. The active pill slides and resizes over 1120ms as the active section changes. At 991px and below, the links move to a bottom pill that hides on downward scroll and returns on upward scroll or keyboard focus.
- **Primary actions.** On hover-capable devices, the header CTA follows the pointer by up to 25px per axis. The label moves half as far as the button as a whole. The button eases toward the pointer and springs back on exit. Hover rolls the CTA label vertically.
- **Rotating headline.** The campus location advances every 2.5 seconds while its section is in view. The incoming and outgoing phrases slide vertically over 600ms. Adjacent words translate horizontally to follow the width of the new location.
- **Media and cards.** The intro is the app's logo animation without the name: the two hooks rush in, snap together and settle, 2.2 seconds then a 350ms fade, once per tab session. The date carousel rotates around a pivot below the cards. Its cards fan out of one stack as they come into view and fold back on the way out, each carries a time label, and it turns by itself every 3.5 seconds (held by keyboard focus, off with reduced motion). The how-it-works cards fan out of one stack on desktop and fold back on the way out (off with reduced motion), feature phones shift with scroll, hero logos burst out from the middle (after the intro), drift, move away from the pointer and sharpen as it nears (on touch screens an unseen pointer wanders), and fly past the edges as the page scrolls, all off with reduced motion, and example social notices rotate every 2.8 seconds while in view.
- **Store buttons.** The site’s own 56px pill, laid out like a store badge: the logo on the left, a small **Download on the** or **Get it on** above the store’s name. Charcoal in the hero, white on the closing panel. The logos are Apple’s paths and Google’s Play icon ([public/stores](public/stores)); both companies allow them only for a released app, so publish the site after the app. Addresses live in [store-links.ts](src/data/store-links.ts); while one is empty its button leads nowhere.

Navigation exposes the active location with `aria-current`. The steps are an ordered list, and the carousel controls have descriptive labels. Keyboard focus uses a visible 2px outline. Reduced-motion mode skips the intro and automatic text and notification rotation, pauses decorative video playback, disables magnetic motion, and makes anchor navigation immediate.

## Implementation map

| File | Responsibility |
| --- | --- |
| [src/app/colors.css](src/app/colors.css) | Shared colour tokens and artwork tint |
| [src/app/globals.css](src/app/globals.css) | Typography, component styles, responsive rules, and motion curves |
| [src/app/[lang]/page.tsx](src/app/%5Blang%5D/page.tsx) | Landing page composition |
| [src/components/landing](src/components/landing) | Page sections and intro |
| [src/components/layout](src/components/layout) | Header and footer |
| [src/data/campuses.ts](src/data/campuses.ts) | Universities shortlisted for the first rollout, asked from the backend (`GET /v1/campuses`) cached and refreshed about once an hour (a failed call is retried after a minute). Without `SIMETRY_API_URL`, or when it cannot be reached, the generated copy in [campus-rollout.ts](src/data/campus-rollout.ts) is shown. The copy also sets the order and names the [local logo assets](public/campuses) |
| [src/app/[lang]/layout.tsx](src/app/%5Blang%5D/layout.tsx) | Metadata and global styles |
| [src/i18n](src/i18n) | Languages, dictionaries, and address helpers |
| [src/proxy.ts](src/proxy.ts) | Sends a visitor to their language |
| [src/app/[lang]/[document]/page.tsx](src/app/%5Blang%5D/%5Bdocument%5D/page.tsx) | Shared template for the four footer pages |

Tailwind utilities handle common layout and spacing. Component CSS controls transitions, layering, optical effects, and exact responsive behaviour. Use `npm run dev` for the local preview and `npm run lint` for the project check.
