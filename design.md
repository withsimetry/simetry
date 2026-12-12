# Simetry design

Simetry is a campus dating concept for university students. The site is an English-language marketing and concept preview about meeting someone on your campus, finding something in common, and saying hello.

The live site presents example profiles, matches, and conversations through its copy and notifications. Release status explains that campus sign-ups and app downloads are still closed.

## Visual identity

A blush canvas keeps the page light. Rose draws attention to words and moments of interaction, while deep plum anchors the primary actions, photography overlays, and footer. The Simetry wordmark uses General Sans with tight letter spacing. It appears at the left of the header and at large scale above the footer links.

The page uses photography as full-bleed hero media, carousel cards, and section backdrops. Pink and plum treatments come from CSS gradients, scrims, and a tint on decorative artwork. Phone screenshots and photos retain their original image colours.

### Colour tokens

The source of truth is [colors.css](src/app/colors.css). The tokens are available as CSS custom properties and Tailwind utilities.

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#FFF5F8` | Page background and light end of the closing gradient |
| `surface` | `#FFFFFF` | Cards, dialog, and selected navigation indicator |
| `surface-muted` | `#F7E6EF` | Intro background and soft surfaces |
| `surface-dark` | `#3D1734` | Dark backdrops, status label, and standalone footer |
| `surface-glass` | `rgb(255 255 255 / 80%)` | Secondary actions and carousel buttons |
| `divider` | `#BA9AA9` | Document table-of-contents rule |
| `foreground` | `#2F192B` | Headings and primary text |
| `foreground-secondary` | `#604354` | Supporting text and navigation labels |
| `foreground-muted` | `#745369` | Unselected step labels |
| `foreground-on-dark` | `#FFFFFF` | Text on primary actions and dark media |
| `action-primary` | `#7E2253` | Primary buttons and links styled as actions |
| `accent` | `#AB245D` | Rotating headline phrase and rose gradient stops |
| `accent-soft` | `#F1C6D9` | Pale rose in gradient fills |
| `accent-deep` | `#641C48` | Deep end of the closing gradient |
| `focus` | `#AD2063` | Keyboard focus outline |

Use classes such as `bg-canvas text-foreground`, `bg-action-primary text-foreground-on-dark`, or `text-accent`. In component rules, use the same colours through variables such as `var(--color-accent)`. The RGB channel variables in the palette supply translucent washes, scrims, and shadows.

### Typography and spacing

**General Sans Medium** is the main typeface. **Geist Mono** appears on the numbered step labels. Body text starts at 16px, and standard descriptive paragraphs use 18px with 27px line height.

| | Desktop, 992px and up | Tablet, 768–991px | Mobile, up to 767px |
| --- | ---: | ---: | ---: |
| Horizontal gutter | 64px | 40px | 24px |
| Section spacing | 112px | 72px | 40px |
| Hero headline | 84px | 52px | 40px |
| Standard section heading | 60px | 44px | 30px |
| Feature grid | Three columns | One column | One column |

Wide navigation, feature grids, and comparable content areas cap at 1280px. The hero copy caps at 768px. The hero is at least 550px high and otherwise uses the small viewport height. Step text and imagery sit side by side on desktop. On tablet and mobile the phone panel comes first. Hero and closing actions stack at full width on mobile.

The header uses a translucent pill with 32px-high navigation items. Regular actions have a 52px minimum height and 16px radius. The header action uses a 40px minimum height and 12px radius. Feature cards and the release dialog use 32px corners.

## Page structure

| Section | Content and behaviour |
| --- | --- |
| Header | The Simetry wordmark returns to `#top`. **Why Simetry**, **How it works**, **Features**, and **Campuses** navigate to the corresponding sections. **See the preview** goes to the closing section. |
| Hero · `#top` | **Meet someone on your campus** sits above two actions. **See how it works** leads to the step previews. **Release status** opens the status dialog. |
| Why Simetry · `#the-idea` | A rotating headline imagines seeing someone at the library, a lecture, the café, or a club fair. A video expands with scroll on tablet and desktop. |
| First dates between classes | An 11-card carousel suggests campus date ideas, including swapping reading lists and finding a student-budget café. Previous and next buttons wrap through the cards. |
| How it works · `#how-it-works` | **From campus to first date** has three selectable steps. Selecting a step expands its description and switches the phone mockup. |
| Social | **Something in common from the start** pairs a full-width video backdrop with example match and message notifications. |
| Features · `#features` | **Dating that fits campus life** introduces campus-first discovery, profile conversation starters, and chat after a mutual match. Three illustrated cards pair the copy with phone imagery that shifts on scroll. |
| Campuses · `#campuses` | **Coming to campus** shows the first ASEAN shortlist by country. The country dropdown uses the same light button style and rolling label as **Release status**. Flags and names identify each choice. The sign-up status links to Updates. |
| Closing · `#bottom` | **See who’s on your campus** repeats the hero actions over a blush-to-plum gradient and a large decorative ring. The Simetry wordmark and footer links sit below. |

