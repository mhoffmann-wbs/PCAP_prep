# PCAP Prep — Python Certification Made Simple

A free, self-study web app for the **PCAP™ – Certified Associate Python Programmer** exam, for learners who already know PCEP-level Python. It targets **PCAP-31-04** and can switch to **PCAP-31-03** (on sale until 2027-11-30).

- **Learn**: one teaching lesson per syllabus objective.
- **Check**: practice questions in five formats, plus a timed mock exam.
- **Do**: real Python in the browser through [Pyodide](https://pyodide.org), with a playground and auto-graded exercises.

Live site: https://mhoffmann-wbs.github.io/PCAP_prep/ · Twin app for the entry-level exam: [PCEP Prep](https://mhoffmann-wbs.github.io/PCEP_prep/)

## Develop

```sh
npm install
npm run dev      # copies the Pyodide runtime into public/pyodide/, then starts Vite
npm test         # content tests and unit tests (Vitest)
npm run lint     # oxlint
npm run build    # type-check and build into dist/
```

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

## Sources

- PCAP-31-04 syllabus: https://pythoninstitute.org/pcap-exam-syllabus
- PCAP-31-03 syllabus: https://pythoninstitute.org/pcap-31-03-exam-syllabus
- Free course: [Python Essentials 2](https://edube.org/study/pe2)

All questions are written for this app.

---

Not affiliated with or endorsed by the Python Institute. PCAP is a trademark of the Python Institute.
