# Streamit Movie Showcase

This project is a Netflix-style movie landing page built with plain HTML, JavaScript, prebuilt Tailwind CSS, and a small optional Node/Express backend.

## Project structure

- `index.html` - main frontend page
- `script.js` - frontend interactions and movie data
- `tailwind.css` - compiled Tailwind output used by the page
- `styles.css` - custom component styling
- `serve-static.js` - simple Node static file server for the frontend
- `server.js` - optional Express + MongoDB backend extracted from the source PDF

## Requirements

- Node.js 18+ recommended
- npm
- MongoDB only if you want to run the backend

## Run the frontend

The fastest way to run the project is to serve the static files with Node:

```powershell
node .\serve-static.js
```

Then open:

```text
http://127.0.0.1:8123
```

## If port 8123 is already in use

This repo is currently configured to use port `8123` in `serve-static.js`. If that port is busy:

1. Stop the process using it, or
2. Change this line in `serve-static.js`:

```js
const port = 8123;
```

to another free port such as `3000`, then run the server again.

## Run the backend

The backend is optional. It provides simple routes for:

- user registration
- login
- video upload
- listing videos

Before starting it, install the required packages:

```powershell
npm init -y
npm install express mongoose multer cors jsonwebtoken
```

Create the upload folder used by `multer`:

```powershell
New-Item -ItemType Directory -Force .\uploads
```

Make sure MongoDB is running locally, because `server.js` connects to:

```text
mongodb://127.0.0.1/netflix_pro
```

Then start the backend:

```powershell
node .\server.js
```

The backend listens on:

```text
http://127.0.0.1:5000
```

## Rebuild Tailwind CSS

The repo already includes a compiled `tailwind.css`, so you do not need a build step to view the frontend.

If you want to regenerate `tailwind.css` after editing classes, install Tailwind CLI and rebuild it manually:

```powershell
npm install -D tailwindcss
npx tailwindcss -i .\tailwind-input.css -o .\tailwind.css --watch
```

## Notes

- The frontend currently uses remote image assets hosted on the Streamit template CDN.
- There is no `package.json` committed in this repo yet, so npm dependencies are not pinned.
- You can also open `index.html` directly in a browser, but using `serve-static.js` is the safer option.
