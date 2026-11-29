# Daniel Roche — Engineering Portfolio

A responsive, single-page engineering portfolio for GitHub Pages.

## How to publish on GitHub Pages

1. Open your repository: `https://github.com/RocheDaniel/RocheDaniel.github.io`
2. Use **Add file → Upload files** to upload **`index.html`, `style.css`, `script.js`, and the entire `assets` folder** to the repository root. The files should be at the top level, not inside a `portfolio-build` or other nested folder.
3. Click **Commit changes**.
4. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch** with `main` and `/ (root)`, then save.
5. Your public website will be `https://rochedaniel.github.io/` after GitHub finishes deployment.

## Editing the site

- `index.html` — all written content and sections.
- `style.css` — typography, spacing, layouts, and colors.
- `script.js` — mobile navigation, image enlargement, active navigation.
- `assets/` — project photos, extracted diagrams, video, and résumé.

The hero currently displays the CAD/prototype image because no personal portrait was supplied. To use a headshot, add it to `assets/` and replace the image `src` inside `<figure class="hero-visual">` in `index.html`.

## Included project visuals

- **GOS:** Senior design poster, CAD/prototype comparison, project-team photo, UAV concept image, short field-tracking video.
- **Manufacturing:** Original project presentation diagrams (assembly tree, BOM, production schedule, cost analysis).
- **Cold plate:** CAD and thermal/parametric-simulation visuals extracted from the uploaded related group report. **Important:** Your written summary and the related report differ on alternative coolant and numerical results; check and replace these details before publishing any additional numeric comparison.
- **RFAL:** Original BlueROV integration and launch/recovery-system photos.
- **FIRST Robotics:** Three original competition-robot photographs.

## Final review before publishing

- Read every description and ensure it accurately describes your own contributions and final results.
- Only publish photos, industrial details, or project documentation you have permission to share.
- Confirm the attached résumé is the version you want public. It includes the contact details you provided.
- Optionally replace the hero's project photo with a personal portrait.
- The phone number is publicly visible by request. Remove it from `index.html` if you later decide not to publish it.

The site does not use a framework or build tooling. You can open `index.html` directly in a desktop browser to preview it.
