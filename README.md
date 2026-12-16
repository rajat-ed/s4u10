# Science4U Grade 10

A study and revision companion for Grade 10 Science and Technology, following the CDC Nepal Grade 10 Science and Technology curriculum. It supports classroom teaching and practical work; it does not replace them. It is one web page (`index.html`) with folders of photos and 3D model files. No accounts, no server code, no tracking. Progress is saved in the browser on the student's own device.

## Opening it

- **On the web:** upload the contents of this folder to a GitHub repository and turn on GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root). The site address will be `https://<username>.github.io/<repository>/`.
- **Without internet:** unzip `Science4U-site.zip` and double-click `index.html`. Everything works offline, including the 3D models.

To update a live site after changes, usually only `index.html` needs replacing. Upload `photos/` or `models/` again only if images or models were added.

## What is inside

- **19 units, 89 lessons**, matching the units of the curriculum, for going over what was taught in class. Each lesson has a Quick look box, a Think first question, text, real photos or diagrams, and at least one interactive.
- **119 interactives**: simulations with sliders (pendulum, free fall with air resistance, lenses and the eye, total internal reflection, electromagnetic induction, orbits), virtual labs, sorters, step-throughs, data explorers, an interactive periodic table, Punnett squares, a sound editor and 3D models (DNA, heart and lungs, atoms, molecules).
- **Review and practice for every unit**: key terms, common mistakes, worked examples, flashcards, practice quiz, mistake bank, revision card, printable notes and sources.
- **Revision hub** (`#revision`): spaced-repetition flashcards (five boxes), a quiz builder by unit, outcome and question type, a mistake bank that clears a question after two correct answers in a row, readiness by curriculum outcome (red, amber, green), a timed practice paper in the style of the SEE exam with self-marking for written answers, a day-by-day revision planner, and a list of items marked for revision.
- **Present mode** for teachers to show a lesson or simulation on a classroom screen, from any unit page. Arrow keys, Page Up and Page Down (presentation clickers), swipe and F for full screen.
- **Teacher mode** (`#teacher` or `index.html?teacher=1`): which curriculum outcomes the site supports, with activities that are done in class marked as such.
- **Settings**: light or dark theme, three text sizes, lite mode for slow devices, reset progress.

## Folder structure

```
index.html          the whole site (built from src/)
photos/             photographs and illustrations (photos/sm/ holds 640 px copies for phones)
models/             three.js, GLTFLoader and the heart-and-lungs model (.gltf.json and .gltf.js for offline use)
src/                source files joined by tools/build.py
tools/build.py      builds index.html and checks the script for syntax errors
```

## Editing

Edit files in `src/`, then run `python3 tools/build.py` (needs Python 3 and Node.js for the syntax check).

- `src/20_curriculum.js`: curriculum outcomes, activities, assessments and hours.
- `src/40_u01.js` … `src/58_u19.js`: one file per unit, holding its lessons, glossary, formulas, common mistakes, worked examples, practice questions, revision card and interactives (`IX.name = {…}`).
- `src/32_sources.js`: data sources for each unit and the "last checked" month.
- `src/figlist.txt`: picture registry (key | source repository | file | label | alt text).
- `src/00_head.html` and `src/05_extra.css`: page shell and styles. `src/10_core.js`, `src/15_ixkit.js`, `src/85_revision.js`, `src/90_app.js` and `src/91_app.js`: engine, interactive toolkit, revision system and app.

Lesson blocks: `p`, `h3`, `list`, `olist`, `table`, `box`, `think`, `note`, `help`, `ix` (interactive), `fig`, `figs`. Use `[[Term]]` for a glossary pop-up and `**bold**` for key words.

## Data sources

Statistics name their source and year on the chart and on each unit's Sources page (checked December 2026). They include: WHO STEPS survey Nepal 2019, DNPWC wildlife counts (rhino 2021, tiger 2022, snow leopard 2025), NOAA Mauna Loa carbon dioxide, WMO State of the Global Climate 2025, ICIMOD HIWISE 2023, Nepal Electricity Authority installed capacity, Nepal Telecommunications Authority MIS reports and ITU ICT Development Index 2026.

The practice paper follows the SEE pattern of 1-, 2-, 3- and 4-mark groups at half length. It is not the official specification grid.

## Credits and licences

- Photographs and scientific illustrations: OpenStax Biology 2e, Anatomy and Physiology 2e, College Physics 2e, Chemistry 2e and Astronomy 2e (Rice University), CC BY 4.0. The full list is on the Image credits page.
- Heart and lungs 3D model: BodyParts3D, © The Database Center for Life Science, CC BY-SA 2.1 Japan.
- three.js r128 and GLTFLoader: MIT licence.
- Molecule coordinates generated with RDKit (BSD licence).
- Simulations, charts and diagrams drawn in code: made for Science4U.
