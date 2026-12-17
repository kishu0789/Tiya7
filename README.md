# Tiya Kachhadiya — Graphic Design Portfolio

A static portfolio website built with HTML, CSS and vanilla JavaScript.

## Run locally
Open this folder in VS Code and use the Live Server extension, or open `index.html` in a browser.

## Deploy to Vercel
1. Create a new GitHub repository.
2. Upload **the contents of this folder** to the repository root (not the ZIP file itself).
3. In Vercel, choose **Add New → Project** and import that GitHub repository.
4. Keep Framework Preset as **Other**. Leave Build Command and Output Directory empty; the site files are at the repository root.
5. Click **Deploy**.

## Images
All image assets are stored in `assets/images/` and referenced by relative paths in the HTML pages. Keep the folder structure unchanged.

## Main pages
- `index.html` — home
- `photoshop.html` — Photoshop work
- `coreldraw.html` — CorelDRAW work
- `illustrator.html` — Illustrator work
- `contact.html` — contact form

## Contact form
See `google-apps-script.gs` and the existing setup notes for connecting the form to Google Sheets. Add your deployed Apps Script web-app URL to `script.js` where `ENQUIRY_ENDPOINT` is defined.
