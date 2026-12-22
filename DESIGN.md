---
name: "Omindu Vivandith Portfolio"
description: "An editorial field notebook where system diagrams and hiring evidence share the page."
colors:
  paper: "#f4efe6"
  ink: "#121212"
  signal: "#d4511b"
  ink-08: "rgba(18, 18, 18, 0.08)"
  ink-16: "rgba(18, 18, 18, 0.16)"
  ink-42: "rgba(18, 18, 18, 0.42)"
  ink-66: "rgba(18, 18, 18, 0.66)"
  paper-72: "rgba(244, 239, 230, 0.72)"
  signal-18: "rgba(212, 81, 27, 0.18)"
  signal-48: "rgba(212, 81, 27, 0.48)"
typography:
  display:
    fontFamily: "Bodoni Moda, serif"
    fontSize: "clamp(3rem, 7.4vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  section-heading:
    fontFamily: "Bodoni Moda, serif"
    fontSize: "clamp(2.5rem, 5.5vw, 5rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Public Sans, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  utility:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.68rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.04em"
spacing:
  page-gutter: "clamp(1.25rem, 4vw, 4.5rem)"
  section-space: "clamp(5rem, 10vw, 10rem)"
  control-height: "3.25rem"
  control-inline: "1.15rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.utility}"
    padding: "0.8rem 1.15rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  button-line:
    backgroundColor: "{colors.paper-72}"
    textColor: "{colors.ink}"
    typography: "{typography.utility}"
    padding: "0.8rem 1.15rem"
    height: "3.25rem"
  button-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.utility}"
    padding: "0.8rem 1.15rem"
    height: "3.25rem"
---

# Design System: Omindu Vivandith Portfolio

## Overview

**Creative North Star: “The Builder’s Field Notebook”**

The interface is a working editorial field notebook in which hiring evidence and system diagrams occupy the same paper field. It uses cartographic notation—coordinates, contour lines, plotted nodes, crosshairs, route traces, numbered observations, and margin labels—as information structure rather than decoration. Work leads; navigation and actions stay direct and compact.

The world is deliberately restricted to paper, ink, and signal orange. It rejects generic developer-card grids, glossy dashboard chrome, decorative gradients, unsupported metrics, and ornamental UI that competes with the evidence.

**Key Characteristics:**

- Warm paper fields interrupted by full-width ink and signal fields.
- High-contrast editorial serif headlines paired with plain sans-serif reading copy.
- Monospaced coordinates, metadata, labels, tags, and utility navigation.
- Square plates, ruled dividers, clipped media, and cartographic marks instead of soft cards.
- Conceptual imagery that is explicitly disclosed wherever authentic project screens are unavailable or proprietary.
- Restrained, route-like motion that supports orientation and never blocks reading.

## Colors

The palette is strictly paper, ink, and signal orange; hierarchy comes from field inversion and the defined opacity variants, never from additional hues.

### Primary

- **Signal Orange** (`#d4511b`): active route lines, emphasized words, annotations, crosshairs, focus outlines, disclosure borders, and high-energy closing fields. The existing 18% and 48% variants are reserved for tap feedback and faint route construction.

### Neutral

- **Paper** (`#f4efe6`): default page ground, light controls, and text on ink or signal fields. Its 72% variant softens supporting copy and translucent line buttons.
- **Ink** (`#121212`): default text, rules, primary controls, scrollbar, and inverted sections. Its 8%, 16%, 42%, and 66% variants provide media placeholders, quiet rules, map nodes, and secondary labels.

**The Three-Ink Rule.** Every visible surface resolves to paper, ink, signal orange, or one of the opacity variants already defined in `app/globals.css`; do not introduce a fourth hue.

## Typography

**Display Font:** Bodoni Moda with a serif fallback. Its compact, high-contrast forms carry names, project titles, section statements, and case-study headings.

**Body Font:** Public Sans with a sans-serif fallback. It carries summaries, descriptions, results, and longer evidence without adopting the display face’s theatricality.

