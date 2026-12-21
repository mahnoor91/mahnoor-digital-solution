# MDS updated website — deployment steps (Roman Urdu)

Is ZIP mein existing Vite/React project, approved MDS logo (`public/mds-logo.webp`), website pages, portfolio links, Netlify configuration aur deployment guide shamil hain.

## Existing GitHub + Netlify par update

1. ZIP ko download karke Windows mein **Extract All** karein.
2. Extracted folder `mahnoor-digital-solution-main` kholein. Is ke andar `package.json`, `src`, `public`, `index.html` aur `netlify.toml` nazar aane chahiye.
3. Apni existing GitHub repository `mahnoor91/mahnoor-digital-solution` ko GitHub Desktop se local computer par clone/open karein. Nayi repository ya naya Netlify project na banayein.
4. Extracted folder ke **andar ka tamam content** (folder khud nahi) existing cloned repository folder mein copy karein. Windows poochay to **Replace files in destination** select karein.
5. GitHub Desktop mein changed files review karein. Summary: `Update MDS website with approved logo and final source` likhein.
6. **Commit to main** aur phir **Push origin** karein.
7. Netlify dashboard mein existing `mahnoor-digital-solution` site ke **Deploys** tab par jaa kar latest production deploy ko `Published` hone dein.
8. Live website par Home, About, Services, Portfolio, Contact aur mobile view test karein.

## Important contact-form note

Contact forms Netlify Forms ke liye configured hain. Inbox email notification tabhi aayegi jab Netlify Forms notification settings mein `mahnoordigitalsolution987@gmail.com` add ho. Is setting ko dashboard mein check karke live test submission bhejna zaroori hai. Code mein email address hona notification setup ka proof nahi hai.

## Existing Netlify build settings

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20`

GitHub/Netlify passwords, OTPs ya API keys kisi ke saath share na karein.
