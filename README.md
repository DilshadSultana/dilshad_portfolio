# Academic Portfolio

A static academic portfolio website for Dilshad Sultana, built with HTML, CSS, JavaScript and JSON-based content files.

## Website content

The portfolio presents academic background, research interests, selected engineering projects, conference work, experience, technical skills and contact links. Its current research direction is nuclear energy, particularly small modular reactors (SMRs), with additional interests in reactor-system modelling and hybrid energy systems.

## Project structure

- `index.html` — website entry point
- `styles.css`, `clean-theme.css` — layout and visual styles
- `script.js`, `content.js`, `cms-loader.js` — page behaviour and content loading
- `data/` — profile, education, experience, research, projects, publications and site text
- `assets/` — portrait, icons and project images
- `.pages.yml` — Pages CMS content-editor configuration

## Content updates

Most portfolio content is stored in JSON files under `data/`. Edit the relevant file while preserving valid JSON syntax. If using Pages CMS, connect the repository and use the configured content collections.

## Local preview

Open `index.html` in a modern browser. Some CMS-backed content may depend on the site's configured content loader; verify the deployed GitHub Pages version after making changes.

## Publication-status policy

Conference acceptance, presentation, proceedings publication and journal publication are distinct statuses. The portfolio records these separately and should only be updated when the corresponding official decision or publication record is available.

## Scope

This repository contains the portfolio website and its public-facing content. It is not a research-data repository; technical methods, source code and simulation outputs are maintained in their respective project repositories.