**Utility Font:** Geist Mono with a monospace fallback. Uppercase utility copy with restrained tracking carries navigation, coordinates, metadata, tags, dates, captions, and field labels.

### Hierarchy

- **Display** (500, `clamp(3rem, 7.4vw, 6rem)`, 0.92 line-height, `-0.035em`): hero and case-study titles, balanced to a short measure.
- **Section heading** (500, `clamp(2.5rem, 5.5vw, 5rem)`, 0.98 line-height, `-0.035em`): major section statements, usually no wider than 12–14 characters.
- **Project title** (500, `clamp(2.45rem, 5vw, 4.75rem)`, 0.98 line-height, `-0.035em`): project plates, held to roughly 13 characters.
- **Body** (typically `1rem`–`1.35rem`, 1.45–1.65 line-height): explanatory evidence with measures around 42–56 characters.
- **Utility** (typically `0.62rem`–`0.76rem`, uppercase, `0.03em`–`0.06em` tracking): metadata and actions; never use it for long prose.

## Layout

The page uses fluid outer gutters (`clamp(1.25rem, 4vw, 4.5rem)`) and large vertical section intervals (`clamp(5rem, 10vw, 10rem)`). Rules are structural: a one-pixel ink line on paper and a one-pixel paper line on ink. Wide sections use asymmetric two-column grids so copy and artifacts do not read as interchangeable cards; case overviews use three equal evidence columns.

At 900px, project plates, profile content, case details, contact content, and the message form collapse to one column. At 767px, section spacing becomes 5rem; the hero map widens and shifts left, rails and overview grids stack, project metadata wraps, the timeline axis turns horizontal, form labels stack above their controls, and the footer reduces to two columns. At 430px, secondary header navigation and the CV shortcut are removed while Contact remains available, action groups stack to full width, and timeline entries become single-column. Touch actions retain a minimum height of 3.25rem where the button pattern is used.

## Elevation & Depth

There are no shadows, glass effects, gradients, or simulated raised cards. Depth comes from alternating paper and ink fields, full-bleed signal sections, opacity, overlap, clipped imagery, and the route graphic passing behind the hero content.

**The Flat Field Rule.** Components sit in the document plane; use a border, field inversion, crop, or typographic contrast when separation is needed.

## Shapes

The primary form language is square and ruled: buttons, plates, tags, images, captions, notes, and navigation rails have no corner rounding. Arrowheads use square caps and miter joins. Circles are reserved for cartographic geometry—the contact route, plotted nodes, and route endpoints—while crosshairs and corner brackets provide precise annotation. Media uses a consistent 16:10 crop; the portrait remains square.

## Components

### Site Header and Utility Rails

The header is a 4.5rem paper rail with a bottom rule, bold monospaced wordmark, and compact uppercase navigation. Its bordered `Projects 04` tab is the primary work shortcut. A second four-cell project index sits between the work introduction and evidence plates, providing direct anchors without turning the full project narratives into generic cards. Hero, project, case, and footer rails distribute location, status, period, and links in measured columns. Navigation links respond over 180–200ms.

### Buttons and Text Links

Buttons are square, uppercase utility controls with a one-pixel current-color border, a 3.25rem minimum height, and `0.8rem 1.15rem` padding. Primary buttons invert ink and paper, line buttons use translucent paper, and paper buttons sit on dark fields. Fine-pointer hover lifts a button or text link by 2px and changes its field or rule color over 180ms using the shared ease-out curve; this is the shipped feedback within the 160–220ms interaction band. Focus uses a 3px signal-orange outline with a 4px offset. Text links use a bottom rule instead of a filled plate.

### Contact Page and Message Form

The dedicated contact route opens with an ink field and a large editorial invitation, then moves into a paper form arranged as a ruled message ledger. Verified email and phone details remain visible before the form. Inputs are square, use explicit labels and native validation, and retain the global signal-orange focus treatment. The static form is declared for Netlify Forms, includes a hidden honeypot field, and redirects successful submissions to a dedicated acknowledgement route.

### Field Map

