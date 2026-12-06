# Her Journey in Medicine
React + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide. Progress saves in the browser (localStorage).

## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/

## Deploy
Upload `dist/` to Netlify (drag and drop), or connect the repo to Vercel/Netlify (build `npm run build`, output `dist`). It uses hash links and relative paths, so GitHub Pages works too.

## Make it hers
- Her letter and name: edit `DEF` in `src/sections/Letter.tsx` and the default name `'Doctor'` (used in `useLocal('to', ...)` in App, Home and Letter) before deploying. She can also tap **Edit letter** herself; edits are saved only in her own browser.
- Cards, quiz, terms, organs, quotes: edit `src/lib.tsx`.
- Secret: tap the stethoscope logo five times.
