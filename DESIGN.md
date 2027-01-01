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

**Creative North Star: "Two worlds"**

Shifter, one of the projects here, is a game about moving between a light world and a dark one. The site works the same way, and both palettes come from the work itself.

- **Light** is the white ground, blue ship path and orange target tracks of the Kessler Game trajectory plot. The plots and the Shifter drawings are already on white, so they sit on the page without frames.
- **Dark** is Shifter's dark world: near-black, with the yellow of its torch light.

The first visit follows the visitor's system setting. The header button switches, and the choice is remembered.

## Colors

- Links use `link`. Nothing else does, apart from focus rings and the button hover.
- `field` fills whole areas: the footer, the contact page and the visitor's chat messages. Never use it as a small accent.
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

Switching theme opens the new one from the button as an ellipse, like a portal in the game. That is the only animation. It is skipped for reduced motion, and videos wait for play.

## Writing

First person, plain words, short sentences. Say what the thing is, what Khanh did, and what happened, including what didn't work. Every number needs a source in the repository, the resume or the project's README. Credit the team on team projects.

## Do not bring back

Cards, pills, tag chips, stat tiles, labels above headings, pointer glow or tilt, a green or navy theme, or a serif display face.
