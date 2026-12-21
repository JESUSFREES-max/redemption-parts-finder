/* Redemption Parts Finder — SEO page engagement: star rating + comments.
   Standard block on every SEO / De's Pick page (De, 2026-12-21). One shared
   file; every page just carries <div id="rms-engage"></div> plus the two
   script tags (firebase-config.js, then this file). See
   ~/workspace/parts-finder/project.md, "SEO PAGE ENGAGEMENT".

   Gate (De's anti-sabotage rule): rating and commenting BOTH require a
   Google sign-in (Firebase Authentication, Google provider). One rating per
   Google account per page — the vote document id IS the user's uid, so a
   re-rate overwrites instead of stacking. Abuse is attributable to an
   account, and De removes any entry from the Firebase console.

   Moderation (De, 2026-12-21): profanity and explicit/perverted content are
   AUTO-DELETED at submission — the filter below runs before anything is
   written and the poster gets a plain notice; the same core word list is
   also enforced server-side in the Firestore security rules, so a write
   that bypasses this page's JavaScript is still rejected.

   While firebase-config.js still holds placeholder values this file is
   dormant: it renders nothing and touches nothing on the page. */
(function () {
  'use strict';

  /* ---------------- profanity / explicit-content filter ---------------- */
  // Core list (lowercase stems). Matching runs on leet-normalized tokens;
  // stems marked in RMS_BAD_PREFIX match as a token prefix (e.g. porn*).
  var RMS_BAD_WORDS = [
    'fuck', 'shit', 'bitch', 'asshole', 'bastard', 'whore', 'slut', 'cunt',
    'dick', 'cock', 'pussy', 'nigger', 'nigga', 'faggot', 'bullshit',
    'shithead', 'dumbass', 'jackass', 'penis', 'vagina', 'boobs', 'tits',
    'blowjob', 'handjob', 'jizz', 'orgasm', 'hardcore', 'gangbang',
    'dildo', 'vibrator', 'molest', 'rapist', 'pedophile', 'incest',
    'nude', 'nudes', 'horny', 'erection', 'semen', 'anus', 'retard'
  ];
  var RMS_BAD_PREFIX = ['porn', 'masturbat', 'motherfuck', 'fuck'];
  // Strongest terms are also checked against the letter-joined string, so
  // "f.u.c.k" / "f u c k" style spacing tricks still get caught.
  var RMS_JOINED_CHECK = ['fuck', 'shit', 'cunt', 'nigger', 'nigga', 'porn', 'bitch', 'whore'];

  function rmsNormalizeToken(tok) {
    return tok.toLowerCase()
      .replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e')
      .replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't')
      .replace(/@/g, 'a').replace(/\$/g, 's')
      .replace(/[^a-z]/g, '');
  }

  function rmsIsProfane(text) {
    if (!text) return false;
    var raw = String(text).split(/[^a-zA-Z0-9@$]+/);
    var tokens = [];
    for (var i = 0; i < raw.length; i++) {
      var t = rmsNormalizeToken(raw[i]);
      if (t) tokens.push(t);
    }
    for (var k = 0; k < tokens.length; k++) {
      var tok = tokens[k];
      for (var w = 0; w < RMS_BAD_WORDS.length; w++) {
        if (tok === RMS_BAD_WORDS[w]) return true;
      }
      for (var p = 0; p < RMS_BAD_PREFIX.length; p++) {
        if (tok.indexOf(RMS_BAD_PREFIX[p]) === 0) return true;
      }
    }
    // Split-letter tricks ("f u c k", "f.u.c.k", "fu ck"): look at runs of
    // consecutive short tokens (<=3 letters); if a run joins into a core
    // term, it was a broken-up bad word. Ordinary short words next to clean
    // long words ("wish it", "shi take") do not form such a run.
    var run = '';
    var runCount = 0;
    function flushRun() {
      if (runCount >= 2) {
        for (var j = 0; j < RMS_JOINED_CHECK.length; j++) {
          if (run.indexOf(RMS_JOINED_CHECK[j]) !== -1) return true;
        }
      }
      run = ''; runCount = 0;
      return false;
    }
    for (var m = 0; m < tokens.length; m++) {
      if (tokens[m].length <= 3) { run += tokens[m]; runCount++; }
      else if (flushRun()) return true;
    }
    return flushRun();
  }
  window.RMS_PROFANITY = { isProfane: rmsIsProfane };

  /* ---------------- dormant until De's Firebase config lands ----------- */
  var cfg = window.RMS_FIREBASE_CONFIG;
  if (!cfg || !cfg.apiKey || cfg.apiKey.indexOf('REPLACE') !== -1) {
    if (window.console && console.info) {
      console.info('[rms-engage] Firebase config not set yet — comments/ratings dormant.');
    }
    return;
  }

  var mount = document.getElementById('rms-engage');
  if (!mount) return;

  var slug = (window.location.pathname.split('/').pop() || 'index')
    .replace(/\.html$/i, '') || 'index';

  /* ---------------- styles (site palette: navy / gold / slate) --------- */
  var css = [
    '.rms-engage{max-width:880px;margin:0 auto 18px;background:#ffffff;border:1px solid #d3dce4;border-radius:10px;padding:24px 22px;box-sizing:border-box;font-family:"Segoe UI",system-ui,-apple-system,"Helvetica Neue",Arial,sans-serif;color:#1c2b3a}',
    '.rms-engage h2{margin:0 0 6px;font-size:1.28rem;line-height:1.3;color:#0f2439;font-weight:800}',
    '.rms-engage .rms-rule{width:52px;height:3px;background:#b48327;border-radius:2px;margin:0 0 16px}',
    '.rms-engage p{margin:0 0 12px;line-height:1.6}',
    '.rms-engage .rms-muted{color:#4b5d6e;font-size:.95rem}',
    '.rms-engage .rms-avg{font-size:1.05rem;font-weight:700;color:#0f2439}',
    '.rms-stars{display:inline-flex;gap:4px;vertical-align:middle;margin:4px 0 8px}',
    '.rms-stars button{background:none;border:none;padding:4px;cursor:pointer;font-size:1.7rem;line-height:1;color:#94a3b8;font-family:inherit}',
    '.rms-stars button.rms-on{color:#0f2439}',
    '.rms-stars button:disabled{cursor:default;opacity:.55}',
    '.rms-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;background:#0f2439;color:#fff;font-weight:700;font-size:.95rem;padding:10px 18px;border-radius:7px;border:1px solid #0f2439;cursor:pointer;font-family:inherit;line-height:1.3}',
    '.rms-btn:hover{background:#0b1a2b}',
    '.rms-btn.rms-ghost{background:#fff;color:#0f2439;border:1.5px solid #0f2439}',
    '.rms-btn.rms-small{min-height:38px;padding:7px 13px;font-size:.88rem}',
    '.rms-engage textarea{width:100%;box-sizing:border-box;border:1px solid #d3dce4;border-radius:7px;padding:11px 12px;font:inherit;font-size:.97rem;line-height:1.5;color:#1c2b3a;background:#fff;min-height:84px;resize:vertical}',
    '.rms-engage textarea:focus{outline:2px solid #b48327;outline-offset:1px}',
    '.rms-notice{background:#fef2f2;border:1px solid #b91c1c;color:#7f1d1d;border-radius:7px;padding:11px 14px;font-size:.94rem;margin:0 0 12px}',
    '.rms-ok{background:#f0fdf4;border:1px solid #16a34a;color:#14532d;border-radius:7px;padding:11px 14px;font-size:.94rem;margin:0 0 12px}',
    '.rms-comment{border-top:1px solid #e2e8f0;padding:13px 2px 3px}',
    '.rms-comment .rms-who{font-weight:700;color:#0f2439;font-size:.95rem}',
    '.rms-comment .rms-when{color:#64748b;font-size:.85rem;font-weight:400}',
    '.rms-comment .rms-text{margin:4px 0 8px;white-space:pre-wrap;word-wrap:break-word}',
    '.rms-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0 4px}',
    '.rms-del{background:none;border:none;color:#b91c1c;font-weight:700;cursor:pointer;font-family:inherit;font-size:.86rem;padding:4px 2px;text-decoration:underline;text-underline-offset:3px}'
  ].join('\n');
  var styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  /* ---------------- DOM scaffold --------------------------------------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  mount.className = 'rms-engage';
  var h = el('h2', null, 'Rate this page & leave a note');
  var rule = el('div', 'rms-rule');
  var invite = el('p', null,
    'Own this car? Spot something wrong? Rate this page and tell us — De reads every one.');
  var fine = el('p', 'rms-muted',
    'Ratings and comments take a Google sign-in first — that keeps drive-by spam off the page. ' +
    'One rating per account per page, and you can change yours any time. ' +
    'Profanity and explicit content are removed automatically.');
  var avgLine = el('p', 'rms-avg', 'Loading ratings…');
  var starsRow = el('div', 'rms-stars');
  var authRow = el('div', 'rms-row');
  var noticeBox = el('div');
  var formWrap = el('div');
  var listWrap = el('div');
  mount.appendChild(h); mount.appendChild(rule); mount.appendChild(invite);
  mount.appendChild(avgLine); mount.appendChild(starsRow);
  mount.appendChild(authRow); mount.appendChild(noticeBox);
  mount.appendChild(fine); mount.appendChild(formWrap); mount.appendChild(listWrap);

  var starBtns = [];
  for (var s = 1; s <= 5; s++) {
    (function (val) {
      var b = el('button', null, '★');
      b.type = 'button';
      b.setAttribute('aria-label', 'Rate ' + val + ' of 5 stars');
      b.addEventListener('click', function () { rate(val); });
      starsRow.appendChild(b);
      starBtns.push(b);
    })(s);
  }

  function notice(msg, ok) {
    noticeBox.innerHTML = '';
    if (msg) noticeBox.appendChild(el('p', ok ? 'rms-ok' : 'rms-notice', msg));
  }
  function paintStars(myVote, avg) {
    for (var i = 0; i < starBtns.length; i++) {
      var shown = myVote || avg || 0;
      starBtns[i].className = (i < Math.round(shown)) ? 'rms-on' : '';
    }
  }

  /* ---------------- Firebase wiring ------------------------------------ */
  var FB_VER = '10.12.2';
  var FB_BASE = 'https://www.gstatic.com/firebasejs/' + FB_VER + '/';
  var auth = null, db = null, user = null;
  var F = null; // firestore module
  var myVote = 0, avgCache = 0;

  function votesCol() { return F.collection(db, 'pages', slug, 'votes'); }
  function commentsCol() { return F.collection(db, 'pages', slug, 'comments'); }

  function renderAuth() {
    authRow.innerHTML = '';
    formWrap.innerHTML = '';
    if (!user) {
      var b = el('button', 'rms-btn', 'Sign in with Google to rate or comment');
      b.type = 'button';
      b.addEventListener('click', signIn);
      authRow.appendChild(b);
      for (var i = 0; i < starBtns.length; i++) starBtns[i].disabled = true;
      paintStars(0, avgCache);
      return;
    }
    var who = el('span', 'rms-muted', 'Signed in as ' + (user.displayName || user.email || 'reader'));
    var out = el('button', 'rms-btn rms-ghost rms-small', 'Sign out');
    out.type = 'button';
    out.addEventListener('click', function () { F.signOut(auth); });
    authRow.appendChild(who); authRow.appendChild(out);
    for (var j = 0; j < starBtns.length; j++) starBtns[j].disabled = false;
    paintStars(myVote, avgCache);
    // comment form
    var ta = document.createElement('textarea');
    ta.maxLength = 1000;
    ta.placeholder = 'Your note — what worked, what was wrong, what the next owner should know…';
    ta.setAttribute('aria-label', 'Write a comment');
    var row = el('div', 'rms-row');
    var post = el('button', 'rms-btn', 'Post comment');
    post.type = 'button';
    post.addEventListener('click', function () { postComment(ta); });
    row.appendChild(post);
    formWrap.appendChild(ta); formWrap.appendChild(row);
  }

  function signIn() {
    notice('');
    var provider = new F.GoogleAuthProvider();
    F.signInWithPopup(auth, provider).catch(function (err) {
      // Popup blocked / unsupported (some phones): fall back to redirect.
      if (err && (err.code === 'auth/popup-blocked' ||
                  err.code === 'auth/cancelled-popup-request' ||
                  err.code === 'auth/operation-not-supported-in-this-environment')) {
        F.signInWithRedirect(auth, provider);
      } else if (err && err.code !== 'auth/popup-closed-by-user') {
        notice('Sign-in did not go through — please try again.');
      }
    });
  }

  function loadVotes() {
    return F.getDocs(votesCol()).then(function (snap) {
      var sum = 0, n = 0;
      myVote = 0;
      snap.forEach(function (d) {
        var v = d.data() && d.data().stars;
        if (typeof v === 'number' && v >= 1 && v <= 5) {
          sum += v; n++;
          if (user && d.id === user.uid) myVote = v;
        }
      });
      avgCache = n ? (sum / n) : 0;
      if (n) {
        avgLine.textContent = '★ ' + avgCache.toFixed(1) + ' / 5 from ' + n +
          (n === 1 ? ' reader' : ' readers') +
          (myVote ? ' — your rating: ' + myVote + ' (tap a star to change it)' : '');
      } else {
        avgLine.textContent = '☆ No ratings yet — be the first to score this page.';
      }
      paintStars(myVote, avgCache);
    }).catch(function () {
      avgLine.textContent = 'Ratings could not load just now — please refresh.';
    });
  }

  function rate(val) {
    if (!user) { signIn(); return; }
    notice('');
    var ref = F.doc(db, 'pages', slug, 'votes', user.uid);
    F.setDoc(ref, {
      stars: val,
      name: user.displayName || '',
      updatedAt: F.serverTimestamp()
    }).then(function () {
      myVote = val;
      notice('Thank you — your rating is in.', true);
      loadVotes();
    }).catch(function () {
      notice('Your rating did not save — please try again.');
    });
  }

  function fmtDate(ts) {
    try {
      var d = ts && ts.toDate ? ts.toDate() : null;
      return d ? d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    } catch (e) { return ''; }
  }

  function loadComments() {
    var q = F.query(commentsCol(), F.orderBy('createdAt', 'desc'), F.limit(50));
    return F.getDocs(q).then(function (snap) {
      listWrap.innerHTML = '';
      if (snap.empty) {
        listWrap.appendChild(el('p', 'rms-muted', 'No comments yet.'));
        return;
      }
      snap.forEach(function (d) {
        var c = d.data() || {};
        var box = el('div', 'rms-comment');
        var who = el('div', 'rms-who');
        who.appendChild(document.createTextNode(c.name || 'Reader'));
        var when = fmtDate(c.createdAt);
        if (when) {
          var w = el('span', 'rms-when', ' · ' + when);
          who.appendChild(w);
        }
        box.appendChild(who);
        box.appendChild(el('p', 'rms-text', c.text || ''));
        if (user && c.uid === user.uid) {
          var del = el('button', 'rms-del', 'Delete my comment');
          del.type = 'button';
          del.addEventListener('click', function () {
            F.deleteDoc(F.doc(db, 'pages', slug, 'comments', d.id)).then(loadComments);
          });
          box.appendChild(del);
        }
        listWrap.appendChild(box);
      });
    }).catch(function () {
      listWrap.innerHTML = '';
      listWrap.appendChild(el('p', 'rms-muted', 'Comments could not load just now — please refresh.'));
    });
  }

  function postComment(ta) {
    var text = (ta.value || '').trim();
    if (!user) { signIn(); return; }
    if (!text) { notice('Write a note first, then post.'); return; }
    // AUTO-DELETE RULE (De, 2026-12-21): profanity / explicit content never
    // gets written — it is refused right here, before any save, and the
    // Firestore rules refuse the same words server-side as a backstop.
    if (rmsIsProfane(text)) {
      notice('That comment was removed for language — profanity and explicit content are deleted automatically here. Please keep it clean and try again.');
      return;
    }
    notice('');
    F.addDoc(commentsCol(), {
      uid: user.uid,
      name: user.displayName || 'Reader',
      text: text,
      createdAt: F.serverTimestamp()
    }).then(function () {
      ta.value = '';
      notice('Thank you — your comment is posted.', true);
      loadComments();
    }).catch(function () {
      notice('Your comment did not save — please try again.');
    });
  }

  Promise.all([
    import(FB_BASE + 'firebase-app.js'),
    import(FB_BASE + 'firebase-auth.js'),
    import(FB_BASE + 'firebase-firestore.js')
  ]).then(function (mods) {
    var appMod = mods[0];
    var authMod = mods[1];
    F = mods[2];
    // auth helpers live on the auth module; hang them on F for brevity
    F.GoogleAuthProvider = authMod.GoogleAuthProvider;
    F.signInWithPopup = authMod.signInWithPopup;
    F.signInWithRedirect = authMod.signInWithRedirect;
    F.getRedirectResult = authMod.getRedirectResult;
    F.onAuthStateChanged = authMod.onAuthStateChanged;
    F.signOut = authMod.signOut;
    var app = appMod.initializeApp(cfg);
    auth = authMod.getAuth(app);
    db = F.getFirestore(app);
    F.getRedirectResult(auth).catch(function () {});
    renderAuth();
    loadVotes();
    loadComments();
    F.onAuthStateChanged(auth, function (u) {
      user = u || null;
      renderAuth();
      loadVotes();
      loadComments();
    });
  }).catch(function () {
    avgLine.textContent = 'Ratings and comments could not load — please check your connection and refresh.';
    authRow.innerHTML = '';
  });
})();
