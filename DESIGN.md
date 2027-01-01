---
name: Khanh Nguyen Portfolio
colors:
  bg: "#ffffff"
  ink: "#14161a"
  muted: "#555b66"
  line: "#d3d7de"
  link: "#1d45c4"
  field: "#f5ae87"
  field-ink: "#14161a"
  dark-bg: "#0c0c0b"
  dark-ink: "#e9e7df"
  dark-muted: "#a8a599"
  dark-line: "#3a3932"
  dark-link: "#e6c65c"
  dark-field: "#322c12"
  dark-field-ink: "#f3e7bf"
typography:
  display:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.35rem + 2.7vw, 3.2rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.028em"
  body:
    fontFamily: "Libre Franklin, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  control: "3px"
---

# Design System: Khanh Nguyen Portfolio

## Overview

A plain, left-aligned technical portfolio. Project images, tables and figures carry the page. Both palettes come from the projects.

- **Light** is the white ground, blue ship path and orange target tracks of the Kessler Game trajectory plot. The plots and the Shifter drawings are already on white, so they sit on the page without frames.
- **Dark** is Shifter's dark world: near-black, with the yellow of its torch light.

The first visit follows the visitor's system setting. The header button switches, and the choice is remembered.

## Colors

- Links use `link`. Nothing else does, apart from focus rings and the button hover.
- `field` fills whole areas: the footer and the visitor's chat messages. Never use it as a small accent.
- Plots get the `plot` class, which inverts them in dark mode.

## Typography

One family, Libre Franklin, in 400, 600 and 700. Headings are bold and sentence case. No labels above headings, no uppercase, no second display face.

## Layout

Left aligned in a 68rem column, with text at 62 characters or less. Projects differ in size because they differ in importance. Separate things with space, and use lines only in tables.

## Components

- **Links** are underlined.
- **Button**: solid ink, 3px corners. At most one per page section.
- **Tables** carry results. They scroll sideways inside their own box if they must.
- **Theme images**: pair `in-light` and `in-dark`.

## Motion

None, apart from the gameplay recordings. Recordings wait for play when the visitor prefers reduced motion.

## Writing

Professional and technical. State what the project is, the method, the contribution and the measured result.

- Use the standard term for a method, and name the data or conditions behind each number.
- Every number needs a source in a repository, the resume or `notes/`. Check behavior against the code, not only against a summary.
- Credit the team on team projects.
- Report negative results in the same neutral tone as positive ones.
- Headings name the topic. Links name the destination.

Avoid: storytelling hooks and closing lines, one-clause sentences for effect, bold lead-ins, rhetorical contrasts ("not X but Y"), contractions outside the home page greeting, adjectives that praise the work, and long dashes.

## Do not bring back

Cards, pills, tag chips, stat tiles, labels above headings, pointer glow or tilt, animated theme changes, a green or navy theme, or a serif display face.
