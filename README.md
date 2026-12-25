# Portfolio

The personal site of Wee Jun Jeang. Built with Next.js, React and TypeScript.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Change the words

All text lives in `content/`. No code changes are needed.

| To change | Edit |
| --- | --- |
| Name, introduction, contact, CV | `profile.json` |
| Projects | `projects.json` |
| Skills | `skills.json` |
| Schools and the year slider | `education.json` |
| Jobs | `work.json` |
| Certificates | `certificates.json` |

The order of jobs and certificates in the file does not matter: the site puts the newest first.
An empty file hides its section and menu link. A mistake stops the build with a message that names
the file and the field, so a broken page never goes online.

### Add a certificate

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

### Add a job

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

### Add the CV

Put the PDF in `public/`, then add `"cv": "/wee-jun-jeang-cv.pdf"` to `profile.json`.
The Download CV button appears by itself.

## Publish

Every push to `main` builds the site and puts it on GitHub Pages: https://jujulka26.github.io/portfolio/

## Themes

Colors, font and pictures are in `themes/`. The page picks one with `data-theme` in `app/layout.tsx`.
