# CMD Register Training

An interactive training manual for the [CBIO Cardiometabolic Disease Register](https://tdavismph.github.io/cmd-register/), organised by role. Directions are on the left; the learner does each task in the Register itself, on example data, on the right. The manual checks what was done and answers at once.

- `index.html`, `app.css`, `app.js`: the manual.
- `lessons.js`: the course (with `lessons2.js` to `lessons6.js`; `lessons5.js` is the KPC survey track). A lesson with `steps` is built; one without is listed as planned.
- `outline.html`: the outline of all the planned lessons.
- `server/training.sql`: optional. Run once in the Supabase SQL editor of the **cmd-register** project to keep scores on the server, so that the leader board is real and an Administrator, Promoter or Trainer can see who has completed what. Without it, scores stay on each learner's device.

The manual must be served from the same site as the Register (tdavismph.github.io), because it reads the Register in the other pane. Turn on GitHub Pages for this repository (Settings, Pages, Deploy from a branch, main, root), then open https://tdavismph.github.io/CMD-Register-Training/.

Status: All 61 lessons are built. Lesson 2.4b (Warning signs since the last visit, for Leader Neighbors) came with builds 0.45 and 0.46 of the Register; in every other lesson the practice copy answers "Is any of these happening now?" Yes, so that those lessons run as written. Lesson 5.11 (Pulse surveys, for the Administrator) and a note at the end of lesson 2.5 came with build 0.44 of the Register (`lessons8.js`). Lesson T.1 (track T, for the Translator, and optional for the Administrator) came with build 0.42 of the Register: the Translations tab, the rules for translating health messages, and the On/Off and Reviewed switches. Lesson E.4 (the edge of the project area, for Enumerators) and notes in 4.6, 5.4 and 5.5 came with build 0.39.1. Lesson S.4 (the boundary of the project area) came with build 0.39 of the Register, with a note in the Enumerators' first census lesson. The KPC survey track (K.1 to K.5) for Enumerators came with builds 0.32 and 0.33 of the Register. `lessons6.js` adds lesson 5.10 (the Administrator's side of the KPC survey) and the Survey supervisor's track (S.1 to S.3), for build 0.34. The Register's optional tuberculosis and HIV parts are not taught in this version.
