# hanzi

Mandarin Steps · 好好学习 天天向上

A static Mandarin learning site with English and Latin American Spanish explanations.

- `dist/` contains the site, learning content, and optional cloud progress integration.
- `media/` contains the audio and stroke data. To prepare a checkout locally, run `cat media/hanzi-media-* | tar -xz -C dist`, then start `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.
- Run `node scripts/check-book-learning.mjs` after unpacking the media to check the content and application.
- To publish on GitHub, select **GitHub Actions** as the source in **Settings → Pages** and run **Deploy Mandarin Steps**.

## Progress and Google sign-in

Progress is saved in the browser. Open **Progress** next to the language buttons to export or import a JSON backup. To move from the previous site, export there from the browser with your progress and import on the new site. Keep the backup if you have different saved writing on each site.

Google sign-in and optional account backups use Firebase Authentication and Cloud Firestore. Until Firebase is configured, the site works with browser storage and backup files.

1. Register a Web App in Firebase, enable Google as a sign-in provider, and add the site's hostname, such as `greytailang.github.io`, to Authentication's authorized domains.
2. Create the Firestore database and deploy the repository's `firestore.rules`. Those rules restrict each progress document to its authenticated owner.
3. Set `firebaseProgressConfig` in `dist/firebase-config.js` to the public Web App configuration and redeploy. Keep service-account credentials and OAuth client secrets out of the repository.
4. Test Google sign-in, then use **Save to account** and **Restore from account**. Cloud backups are explicitly saved by the learner and include saved writing. Existing drafts are preserved in their destination if the same lesson has different text.
