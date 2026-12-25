<div align="center">

# Portfolio

**The personal site of Wee Jun Jeang, where every project can be tried on the page**

<p>
  <a href="https://github.com/Jujulka26/portfolio/actions/workflows/deploy.yml"><img alt="Deploy" src="https://img.shields.io/github/actions/workflow/status/Jujulka26/portfolio/deploy.yml?branch=main&style=flat-square&label=Deploy"></a>
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=nextdotjs&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Zod" src="https://img.shields.io/badge/Zod-3E67B1?style=flat-square&logo=zod&logoColor=white">
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
</p>

<p>
  <a href="https://jujulka26.github.io/portfolio/"><b>Visit the site</b></a> ·
  <a href="#demos">Demos</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#edit-the-content">Edit the content</a>
</p>

</div>


[![Home page with the title Software developer with a human-centered approach](docs/home.webp)](https://jujulka26.github.io/portfolio/)

## Features

- **Working demos:** each project page opens with a small version of the project that visitors can use
- **Real results:** shown in the form that suits the project, such as a model benchmark, a pipeline run or the people it helps
- **Light and Dark, and text size:** both are in the settings menu and are kept for the next visit
- **Smooth page changes:** a demo moves from Home to its own page. Visitors who ask their device for less motion get a normal page change
- **For every screen:** laptops, tablets and small phones, with keyboard control

| Project page | Results | Dark, with the settings menu |
|---|---|---|
| ![Counselor Matching page with its demo](docs/demo.webp) | ![Table that compares the machine learning models](docs/results.webp) | ![PawPal page in Dark with the settings menu open](docs/dark.webp) |

## Demos

The demos run in the browser and need no server. They are simplified versions of the real projects.

| Project | What to try |
|---|---|
| [Counselor Matching](https://jujulka26.github.io/portfolio/projects/counselor-matching) | Choose a topic, an approach and a session type, and see the ranking change |
| [PawPal](https://jujulka26.github.io/portfolio/projects/pawpal) | Swipe to adopt a pet or pass |
| [K8s Pipeline](https://jujulka26.github.io/portfolio/projects/k8s-pipeline) | Push code, or break a test first and see the release stop |
| [NeuroNurture](https://jujulka26.github.io/portfolio/projects/neuronurture) | Drag each shape to its outline |
| [Indoor Monitor](https://jujulka26.github.io/portfolio/projects/indoor-monitor) | Raise the temperature or gas until the fan and buzzer start |
| [Network Dashboard](https://jujulka26.github.io/portfolio/projects/network-dashboard) | Open the full prototype inside the page |

## How it works

```mermaid
flowchart LR
    json["Words and results<br/>content/*.json"] --> check{"Checked<br/>by Zod"}
    check -- "mistake" --> stop["Build stops and names<br/>the file and field"]
    check -- "correct" --> build["Next.js builds<br/>plain HTML files"]
    theme["Colors and pictures<br/>themes/"] --> build
    build -- "push to main" --> pages(["GitHub Pages"])
```

**Decisions worth knowing**

- **No server:** every page is built in advance as a plain file, so it opens fast and any host can serve it.
- **Content is separate from code:** a new certificate or job is a few lines of JSON.
- **A broken page never goes online:** typecheck, lint, content check and build must all pass before the site is published.
- **The look can be replaced:** layout is in `app/styles/`. Colors, fonts and pictures come from one theme file.

## Getting started

You need Node.js 22 or newer.

```bash
git clone https://github.com/Jujulka26/portfolio.git
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style |
| `npm run build` | Builds the site into `out/` |

## Edit the content

| To change | Edit in `content/` |
|---|---|
| Name, introduction, contact, CV | `profile.json` |
| Projects | `projects.json` |
| Skills | `skills.json` |
| Schools | `education.json` |
| Jobs | `work.json` |
| Certificates | `certificates.json` |

Jobs and certificates can be in any order, because the site puts the newest first. An empty file hides its section.

<details>
<summary><b>Add a certificate</b></summary>

```json
{
  "title": "Certificate name",
  "issuer": "Who gave it",
  "date": "2027-03",
  "detail": "One short line, optional",
  "link": "https://link-to-the-certificate, optional"
}
```

To show a file instead of a link, put it in `public/certificates/` and use `"link": "/certificates/my-file.pdf"`.

</details>

<details>
<summary><b>Add a job</b></summary>

```json
{
  "role": "Your role",
  "company": "Company name",
  "start": "2026-09",
  "end": null,
  "text": ["What you built and who uses it.", "What got better."],
  "tools": ["Next.js", "MySQL"]
}
```

`"end": null` means you still work there. `tools` is optional.

</details>

<details>
<summary><b>Add the CV</b></summary>

Put the PDF in `public/`, then add `"cv": "/wee-jun-jeang-cv.pdf"` to `profile.json`. The Download CV button appears by itself.

</details>

<details>
<summary><b>Change the theme</b></summary>

| Theme | File in `themes/` | Status |
|---|---|---|
| Neo-Swiss Brutalism | `neo-swiss.css` | In use |
| Modern | `premium.css` | Archived |

In `app/layout.tsx`, import the theme's file and set `data-theme`. The Dark colors of Neo-Swiss Brutalism are at the end of its file. Modern has one look only.

</details>

## Project structure

```
app/                pages and shared styles
components/         parts of the pages
components/demos/   the working demos
content/            all words and results
lib/                content check, demo logic and settings
themes/             colors, fonts and pictures of each look
public/projects/    screenshots of the projects
assets/             photos and their credits
```

## Credits

The photos of the pets and of the people on the first screen are free to use under CC0. See [the photo credits](assets/CREDITS.md).
