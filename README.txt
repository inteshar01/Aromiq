# AROMIQ — Clean Fixed Frontend

This is a fresh replacement frontend built to avoid the missing React/import issues in the earlier folder.

## Requirements
- Install Node.js LTS from https://nodejs.org/
- VS Code (optional)

## Run on Windows
1. Extract this ZIP.
2. Open the extracted `AROMIQ_FIXED` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   npm install

5. Then run:

   npm run dev

6. Open the local URL Vite prints (usually http://localhost:5173).

## Included pages
- Home
- Discover (select accords to find matching perfumes)
- Catalogue (search and filter)
- Sign in (demo form only)
- Admin (add/delete demo perfume records)

## Notes
- This is a frontend demonstration. It does not yet connect to a real backend or database.
- Sample perfume data is fictional/demo data.
- Admin changes are held in React state and reset when the page reloads.
- Do not use the demo login form for real credentials.
