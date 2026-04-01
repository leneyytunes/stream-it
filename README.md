# Streamit Movie Showcase

This project is a Netflix-style movie page. The main thing in this repo is the frontend demo, which you can run locally in a browser.

If you only want to view the page, use the frontend steps below and ignore the backend section.

## Quick start for non-developers

### What you need

- Node.js installed on your computer
- A terminal such as PowerShell on Windows

If you do not already have Node.js, install the current LTS version from the official Node.js website first.

### Fastest way to open the project

1. Open PowerShell.
2. Go to this project folder.
3. Run this command:

```powershell
node .\serve-static.js
```

4. Open this address in your browser:

```text
http://127.0.0.1:8123
```

You should now see the Streamit movie page.

## Full step-by-step version

### 1. Open the project folder

If PowerShell is not already open inside this folder, run:

```powershell
cd "C:\Users\Leni\OneDrive\Documents\GitHub\stream-it"
```

### 2. Start the local website

Run:

```powershell
node .\serve-static.js
```

If it works, PowerShell will show a message that includes:

```text
Static server running at http://127.0.0.1:8123
```

### 3. Open the site in your browser

Paste this into your browser:

```text
http://127.0.0.1:8123
```

### 4. Stop the local website later

When you are done, go back to the PowerShell window and press `Ctrl + C`.

## If something does not work

### `'node' is not recognized`

Node.js is not installed, or Windows does not see it yet. Install Node.js, then close and reopen PowerShell and try again.

### Port 8123 is already in use

This project uses port `8123` by default.

Open [serve-static.js](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/serve-static.js) and change:

```js
const port = 8123;
```

to another number such as:

```js
const port = 3000;
```

Then run the server again and open the matching browser address:

```text
http://127.0.0.1:3000
```

### Can I just double-click `index.html`?

Usually yes, but using the local server is safer and closer to how the page is meant to run.

## Optional backend

You do not need this section just to view the movie page.

Only use the backend if you want to experiment with login, registration, upload routes, or MongoDB.

### Extra things you need for the backend

- MongoDB running on your computer
- npm

### Install backend packages

Run these commands in PowerShell:

```powershell
npm init -y
npm install express mongoose multer cors jsonwebtoken
```

### Create the uploads folder

Run:

```powershell
New-Item -ItemType Directory -Force .\uploads
```

### Make sure MongoDB is running

This backend connects to:

```text
mongodb://127.0.0.1/netflix_pro
```

### Start the backend

Run:

```powershell
node .\server.js
```

The backend will be available at:

```text
http://127.0.0.1:5000
```

## Project files

- [index.html](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/index.html) - main page
- [script.js](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/script.js) - page behavior and movie data
- [styles.css](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/styles.css) - custom styling
- [tailwind.css](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/tailwind.css) - compiled Tailwind CSS used by the page
- [serve-static.js](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/serve-static.js) - simple local web server
- [server.js](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/server.js) - optional backend

## Rebuilding Tailwind CSS

Most people can skip this section. The project already includes a ready-to-use [tailwind.css](/C:/Users/Leni/OneDrive/Documents/GitHub/stream-it/tailwind.css) file.

If you change Tailwind classes and want to rebuild the CSS, run:

```powershell
npm install -D tailwindcss
npx tailwindcss -i .\tailwind-input.css -o .\tailwind.css --watch
```

## Notes

- The page uses remote image assets from the Streamit template CDN.
- There is currently no committed `package.json`, so installed packages are not pinned.
