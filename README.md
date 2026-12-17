# AutoCrew Agents website

A one-page website for GitHub Pages. No build step: just upload the files.

## Files

- `index.html` — the page layout
- `style.css` — colours and layout
- `config.js` — **all your text, links, prices and demos live here**
- `script.js` — fills the page from `config.js` (no need to edit)

## Make it yours

Open `config.js`. Every word, link and number on the site comes from there. Anything that starts with `EDIT:` shows with a dashed orange outline until you replace it.

- `email`: leave it `""` and the contact section sends visitors to Upwork. Add an address and an email form appears instead.
- `heroFacts` and `stats`: short facts and figures. Use only numbers anyone can check on your Upwork profile.
- `services`: each has an `icon` (`chat`, `agent`, `flow` or `model`), a short `text`, up to three `points` and a `price` line.
- `tools`: the chips under the services.
- `demos`: each has a `title`, the `problem` it solves, `tags` and a `media` picture in the `demos` folder. When a demo's code is on GitHub, put its link in `repo` and the "Code coming soon" label turns into a "Code on GitHub" button. Add `live` if people can try it online. You can swap a thumbnail for a GIF or an `.mp4` recording.
- `quotes`: leave empty until you have reviews you can quote with the client's permission. The site then links to your Upwork reviews instead.

## Put it online with GitHub Pages

1. Create a new public repository on GitHub, for example `your-username.github.io`.
2. Upload these files to it.
3. In the repository, go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute or two the site is live at `https://your-username.github.io/`.
