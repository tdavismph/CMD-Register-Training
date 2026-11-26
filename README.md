# CMD Register Training

An interactive training manual for the [CBIO Cardiometabolic Disease Register](https://tdavismph.github.io/cmd-register/), organised by role. Directions are on the left; the learner does each task in the Register itself, on example data, on the right. The manual checks what was done and answers at once.

- `index.html`, `app.css`, `app.js`: the manual.
- `lessons.js`: the course. A lesson with `steps` is built; one without is listed as planned.
- `outline.html`: the outline of all the planned lessons.
- `server/training.sql`: optional. Run once in the Supabase SQL editor of the **cmd-register** project to keep scores on the server, so that the leader board is real and an Administrator, Promoter or Trainer can see who has completed what. Without it, scores stay on each learner's device.

The manual must be served from the same site as the Register (tdavismph.github.io), because it reads the Register in the other pane. Turn on GitHub Pages for this repository (Settings, Pages, Deploy from a branch, main, root), then open https://tdavismph.github.io/CMD-Register-Training/.

Status: 12 of 46 lessons are built. The Register's optional tuberculosis and HIV parts are not taught in this version.
