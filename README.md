# Haoyu Hong · Portfolio

An English-first, bilingual personal archive for a Computer Science undergraduate at the University of Birmingham. The site contains two software projects, two public independent studies, a rotating language exhibit and an interactive personal workspace. [Live website](https://ts1ngyun.github.io/)

## Run locally

From this directory run `python3 -m http.server 8000 --bind 127.0.0.1`, then open [the local preview](http://127.0.0.1:8000/). The production site is static HTML, CSS and JavaScript and has no compilation step or package dependencies.

## Maintain

- Edit English and Chinese in `index.html`. For translated elements update the visible English text, `data-en` and `data-zh`. The `haoyu-language` preference is shared with the earlier site.
- Keep route anchors stable, including `#main`, `#work`, `#cursor-atelier`, `#research`, `#about` and `#workspace`. Workspace links may select a tab using `data-open-workspace`.
- Project files carry platform, actual release or deployment status, stack and working resource links. The Cursor Atelier screenshot was captured from the locally built public app-v0.2.0 release, with the original geometric pointer from this portfolio loaded into its editor. The original desktop screenshot links to its full-size image. The live workspace control is a separate link.
- Review the cited public research repository and its citation metadata before updating a study, results or publication status. Each record exposes a brief abstract, findings, attribution through source links, and reproduction resources. Project selection is curated.
- Adjust color, spacing and motion tokens at the beginning of `styles.css`. The original processor drawing is in `assets/processor-study.svg`. Change interactive behavior in `script.js`. Keep the email address in the HTML and clipboard handler synchronized.
- The city photograph and avatar come from this repository's original assets. Reference-site research captures stay in `docs/design-research/`.
- GitHub Pages publishes from the root of `main` at `ts1ngyun.github.io`. The branch preview is independent of production. Merge only after the owner's final approval. Restore an earlier revision through a reviewed revert if needed.

## Verify

Run `node --check script.js`. For browser regression checks, start the local server above. With Playwright and its Chromium browser installed in your testing environment, run `node tests/portfolio.cjs`. Set `PLAYWRIGHT_MODULE` to an absolute module path if Playwright is external to this checkout. `PORTFOLIO_URL` sets the test origin. Set `QA_REPORT` to save the JSON result.

[Design system](docs/design-research/design-system.md) · [Reference study](docs/design-research/endfield/README.md) · [Visual and functional QA](docs/qa/README.md)
