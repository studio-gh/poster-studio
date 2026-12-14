# Poster Studio · Studio GH

An independent poster composition playground for Studio GH. The first working foundation focuses on fast, tactile poster-making: canvas presets, editable type, shapes, image placement, layers, local autosave and PNG export.

**Live development:** https://github.com/studio-gh/poster-studio

## Direction

Poster Studio takes inspiration from the expressive typography and direct-manipulation workflow of [Maker Faire Kochi Poster Studio](https://github.com/niyamax/maker-faire-kochi-poster-studio), while establishing a separate Studio GH identity and product direction.

The reference project is MIT-licensed. Its original source and copyright notices remain with its authors. This repository currently contains an independently written starter editor, not a wholesale copy of the reference implementation. Future integration of selected reference modules must retain their applicable copyright and MIT notices and respect any separate font, image or asset licences.

## Current foundation

- Canvas presets: poster, A3, story, square and landscape.
- Add and edit text, geometric shapes and local images.
- Drag objects directly on the artboard.
- Layer selection, ordering and deletion.
- Typeface, weight, size, colour, alignment and position controls.
- Local browser autosave.
- Import and export portable editable JSON projects, including embedded image data.
- PNG export.

## Visual system

- Paper: `#fffcf4`
- Ink: `#2c2c2c`
- Signal: `#ff961a`

## Run locally

Install Node.js 22 or newer, then run `npm run dev` and open `http://127.0.0.1:8800`. Run `npm run build` to create a static production build in `dist/`.

## Roadmap

1. Port and adapt the reference typography engine (Air / Flex / Packed treatments and custom glyph geometry).
2. Add letter-level selection, transform handles, snapping, alignment and optical spacing.
3. Improve image crop, transparent cut-outs and type interaction.
4. Add SVG and motion poster export.
5. Add reusable compositions, templates and a local project library.\n6. Add automated browser and rendering regression tests.

This is an evolving personal creative tool, not a commercial launch project.