The hero’s full-field SVG is decorative and `aria-hidden`. Ink contour paths sit at 12% opacity, ink nodes at 48%, and the route is a 4px signal-orange stroke with round caps. Signal crosshairs and coordinates establish the GIS/ML signature without introducing interactive map affordances.

### Project Plates and Case Studies

Project plates are full-width ruled articles, not cards. Each combines a three-part metadata rail, an asymmetric copy/media grid, context and contribution rows, bordered stack tags, a disclosed conceptual visual, and a direct case-study link. The location-intelligence plate is intentionally inverted to an ink field. Case studies repeat the same evidence grammar with a large lead title, 16:10 hero figure, three-part overview, numbered detail rows, and a signal-orange closing field. System-note stack labels are centered inside a balanced two-column ledger, with an odd final label spanning the full row.

### Imagery and Disclosure

Project illustrations are editorial conceptual visuals constrained to the palette and a 16:10 crop. Every project plate labels them “Conceptual visual,” and every case figure states that it contains no proprietary interface, real customer data, or invented performance metrics. Proprietary SLT material also receives a bordered signal-orange redaction note. The user-supplied formal portrait is the sole photographic source; its identity-preserving project derivative is square, grayscale, slightly contrast-adjusted, and marked with a signal corner bracket. Raster-generation provenance remains in `.impeccable/provenance/imagegen.json`.

### Motion Shell

Motion runs only when `prefers-reduced-motion: no-preference`. The lead hero element enters first over 600ms from 24px below; supporting elements enter over 520ms from 14px below with an 80ms stagger, beginning 80ms into the sequence. The signal route draws from a normalized dashed path over 1.05s while nodes and crosshairs resolve around it. The project index enters as one container. On desktop each project metadata rail, copy block, and figure overlap as a single 640ms-or-shorter gesture; on mobile each block reveals when it reaches the viewport. Project and case imagery moves from -3% to 3% vertically with a fixed 1.04 scale and a scrubbed 0.45 scroll response.

Timeline entries reveal individually as reading reaches them, while the axis grows with scroll on desktop and draws once horizontally on mobile. Profile media leads its copy by 120ms, contact copy leads its actions by 120ms, case-study evidence rows reveal once, and the contact route rotates subtly with scroll. Project tabs and media plates use 200ms transform feedback; buttons and links retain 180ms feedback.

Animation is scoped to the mounted shell. Completed entrances clear transform, opacity, and visibility so static layout remains authoritative; unmounts and media-query changes revert GSAP contexts, and CSS hover transitions reverse from their current interpolated state when interrupted. Reduced motion clears every entrance, route, node, timeline, contact, and parallax property; disables smooth scrolling; reduces CSS animation and transition duration to 0.01ms; removes image transforms; and removes `will-change`.

## Do's and Don'ts

### Do:

- **Do** keep all visible color within paper (`#f4efe6`), ink (`#121212`), signal orange (`#d4511b`), and the existing opacity variants.
- **Do** use semantic headings, landmarks, lists, figures, captions, and definition lists to preserve the evidence-first reading order.
- **Do** retain the skip link, visible signal-orange keyboard focus, touch-friendly actions, meaningful image alternatives, and decorative `aria-hidden` marks.
- **Do** disclose conceptual and proprietary imagery at the point where it appears and retain raster provenance in the repository sidecar.
- **Do** let the layout collapse at the shipped 900px, 767px, and 430px breakpoints rather than squeezing desktop columns.
- **Do** make motion additive, interruptible, scoped, and fully bypassed for reduced-motion users.

### Don't:

- **Don't** add gradients, shadows, glass, rounded cards, or colors outside the shipped palette.
- **Don't** convert projects into a uniform generic card grid or detach their metadata from their evidence.
- **Don't** present conceptual visuals as product screenshots, expose proprietary UI or data, or add unsupported metrics and project claims.
- **Don't** use the display serif for long reading copy or the monospaced utility face for paragraphs.
- **Don't** make cartographic marks interactive unless genuine map behavior is implemented and accessible.
- **Don't** animate content in reduced-motion mode or leave transformed media as the only visible state.
