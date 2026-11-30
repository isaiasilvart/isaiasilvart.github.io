# Isaias Correia Silva — Portfolio

Personal portfolio of **Isaias Correia Silva**, art teacher, painter and photographer based in Praia, Cabo Verde.

A static site built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Features

- Interactive painting canvas on the first screen (mouse or touch)
- Paint-inspired design: brush-shaped titles, hand-cut edges, textured paper background
- Portuguese / English switch
- Artwork gallery with a lightbox viewer
- Experience, education, awards, languages and tools
- Responsive, keyboard friendly, respects reduced-motion settings

## Structure

```
portfolio/
├── index.html    page content
├── style.css     design and layout
├── script.js     canvas, language switch, gallery
├── obra-1.jpg …  your artworks (same folder as index.html)
└── README.md
```

## Add your artworks

1. Copy your images next to `index.html` (JPG or PNG; around 1200 px wide is enough).
2. Open `script.js` and edit the `works` list at the top:

```js
{ file: "my-mural.jpg", title: { pt: "Mural", en: "Mural" }, color: "#2a3fa8" }
```

If an image file is missing, a colored paint patch is shown instead.

## Edit the text

- Portuguese text is in `index.html`.
- English text is in the `EN` object in `script.js`. Each key matches a `data-i18n` attribute in the HTML.
- Contact links are in the Contact section of `index.html`.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish on GitHub Pages

1. Create a repository on GitHub (for example `isaiassilva.github.io`).
2. Upload all the files, including the pictures.
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/`.

If the repository is not named `<username>.github.io`, the site will be at `https://<your-username>.github.io/<repository-name>/`.

## Credits

Design and content: Isaias Correia Silva. Fonts: [Caveat Brush](https://fonts.google.com/specimen/Caveat+Brush) and [Karla](https://fonts.google.com/specimen/Karla) via Google Fonts.
