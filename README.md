# Type Garden

Type, and a garden grows from your letters.

**Live demo:** https://typegarden-umber.vercel.app

## What it does
Type Garden is a playful typing toy. As you type, stems and flowers grow from your letters on a black canvas. Space cuts the stems, backspace withers them. It turns plain typing into a small living garden.

## Features
- Letters grow into stems and flowers as you type
- Space cuts stems, backspace withers them
- Poster mode with controls, plus regrow option
- Copy and share friendly output
- Responsive layout for smartphones, with large touch targets
- Everything runs in the browser, no account needed

## Tech stack
- Single-file HTML, CSS, and vanilla JavaScript (bundled)
- Canvas based rendering
- Hosted on Vercel

## Run locally
No build step needed.

```bash
git clone https://github.com/uditshroti69/typegarden.git
cd typegarden
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. You can also just open `index.html` directly.

## Usage
1. Open the live demo or your local copy.
2. Start typing and watch the garden grow.
3. Press space to cut stems, backspace to wither them.
4. On a phone, tap the typing area and use your keyboard.

## Project structure
- `index.html` - the whole app: markup, styles, bundled assets, and logic
- `favicon.svg` - site icon
- `source.txt` - source notes

## Build your own version
Fork the repo, edit `index.html`, and deploy the folder to any static host such as Vercel, Netlify, or GitHub Pages. Try new flower colours, growth speeds, or letter behaviours.

## Contributing
Issues and pull requests are welcome. Please test on both desktop and a small phone screen before submitting.

## License
No license file yet. Ask the author before reusing the code commercially.

Made by [Udit Shroti](https://uditshroti.in)
