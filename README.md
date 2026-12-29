# Fahad Faheem Portfolio

A React portfolio with a small Node.js/Express contact-message API and SQLite storage. Supplied portrait, certificates, and LifeLink project screenshots are in `public/assets`, and the project cards link to their repositories. The downloadable CV is a redacted copy with the phone number, date of birth, and residential address removed.

## Requirements

- Node.js 22.13 or newer (uses the built-in `node:sqlite` module)
- npm

## Development

Install dependencies once:

```powershell
npm install
```

In separate terminals, start the API and Vite:

```powershell
npm run server
```

```powershell
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The Vite development server proxies `/api` requests to the Node API on port 3000.

## Production build

```powershell
npm run build
npm start
```

The production server serves the generated `dist` directory and the contact API on `http://localhost:3000`. Set `PORT` to change the server port. Set `DATA_DIR` to choose a persistent directory for `portfolio.sqlite`; the default is `instance` in the project folder.

## Contact messages

The contact API validates every field and stores valid messages in SQLite. It applies a basic per-IP rate limit and returns success only after the database insert succeeds. No SMTP delivery is configured. The SQLite database is intentionally ignored by Git.

## Verification

```powershell
npm test
npm run build
```
