# OT Nursing Theory Programme (for all theatre staff)

Two separate areas — **Must Know Policies** and **OT Work Instructions** — each with its own modules, final exam and certificate.
**Search & Ask AI** searches every document; the AI assistant answers only from the matching passages (see `ai-worker/README.md` to switch it on; without it the assistant quotes the documents).

Study each policy / work instruction step by step (every procedure with its reason), practise with flashcards and
order-the-steps games, pass the quiz (80%) and the final exam, then print the theory certificate.
"Ask the documents" answers questions by quoting the documents word for word (no AI guessing, no server).

## Publish on GitHub Pages
1. Create a repository and upload everything in this folder (keep the `docs` and `assets` folders).
2. Settings > Pages > Source: "Deploy from a branch" > main / (root) > Save.
3. Open https://USERNAME.github.io/REPO/

## Add a new policy or work instruction
1. Copy `docs/wi-024.js` to e.g. `docs/wi-030.js`; change the id (`SRC["wi-030"]`) and replace the text.
   Section types: `text`, `list`, `procedure` (groups of rows: `R("1.1","Procedure","Rationale")`; `"="` = same reason as the row above).
2. Add an entry in `modules.js` (same id; `section` is "policy" (Must Know Policies) or "wi" (OT Work Instructions); summary, key numbers, scenario questions).
3. Add `<script src="docs/wi-030.js"></script>` in `index.html` (before `modules.js`).
Lessons, flashcards, ordering games, "why" questions, the full-document page and the chatbot are all built automatically.

Settings (pass mark, exam length, refresher months): `site.js`.
Progress is saved in each person's own browser. Certificate: Print > Save as PDF, then the Head Nurse signs.

Created by Yousuf Al Busaidi — 11764
