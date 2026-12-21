# Updated MDS Website — GitHub + Netlify Deployment (Roman Urdu)

## Sab se safe tareeqa
Aapka Netlify project agar isi GitHub repository se connected hai, to existing repository ki production branch (aksar `main`) mein changes push karne se Netlify khud build aur deploy start karta hai. Naya Netlify site create na karein aur repository disconnect na karein.

## Option A — GitHub Desktop (recommended)
1. GitHub Desktop install/open karein aur apne GitHub account mein sign in karein.
2. `File > Clone Repository` kholein aur repository `mahnoor91/mahnoor-digital-solution` select karke clone karein.
3. Clone folder ko File Explorer mein kholein.
4. Is ZIP ko extract karein. Extracted folder `mahnoor-digital-solution-main` ke andar ka project content clone folder mein copy karein. Windows overwrite poochay to **Replace the files in the destination** choose karein.
5. GitHub Desktop par wapas aayen. Changed files ki list check karein. Summary mein `Update MDS portfolio website` likhein.
6. **Commit to main** (ya repository ki production branch) par click karein, phir **Push origin** karein.
7. Netlify Dashboard > `mahnoor-digital-solution` > Deploys kholein. Naya deploy `Building` se `Published` tak complete hone dein.
8. Production URL ko incognito/private window mein khol kar homepage, portfolio, contact aur mobile view check karein.

## Option B — GitHub website se file upload
GitHub repository kholein, production branch select karein, `Add file > Upload files` choose karein. Updated files ko unke existing folder paths ke saath upload karein, overwrite changes review karein, phir commit karein. Agar browser folders ko sahi paths mein upload na kare to Option A use karein.

## Netlify build settings
Is project ki `netlify.toml` ke mutabiq:
- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `20`

Netlify mein existing build settings ko bila-wajah change na karein.

## Contact form email notification — zaroori final setup
Website ka form Netlify Forms ko submission bhejta hai. Aapke inbox mein email notification tabhi aayegi jab Netlify dashboard mein notification set ho:
1. Netlify site dashboard kholein.
2. Forms section mein `mds-contact` aur `mds-client-request` forms nazar aane chahiye.
3. Form notifications / email notifications settings kholein.
4. Email notification recipient mein `mahnoordigitalsolution987@gmail.com` add karein aur save karein.
5. Live site par apne kisi doosre email se test submission bhejein.
6. Netlify Forms submissions mein entry check karein aur Gmail Inbox/Spam dono check karein.

**Note:** Code mein email address dikhne ka matlab ye nahi ke Netlify notification pehle se configured hai. Notification ko dashboard mein verify karna lazmi hai. Kabhi bhi GitHub ya Netlify password, OTP ya API secret kisi ko share na karein.

## Rollback / wapas purani site
Agar naya deploy fail ho ya design issue aaye, Netlify > Deploys mein pichla successful production deploy khol kar `Publish deploy` se restore kiya ja sakta hai.
