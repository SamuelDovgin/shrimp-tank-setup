# The Shrimp Lab 🦐

Research and planning hub for a visually attractive, low-maintenance planted freshwater shrimp aquarium. The design requires a genuine living carpet and safely/legally sourced genuine marimo. Breeding is not an optimization objective.

## Open locally

This is a dependency-free static site. In this folder:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. You can also open index.html directly in a browser for a quick preview; serving over HTTP is preferred for consistent browser storage behavior. All navigation runs through hash routes and works under a GitHub Pages project subpath.

## Research-backed starting point

A standard rimmed 20-gallon long tank is the default for more carpet area and water volume; a complete standard 10-gallon version is also available for a smaller apartment footprint. Both use a Marsilea hirsuta foreground, genuine marimo only after traceable sourcing checks, same-line Fire Red Neocaridina, inert dark fine gravel, an air-driven sponge filter, a timer-controlled moderate LED and no pressurized CO₂. Confirm tap-water values, stand rating, temperature and current NYC pickup stock before ordering. Fishless-cycle and allow biological maturation before shrimp. The proposed multiweek maintenance interval is conditional on demonstrated stability; begin with weekly testing and regular changes. Product dropdowns rank direct links by fit and value. The hero image is an AI-generated concept, not empirical footage of the selected build.

## Research archive

Source Markdown lives in `research/`. The viewer/search index is generated from these briefs, with unique URLs and broad evidence labels. Rebuild after changes:

```sh
python3 scripts/build_archive.py
```

See the archive for primary studies, official guidance, husbandry knowledge and community reports. Tier rankings are qualitative project-specific synthesis. External sources are linked rather than copied/mirrored. The builder now compares itemized 20-long and 10-gallon planning ranges and shows a separate Amazon route inside every component dropdown. Amazon price snapshots were read with a Tinley Park, Illinois delivery ZIP on Dec 30, 2026; a NYC buyer must check their ZIP, seller, stock, tax and delivery before ordering. The ranges are planning estimates, not a cart quote. Do not use the guide as a guarantee of animal welfare or indefinite unattended operation.

## Publishing

The included GitHub Actions workflow publishes the static site after a push to `main`. In GitHub repository Settings → Pages → Build and deployment, select **GitHub Actions** as the source. Run the workflow manually or push a commit. Alternatively, publish the root of `main` via the branch deployment option (the root has `.nojekyll`). No build dependencies or secrets are required.

## Personal records

Water tests, observations and checklists are stored locally in the browser. Export JSON from My aquarium to preserve records before clearing browser storage or switching devices. No account integration, telemetry, API or personal data is exposed to GitHub Pages.

## Maintenance

- Update named research briefs and regenerate archive.js.
- Update recommendations and tier data in data.js; revise decision text as needed.
- Run `python3 scripts/check_site.py` and `node scripts/test_routes.cjs` (hash-route and calculator smoke tests), then check desktop/mobile navigation. The site uses hash routes and an embedded archive viewer; static fragment-only link checkers do not understand these generated routes.
