/* Redemption Parts Finder — Firebase web config for the comments + star-rating
   system (see ~/workspace/parts-finder/project.md, "SEO PAGE ENGAGEMENT").
   STATUS 2026-12-21: PLACEHOLDER. De creates the Firebase project under his own
   Google account (steps in
   ~/workspace/parts-finder/comments-ratings-2026-12-21/SETUP-FOR-DE.md) and the
   real values from Project Settings -> "Your apps" -> Web app go here.
   These values are public page identifiers, not secrets — the gate is enforced
   by Firebase Authentication + Firestore security rules, not by hiding this.
   While apiKey contains "REPLACE", assets/engage.js stays completely dormant:
   it renders nothing and changes nothing on the page. */
window.RMS_FIREBASE_CONFIG = {
  apiKey: "REPLACE_WITH_FIREBASE_API_KEY",
  authDomain: "REPLACE_WITH_PROJECT_ID.firebaseapp.com",
  projectId: "REPLACE_WITH_PROJECT_ID",
  storageBucket: "REPLACE_WITH_PROJECT_ID.appspot.com",
  messagingSenderId: "REPLACE_WITH_SENDER_ID",
  appId: "REPLACE_WITH_APP_ID"
};
