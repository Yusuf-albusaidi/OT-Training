/* ===== Site settings ===== */
window.SITE = {
  title: "OT Nursing Theory Programme",
  tagline: "Learn · Refresh · Certify",
  hospital: "Sultan Qaboos University Hospital",
  department: "Operating Theatre",
  passMark: 80,
  examQuestions: 20,
  refreshMonths: 12,
  aiEndpoint: "",   // paste your Cloudflare Worker URL here to switch the AI assistant on (see ai-worker/README)
  demo: true,       // DEMO MODE: unlocks every exam and adds a one-click sample certificate. Set to false for real staff use.
  credit: "Created by Yousuf Al Busaidi — 11764"
};
window.SRC = {};      // verbatim documents (docs/*.js)
window.MODULES = [];  // modules (modules.js)
/* helper to write a procedure row: n = step no., p = procedure, r = rationale ("=" means same reason as the step above) */
window.R = function(n,p,r,o){ var x={n:n,p:p,r:r||""}; if(o) for(var k in o) x[k]=o[k]; return x; };
