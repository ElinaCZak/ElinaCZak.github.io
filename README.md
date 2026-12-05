# Elina Zak: Personal site

A personal site built with plain HTML, CSS and JavaScript. There are no frameworks and no build step.
Live address (once published): **https://elinaczak.github.io/**

## What each file does

| File | What it's for | Will you edit it? |
|---|---|---|
| `js/content.js` | **All the main page's text**: about, results, research, projects, coursework, contact. | **Yes, this is the main one** |
| `index.html` | The main page's skeleton: section headings, menu, and the link-preview tags. | Rarely |
| `css/style.css` | How everything looks: colours and fonts (at the top), spacing, and the phone layout. | Sometimes |
| `js/main.js` | Builds the main page from `content.js`. Also runs the LaTeX, phone menu, fade-ins and nav highlight. | No |
| `js/hero-animation.js` | The curve and tangent line behind your name. | Only to tweak it |
| `taylor.html` | The Taylor Series Visualizer page. | Rarely |
| `js/taylor.js` | The visualizer's math (coefficients, Horner's method) and graph drawing. | Only to add functions |
| `css/taylor.css` | Extra styles for the visualizer. | Rarely |
| `favicon.svg`, `apple-touch-icon.png` | The ∫ tab icon and the iPhone home-screen icon. | No |
| `images/og-image.png` | The preview image shown when the link is shared (1200×630). | If you redesign it |
| `Zak_2026_Who_Is_Generative_AI_For_PREPRINT.pdf` | Your preprint, opened by "Read preprint". | When you swap in the OSF DOI link (in `content.js`) |
| `resume.pdf` | Your resume. **Add this file yourself.** | When it changes |

## Preview it

- Double-click `index.html`. It opens in your browser. After you save an edit, press **F5** to refresh.
- Or, in VS Code: install **Live Server**, then right-click `index.html` → **Open with Live Server**.
- To see the phone layout: press **F12**, then **Ctrl+Shift+M**.
- The visualizer accepts settings in the address, e.g. `taylor.html?f=ln&a=0&n=8` (`f` is `sin`, `cos`, `exp` or `ln`).

## Common edits (in `js/content.js`)

- **Fill a placeholder link.** Paste the URL between the quotes. Any link left as `""` shows "(link coming soon)".
- **Add a favourite result.** Copy a `{ name, formula, note }` block. In formulas, double every backslash: `\frac` becomes `\\frac`.
- **Add a course.** Add `{ code: "MATH 237", name: "Calculus 3 for Honours Mathematics" },` to a term.
- **Finish a "Building next" project.** Delete it from `buildingNext` and add a full entry to `projects`.
- **If the page goes blank**, there's probably a missing comma or quote. Press F12 → **Console** to find the line.

## Put it online with GitHub Pages (free)

1. On GitHub (signed in as **ElinaCZak**), click **+ → New repository**. Name it exactly `ElinaCZak.github.io` and make it **Public**.
2. Click **uploading an existing file**. Drag in everything **except** the empty `Personal Site` file: `index.html`, `taylor.html`, `favicon.svg`, `apple-touch-icon.png`, `resume.pdf`, `Zak_2026_Who_Is_Generative_AI_For_PREPRINT.pdf`, `README.md`, and the `css`, `js` and `images` folders. Click **Commit changes**.
3. Go to **Settings → Pages**. Choose **Deploy from a branch**, then **main** and **/ (root)**, and click **Save**.
4. After a minute or two, visit https://elinaczak.github.io/
5. **Check the link preview:** paste your URL into LinkedIn's Post Inspector (linkedin.com/post-inspector). It also refreshes LinkedIn's cached copy after you make changes.