The footer links to **Privacy notice** at `/privacy`, **Community guide** at `/terms`, **Support** at `/support`, and **Updates** at `/changelog`. Document content is stored in [content.json](src/app/%5Bdocument%5D/content.json).

### Campus rollout

The first shortlist covers 13 universities across Indonesia, Brunei, Malaysia, the Philippines, Singapore, Thailand, and Vietnam. It draws from the 2026 regional rankings and groups universities by country. **All countries** is selected on load and shows all 13 universities with their country names. Each university sits on a white tile with its logo above its name, in five columns on desktop, three on tablet, and two on mobile; a short last row stays centred. The logos are transparent PNGs that retain their original colours and proportions. The country dropdown opens near its trigger and flips upward when space is limited. The logo strip fades in when it enters the viewport. Selecting a country reuses the 550ms crossfade from **How it works**, and reduced motion switches panels instantly. [QS South-Eastern Asia 2026](https://www.topuniversities.com/asia-university-rankings/south-eastern-asia/2026) · [THE Asia University Rankings 2026](https://www.timeshighereducation.com/world-university-rankings/2026/regional-ranking)

### Subpages

A shared document layout uses the canvas background, a standalone wordmark, a back pill, and a blush-to-plum footer. Privacy, Community, and Updates use a sticky table of contents beside the text on desktop. At 991px and below, the table of contents moves above the article. The active entry follows the section in view.

Support cards use two columns through tablet and stack at 767px and below. Update entries can expand independently. The panel and chevron transition over 600ms with `cubic-bezier(0.625, 0.05, 0, 1)` where supported. Reduced-motion settings reveal or hide the panel immediately.

Subpage styles live in [document.css](src/app/%5Bdocument%5D/document.css) and use the shared color tokens.

### Phone artwork

Both phone sections use the original illustrations from the first landing-page build alongside the current campus dating copy. The screenshots retain the interface shown in those assets.

| Section | Images in display order |
| --- | --- |
| From campus to first date | `add-your-actions.webp`, `pick-one-moment.webp`, `start-small-session.webp` |
| Dating that fits campus life | `phone-timer.webp`, `phone-activities.webp`, `phone-time.webp` |

All six files live under [public/good-times](public/good-times). The three step images use matching `-mobile.webp` variants up to 767px. Feature images sit between their card’s background and foreground artwork.

## Motion and interaction

- **Scrolling and navigation.** Lenis smooths wheel input and in-page links. Touch uses native scrolling. The active pill slides and resizes over 1120ms as the active section changes. At 991px and below, the links move to a bottom pill that hides on downward scroll and returns on upward scroll or keyboard focus.
- **Primary actions.** On hover-capable devices, the header CTA and the hero and closing **See how it works** actions follow the pointer by up to 25px per axis. The label moves half as far as the button as a whole. The button eases toward the pointer and springs back on exit. Hover rolls the CTA label vertically.
- **Rotating headline.** The campus location advances every 2.5 seconds while its section is in view. The incoming and outgoing phrases slide vertically over 600ms. Adjacent words translate horizontally to follow the width of the new location.
- **Media and cards.** The original intro uses a stack of photo cards and runs once per tab session. The date carousel rotates around a pivot below the cards. Step mockups crossfade, feature phones shift with scroll, and example social notices rotate every 2.8 seconds while in view.
- **Release status.** A native dialog opens from either **Release status** button. Close it with Escape, the close button, the backdrop, or **Back to the preview**.

Navigation exposes the active location with `aria-current`. Each step button identifies its associated panel, and the carousel controls have descriptive labels. Keyboard focus uses a visible 2px outline. Reduced-motion mode skips the intro and automatic text and notification rotation, pauses decorative video playback, disables magnetic motion, and makes anchor navigation immediate.

## Implementation map

| File | Responsibility |
| --- | --- |
| [src/app/colors.css](src/app/colors.css) | Shared colour tokens and artwork tint |
| [src/app/globals.css](src/app/globals.css) | Typography, component styles, responsive rules, and motion curves |
| [src/app/page.tsx](src/app/page.tsx) | Landing page composition and hero copy |
| [src/app/sections.tsx](src/app/sections.tsx) | Navigation, sections, interactive previews, CTA dialog, and footer |
| [src/app/campus-availability.tsx](src/app/campus-availability.tsx) | Campus logo strip, country dropdown, and launch status |
| [src/app/campus-rollout.ts](src/app/campus-rollout.ts) | Universities shortlisted for the first ASEAN rollout and their [local logo assets](public/campuses) |
| [src/app/layout.tsx](src/app/layout.tsx) | English document language, metadata, and global styles |
| [src/app/[document]/page.tsx](src/app/%5Bdocument%5D/page.tsx) | Shared template for the four footer pages |

Tailwind utilities handle common layout and spacing. Component CSS controls transitions, layering, optical effects, and exact responsive behaviour. Use `npm run dev` for the local preview and `npm run lint` for the project check.
