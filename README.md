# ABRAHAM | Explore My World

A streaming-style personal site with four profiles. Plain HTML, CSS and JavaScript.

## Run

    python server.py

Open http://localhost:5173 (opening index.html directly will not work).

## Edit your content

| Profile | File in `public/js/data/` |
| --- | --- |
| Hadee | `hadee.js` |
| Experience | `experience.js` |
| Projects | `projects.js` |
| Leadership & Goals | `leadership.js` |

Links and profile names are in `site.js`. Put new photos and clips under `public/assets/`.
Everything in `public/` is visible to anyone who visits.

## Hosting

The site is static: publish the `public/` folder on any static host. The videos are about 200 MB.

## Media

Your photos and clips: `public/assets/me/` (enhanced copies; the originals are untouched).
Profile screen animation: `public/assets/gate/background.mp4` with `background.jpg` as its fallback, made from your `backgroundfinal.mp4`.
Confirm you have permission to use that footage before publishing.
Stock footage and stills are from Mixkit (https://mixkit.co/license/).

The earlier three-profile version is in `_previous-version/`; delete it when you no longer want it.
