# AutoCrew Agents website

A one-page website for GitHub Pages. No build step: just upload the files.

## Files

- `index.html` — the page layout
- `style.css` — colours and layout
- `config.js` — **all your text, links, prices and demos live here**
- `script.js` — fills the page from `config.js` (no need to edit)

## Make it yours

Open `config.js`. Anything that starts with `EDIT:` is a placeholder and shows on the site with a dashed orange outline. Replace the whole text, including `EDIT:`, and the outline disappears.

- Agency name: `name` (it updates the menu, footer and browser tab).
- Prices: change each `price`.
- Demos: for each demo, set `title`, `problem`, `repo`, and `media` (for example `demos/support-bot.gif` after you upload that file into a `demos` folder). Add a `live` link if the demo can be tried online.
- Proof: use only your real Upwork numbers and real client reviews.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `your-username.github.io`.
2. Upload these files to it.
3. In the repository, go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site is live at `https://your-username.github.io/`.
