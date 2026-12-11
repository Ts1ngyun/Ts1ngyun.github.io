# Haoyu Hong · Personal Website

A bilingual portfolio for a Computer Science undergraduate at the University of Birmingham. The original Welcome screen opens onto a dark blue desktop with a city wallpaper, window controls and a Dock. [Live website](https://ts1ngyun.github.io/)

## Explore

- Open the workspace to read the profile, find project repositories or contact Haoyu. Use the arrow keys inside its three tabs, Home and End to jump to either edge, and Escape to leave the expanded desktop. The language switch remembers English or Chinese.
- Rotate the four-sided language building to see Java, Python, C++ and JavaScript.
- The two project cards include the website source and a Windows cursor editor with three preview colors. Expand either screenshot to see the original workspace capture or the locally built Cursor Atelier v0.2.0 editor. The editor uses the geometric pointer from this portfolio. The version link opens the photographed release. [Cursor Atelier release](https://github.com/Ts1ngyun/cursor-atelier/releases/tag/app-v0.2.0)
- The research section includes CI Retry Evidence and a formal verification study of an extremal stack-sorting problem. Each record gives its review status, findings and reproduction materials. [CI Retry Evidence](https://github.com/Ts1ngyun/CI-Retry-Evidence) · [Extremal stack sorting](https://github.com/Ts1ngyun/123-132-Avoiding-Stack-Extremality)

## Edit and preview

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8000/). GitHub Pages serves static HTML, CSS and vanilla JavaScript from the root of `main`.

- Keep English copy, `data-en` and `data-zh` in sync in `index.html`. Screenshot alternatives use `data-alt-en` and `data-alt-zh`. Keep the profile in the author's own words.
- Preserve `#main`, `#workspace`, `#about`, `#work`, `#cursor-atelier`, `#research` and `#contact`. A direct visit to `#contact` opens the workspace contact tab.
- The original layout, illustrations and interaction styles live in `styles.css`. Workspace, language, clipboard and exhibit controls live in `script.js`. Update their version strings in `index.html` when either file changes.
- The avatar, city wallpaper, favicon and two project captures are local to `assets/`. Research links and publication status come from each study's public repository.

## Verify

Run `node --check script.js`. With the local server running and Playwright Chromium available, run `node tests/portfolio.cjs`. An external Playwright installation can be supplied with `PLAYWRIGHT_MODULE`. Use `PORTFOLIO_URL` for a different preview origin and `QA_REPORT` for JSON output.

[Design notes](docs/design-research/design-system.md) · [Reference study](docs/design-research/endfield/README.md) · [Visual and functional checks](docs/qa/README.md)

## Contact

[Email](mailto:hehehong2006@gmail.com) · [GitHub](https://github.com/Ts1ngyun) · [LinkedIn](https://www.linkedin.com/in/haoyuhong2006/)
