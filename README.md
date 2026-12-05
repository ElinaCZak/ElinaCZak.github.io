# Elina Zak: Personal site

A personal site built with plain HTML, CSS and JavaScript. There are no frameworks and no build step.
Live address (once published): **https://elinaczak.github.io/**

## What each file does

| File | What it's for | Will you edit it? |
|---|---|---|
| `index.html` | **All the main page's text** (about, results, research, projects, coursework, contact), plus the menu and link-preview tags. | **Yes, this is the main one** |
| `css/style.css` | How everything looks: colours and fonts (at the top), spacing, and the phone layout. | Sometimes |
| `js/main.js` | The interactive extras only: renders the LaTeX, runs the phone menu, fade-ins and nav highlight. The page still reads fine without it. | No |
| `js/hero-animation.js` | The curve and tangent line behind your name. | Only to tweak it |
| `taylor.html` | The Taylor Series Visualizer page. | Rarely |
| `js/taylor.js` | The visualizer's math (coefficients, Horner's method) and graph drawing. | Only to add functions |
| `css/taylor.css` | Extra styles for the visualizer. | Rarely |
| `favicon.svg`, `apple-touch-icon.png` | The ∫ tab icon and the iPhone home-screen icon. | No |
| `images/og-image.png` | The preview image shown when the link is shared (1200×630). | If you redesign it |
| `Zak_2026_Who_Is_Generative_AI_For_PREPRINT.pdf` | Your preprint, opened by "Read preprint". | When you swap in the OSF DOI link (in `index.html`) |
| `resume.pdf` | Your resume. **Add this file yourself.** | When it changes |

## Preview it

- Double-click `index.html`. It opens in your browser. After you save an edit, press **F5** to refresh.
- Or, in VS Code: install **Live Server**, then right-click `index.html` → **Open with Live Server**.
- To see the phone layout: press **F12**, then **Ctrl+Shift+M**.
- The visualizer accepts settings in the address, e.g. `taylor.html?f=ln&a=0&n=8` (`f` is `sin`, `cos`, `exp` or `ln`).

## Common edits (all in `index.html`)

Each section starts with a banner comment like `<!-- ===== PROJECTS ===== -->`. Press **Ctrl+F** to jump to one.

- **Change a link.** Edit the address inside `href="..."`. For example, to switch "Read preprint" to the OSF DOI, replace the PDF file name with the DOI link.
- **Add a favourite result.** Copy one `<div class="result">` block and change its text. Write the formula between `$$ ... $$` in normal LaTeX, with single backslashes (`\frac`).
- **Add a course.** Copy one `<li>` line inside a term and change the code and name.
- **Add a project.** Copy one `<article class="project">` block. If the project was listed under "Building next", delete it there.
- **If something looks broken**, a tag was probably left unclosed. VS Code highlights matching tags when you click on one.

## Put it online with GitHub Pages (free)

1. On GitHub (signed in as **ElinaCZak**), click **+ → New repository**. Name it exactly `ElinaCZak.github.io` and make it **Public**.
2. Click **uploading an existing file**. Drag in everything **except** the empty `Personal Site` file: `index.html`, `taylor.html`, `favicon.svg`, `apple-touch-icon.png`, `resume.pdf`, `Zak_2026_Who_Is_Generative_AI_For_PREPRINT.pdf`, `README.md`, and the `css`, `js` and `images` folders. Click **Commit changes**.
3. Go to **Settings → Pages**. Choose **Deploy from a branch**, then **main** and **/ (root)**, and click **Save**.
4. After a minute or two, visit https://elinaczak.github.io/
5. **Check the link preview:** paste your URL into LinkedIn's Post Inspector (linkedin.com/post-inspector). It also refreshes LinkedIn's cached copy after you make changes.
