# jupyterlab-d4n-theme

[![PyPI version](https://img.shields.io/pypi/v/jupyterlab-d4n-theme.svg?color=0F3D6E&label=PyPI)](https://pypi.org/project/jupyterlab-d4n-theme/)
[![npm version](https://img.shields.io/npm/v/jupyterlab-d4n-theme.svg?color=1FA0A0&label=npm)](https://www.npmjs.com/package/jupyterlab-d4n-theme)
[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-E63558.svg)](LICENSE)
[![JupyterLab 4.x](https://img.shields.io/badge/JupyterLab-4.x-F37726.svg?logo=jupyter&logoColor=white)](https://jupyter.org/)
[![Python 3.8+](https://img.shields.io/badge/Python-3.8%2B-3776AB.svg?logo=python&logoColor=white)](https://www.python.org/)
[![Prebuilt extension](https://img.shields.io/badge/extension-prebuilt-1FA0A0.svg)](https://jupyterlab.readthedocs.io/en/stable/extension/extension_dev.html#prebuilt-extensions)

A custom **JupyterLab 4.x** theme that wraps your notebooks in the **Data4Now**
brand — navy primary, teal accents, magenta for emphasis, Montserrat for
chrome, Roboto for prose, JetBrains Mono for code.

![Data4Now JupyterLab theme — light mode](screenshots/preview-light.png)

Ships **two variants** registered with `ThemeManager`:

| Light                                           | Dark                                                     |
| ----------------------------------------------- | -------------------------------------------------------- |
| ![Light preview](screenshots/preview-light.png) | ![Dark preview](screenshots/preview-dark.png)            |
| **Data4Now** — paper background, navy chrome    | **Data4Now Dark** — ink surfaces, boosted teal & magenta |

## Layout

```
jupyterlab-d4n-theme/
├── package.json              ← npm + JupyterLab builder manifest
├── pyproject.toml            ← Python package (hatch-jupyter-builder)
├── tsconfig.json
├── install.json
├── src/
│   └── index.ts              ← plugin — registers themes with ThemeManager
├── style/
│   ├── index.css             ← LIGHT entry — layered atop JupyterLab base CSS
│   ├── index-dark.css        ← DARK entry
│   ├── variables.css         ← --jp-* tokens — light
│   ├── variables-dark.css    ← --jp-* tokens — dark
│   ├── index.js              ← style-only entry (prebuilt extensions)
│   └── images/
│       ├── logo.png          ← top-left lockup (light bg)
│       └── logo-dark.png     ← wordmark for dark menubar
├── screenshots/              ← README assets
└── jupyterlab_d4n_theme/     ← Python package — populated at build time
    └── __init__.py
```

## Install (end users — once published)

```bash
pip install jupyterlab-d4n-theme
```

Then open JupyterLab → **Settings → Theme → Data4Now** (or **Data4Now Dark**).

## Develop locally

Requires Python ≥ 3.8, JupyterLab ≥ 4.0, and Node ≥ 18.

```bash
# Install JupyterLab + the extension in editable mode
pip install -e .
jupyter labextension develop . --overwrite

# Build TypeScript + the federated bundle
jlpm install
jlpm build

# Run JupyterLab
jupyter lab
```

Iterate:

```bash
# Watch in one terminal
jlpm watch
# Restart JupyterLab in another
jupyter lab
```

To uninstall:

```bash
pip uninstall jupyterlab_d4n_theme
jupyter labextension uninstall jupyterlab-d4n-theme
```

## What you get

| Token group        | Mapped to                              |
| ------------------ | -------------------------------------- |
| `--jp-brand-*`     | Navy `#0F3D6E` family                  |
| `--jp-accent-*`    | Teal `#1FA0A0` family                  |
| `--jp-error-*`     | Magenta `#E63558` family (logo accent) |
| `--jp-layout-*`    | Paper / fog / mist neutrals            |
| `--jp-ui-font-*`   | Montserrat                             |
| `--jp-content-*`   | Roboto                                 |
| `--jp-code-font-*` | JetBrains Mono                         |

Plus chrome touches that aren't expressible via tokens alone:

- Navy top menubar with teal pillar accent (mirrors the logo)
- Data4Now wordmark replaces the Jupyter logo top-left
- Dark ink left sidebar with teal "active tab" stripe
- Teal cell collapser on the active cell

## Brand palette

| Swatch | Token             | Hex       | Role                          |
| ------ | ----------------- | --------- | ----------------------------- |
| 🟦     | `--d4n-navy`      | `#0F3D6E` | Primary chrome, brand color 1 |
| 🟦     | `--d4n-navy-deep` | `#082B52` | Hover/active, status bar bg   |
| 🟩     | `--d4n-teal`      | `#1FA0A0` | Accents, active cell stripe   |
| 🟩     | `--d4n-teal-deep` | `#167C7C` | Links, section eyebrows       |
| 🟥     | `--d4n-magenta`   | `#E63558` | Errors, emphasis (logo wedge) |
| ⬛     | `--d4n-ink`       | `#0B1F38` | Dark surface base             |
| ⬜     | `--d4n-paper`     | `#F4F6FA` | Light surface base            |

Full token map lives in [`style/variables.css`](style/variables.css)
(light) and [`style/variables-dark.css`](style/variables-dark.css) (dark).

## Tweaking

All design tokens live in **`style/variables.css`** (and `variables-dark.css`).
Edit a hex there and every notebook updates. Both files are heavily commented
so non-frontend folks can edit them safely.

After editing CSS, rebuild:

```bash
jlpm build
```

…or run `jlpm watch` in the background and refresh JupyterLab.

## Contributing

Issues and PRs welcome at
[github.com/data4now/jupyterlab-d4n-theme](https://github.com/data4now/jupyterlab-d4n-theme).
Before opening a PR:

1. Run `jlpm build` and confirm `jupyter lab` loads both themes cleanly.
2. Spot-check the launcher, a notebook with code/markdown cells, and the
   command palette in **both** light and dark variants.
3. Keep token names in sync between `variables.css` and `variables-dark.css`.

## License

BSD-3-Clause — see [LICENSE](LICENSE).
