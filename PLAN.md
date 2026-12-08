# Build Plan — PCAP Prep

**PCAP Prep — Python Certification Made Simple.** An interactive, self-study web app for the **PCAP™ – Certified Associate Python Programmer** exam. The main target is **PCAP-31-04**. A switch adds the older **PCAP-31-03** (§3b).
It is the twin of PCEP Prep (`../PCEP_prep`, https://mhoffmann-wbs.github.io/PCEP_prep/): the engine (runner, quiz engine, flashcards, visualizer, tooling, deploy) was copied from there on 2026-12-07, and the content is written fresh for PCAP.
The footer and README say: "Not affiliated with or endorsed by the Python Institute. PCAP is a trademark of the Python Institute."

Authoritative sources (where they disagree with this plan, they win):
- PCAP overview (31-04): https://pythoninstitute.org/pcap
- PCAP-31-04 syllabus (blueprint v1.5, revised 2026-11-02): https://pythoninstitute.org/pcap-exam-syllabus
- PCAP-31-03 overview: https://pythoninstitute.org/pcap-31-03 · syllabus (last updated 2022-03-07): https://pythoninstitute.org/pcap-31-03-exam-syllabus. Active until **2027-11-30**.
- 31-03 vs. 31-04 candidate guide (PDF): https://openedg.org/assets/6aec778f8f52c323184479.pdf
- Free course to link from lessons: Python Essentials 2 on Edube, https://edube.org/study/pe2

---

## 1. Decisions so far

| Topic | Decision |
|---|---|
| Name | **PCAP Prep**, slogan "Python Certification Made Simple". Repo `github.com/mhoffmann-wbs/PCAP_prep` → `https://mhoffmann-wbs.github.io/PCAP_prep/`. |
| Built from | A copy of PCEP Prep's code with fresh content (no shared library). Fixes to the engine are ported by hand between the two repos. |
| Exams | 31-04 is the default; 31-03 is selectable through the exam-track switch (§3b). |
| Audience | Learners at PCEP level who study on their own. Lessons assume PCEP knowledge (loops, lists, dicts, functions, basic `try`/`except`, files, `math`/`random`) and link to the PCEP Prep app for refreshers instead of re-teaching it. |
| Language | English |
| Theme | Varied everyday topics (library loans, recipes, weather stations, a pet shelter, invoices…). No running storyline. |
| Lessons | Full teaching lessons, one per objective. Python Essentials 2 is linked as an extra resource; PCEP Prep is linked for prerequisites. |
| Hands-on | Pyodide in the browser: Playground, auto-graded exercises, step-through visualizer, interactive `input()` (all inherited from PCEP Prep). |
| Running question code | In practice mode only after the answer has been checked; never in the mock exam. |
| Item types | Single-select, multi-select, gap fill, ordering, and code insertion (same five kinds as PCEP Prep). |
| Bank size | About **12 per core objective** (§4). |
| Section 6 (31-04) | Full treatment: lessons, scenario-based items and flashcards for collaboration and AI topics; exercises only where code runs (6.1.x). |

## 2. Exam facts the app must mirror (PCAP-31-04)

| Fact | Value | App consequence |
|---|---|---|
| Items | 42 | The mock exam has 42 items, **one per objective** (the syllabus lists 1 item per objective). |
| Time | 65 min | Countdown, flag for review, review screen. |
| Pass | 72% | A plain percentage; all-or-nothing scoring; the result is labelled an estimate. |
| Item types | "Single-select, multiple-select, interactive, code-based, and scenario-based" | Same item union as PCEP Prep. |
| Report | Section weights are "blueprint scoring weights and may differ from question-count percentages" | Results per section and objective. |
| Validity | 5 years · retake after 15 days | Exam-day guide. (31-03: lifetime validity, 70% pass, 40 items, 65 min.) |

## 3. Blueprint → content map (PCAP-31-04)

6 sections, 42 objectives. Objective ids follow the syllabus (`"4.5.2"`); sub-point ids are `<objectiveId>.<n>`. Titles and sub-points in `blueprint.ts` are verbatim.

| Section | Weight | Items | Objectives |
|---|---|---|---|
| 1 Modules and Packages | 12% | 5 | 1.1.1 import forms, aliases, `*`, namespaces · 1.1.2 `dir()`, `sys.path` · 1.2.1 user modules, `__name__`, `__pycache__` · 1.2.2 packages, `__init__.py` · 1.3.1 PyPI, `pip`, `requirements.txt` |
| 2 Exceptions | 12% | 5 | 2.1.1 `except` order, tuples, `as` · 2.1.2 `else`/`finally` · 2.1.3 hierarchy, `args` · 2.1.4 `raise`, re-raise, propagation · 2.2.1 custom exceptions |
| 3 Strings | 9.5% | 4 | 3.1.1 ASCII/Unicode/UTF-8, `str` vs `bytes`, `ord`/`chr` · 3.2.1 immutability, comparison · 3.2.2 `is...()` methods · 3.2.3 `find`/`index`/`rfind`/`rindex`, `count`, `startswith`, `sorted` |
| 4 Object-Oriented Programming | 28.5% | 12 | 4.1.1 four pillars · 4.1.2 class components · 4.2.1 class vs instance variables · 4.2.2 `__dict__`, name mangling · 4.3.1 methods, `self`, `__str__` · 4.4.1 `hasattr`/`getattr` · 4.4.2 `__name__`/`__module__`/`__bases__` · 4.5.1 single inheritance, `super()` · 4.5.2 multiple inheritance, MRO, diamonds · 4.5.3 `isinstance`, `is` · 4.6.1 `__init__` · 4.6.2 safe initialization, mutable defaults |
| 5 Advanced Python Constructs and I/O | 24% | 10 | 5.1.1 list/set/dict comprehensions · 5.1.2 nested comprehensions · 5.2.1 `match-case` · 5.2.2 loop `else` · 5.3.1 lambdas · 5.3.2 `map`/`filter` · 5.3.3 closures · 5.4.1 streams, modes · 5.4.2 text/binary files, `bytearray` · 5.4.3 `pathlib` |
| 6 Testing, Debugging, Collaborative Development, and AI Assistance | 14% | 6 | 6.1.1 unit tests, `assert` · 6.1.2 debugging · 6.2.1 repositories, branches, merges · 6.2.2 issues, reviews, CI · 6.3.1 AI-assisted coding · 6.3.2 validating AI output |

## 3b. PCAP-31-03 track

Same model as PCEP Prep's 30-02 track. Learners pick the exam on the start page; the choice filters blueprint view, lessons list, practice pools, mock exam and readiness.

**Extras** (ids `x.1`–`x.8`, written for this app, `source` names the 31-03 objective) cover what 31-03 tests and 31-04 doesn't:

| Id | Extra objective | 31-03 source |
|---|---|---|
| x.1 | `math`: `ceil`, `floor`, `trunc`, `factorial`, `hypot`, `sqrt` | 1.2 |
| x.2 | `random`: `random`, `seed`, `choice`, `sample` | 1.3 |
| x.3 | `platform`: `platform`, `machine`, `processor`, `system`, `version`, `python_implementation`, `python_version_tuple` | 1.4 |
| x.4 | Public and private module variables (`_name`, `from … import *`), the shebang line | 1.5 |
| x.5 | `assert` and `AssertionError` | 2.1 |
| x.6 | String methods `split()`, `join()`, `strip()` (and their variants) | 3.3 |
| x.7 | Escape sequences, iterating over strings, `in`/`not in` | 3.1, 3.2 |
| x.8 | `open()`/`close()` without `with`, `errno` and its values | 5.5 |

**Profiles** in `blueprint.ts`:
- **31-04**: 6 sections, 42 objectives, 42 items in 65 min, pass 72%.
- **31-03**: 5 sections (1 = 12%, 6 items · 2 = 14%, 5 · 3 = 18%, 8 · 4 = 34%, 12 · 5 = 22%, 9), 40 items in 65 min, pass 70%. A section's pool is the matching 31-04 objectives that 31-03 covers **plus** its extras (1: x.1–x.4 · 2: x.5 · 3: x.6, x.7 · 5: x.8). Its mock draws each section's syllabus count from that pool.
- **31-04 only** (tagged `exams: ['31-04']`): objectives 1.3.1, 5.2.1, 5.2.2, 5.4.3 and all of section 6; sub-points 1.2.1.5 (circular imports), 3.2.3.4 (`count`/`startswith`/`endswith`), 4.4.1.3 (`getattr`), 4.6.2.4 (mutable defaults), 5.1.2.5 (flatten with unpacking). The 31-03 syllabus is coarse, so these tags are a judgement call: recheck them against the candidate guide PDF before writing items for those sub-points.
- **Feature guard** (`features.ts`): 31-04-only code features are `match`, loop `else` and `pathlib`; 31-03-only ones are `platform` and `errno`. Set and dict comprehensions are 31-04-only too, but they share sub-point 5.1.1.1 with list comprehensions, so they can't be tagged apart and aren't guarded; keep them to a minority of the 5.1.x items. `math`, `random`, f-strings and the rest of PCEP-level Python are allowed on both tracks (PCEP knowledge is assumed).

**Learner toggles** work as in PCEP Prep: "Include 31-03 topics" for practice and for the mock (off by default on 31-04, forced on in the 31-03 mock). The extended 31-04 mock is 42 + 8 = 50 items in about 77 min, with the extras scored in a separate row.

## 4. Question bank

**Targets.** 12 items per core objective (about **504**), 9 per extra (about 72), and at least 3 per sub-point. Write the heaviest sections first: 4 (28.5%), 5 (24%), then 6, 1, 2, 3.

Item kinds and authoring rules are inherited from PCEP Prep (`schema.ts`, `quality.ts`, `verify.ts`): every stated output is checked in Pyodide in two hash seeds, and the anti-giveaway checks run over the bank.

**PCAP-specific item notes:**
- **Modules and packages** (1.x, x.4): items can ship `files` (e.g. `shop/__init__.py`, `shop/cart.py`) that are written into the work folder before the run, so imports of user modules and packages are verified for real. The harness must drop those modules from `sys.modules` between runs.
- **`pip`, `sys.path` contents, `platform` values, `__pycache__` file names**: environment-dependent; write concept items without a claimed output.
- **Section 6.2/6.3**: scenario items (single, multi, order) with no code; their keys are reviewed by hand.
- **OOP**: favour code-reading items (trace the MRO, class vs. instance attributes, `__dict__` contents); dicts print in insertion order, so `__dict__` output is deterministic.

## 5. Learn: lessons

One MDX lesson per objective (42 + 8 extras), same structure as PCEP Prep: `## Big idea`, `## Walkthrough`, `## Predict the output`, `## Common mistakes`, `## Exam traps`, `## Try it`. Lessons may link to the matching PCEP Prep lesson for prerequisites.

## 6. Do: exercises

1–2 exercises per objective (about 60), `function` or `io` kind, with `files` for module, package and file-I/O exercises. Section 6: exercises for 6.1.1 (write `assert`-based tests) and 6.1.2 (find and fix a bug); none for 6.2/6.3.

## 7. Architecture

Unchanged from PCEP Prep (Vite, React, TS, Tailwind v4, React Router, Zod, MDX, Vitest, oxlint, self-hosted Pyodide, GitHub Pages under `/PCAP_prep/`). See CLAUDE.md.

## 8. Phases

0. **Scaffold** (2026-12-07): copy the engine from PCEP Prep, rebrand, rename the tracks (`31-04`/`31-03`), write `blueprint.ts` (both profiles, verbatim objectives, extras, tags) and `features.ts`, replace PCEP content with one reference file per content type, adapt the tests. Coverage tests (a lesson and 4+ flashcards per objective) are skipped until their phases are done.
1. **Runner for modules** (done 2026-12-07): `files` may contain folders and are importable as modules and packages; every run starts with a clean `sys.modules` and the original `sys.path`; bytecode goes to `__pycache__` as in CPython; tracebacks keep the learner's module frames; the error explainer covers import, name-mangling, MRO, method-without-`self`, `FileExistsError`, `UnicodeEncodeError` and `AssertionError`. Found: under Emscripten `errno` numbers and `platform` values differ from a real machine (CLAUDE.md, Gotchas).
2. **Lessons** (done 2026-12-07): all 42 + 8, written in parallel per section, then reviewed for prose errors and missing traps (about 75 findings fixed). The lesson coverage test is on. Open question: 5.1.2.5 ("flatten … using the unpacking feature") is taught both as `[*a, *b]` and as unpacking into a call (`itertools.chain(*rows)`); recheck if official sample items show what is meant.
3. **Question bank** (done 2026-12-08): 598 items (12–15 per core objective, 9–10 per extra; at least 3 per sub-point), written in parallel per section, then reviewed by five independent reviewers who ran code for the keys the tests can't check. No wrong keys were found; about 50 fixes (two-right-answer options, a copy-paste error, misleading explanations, tag leaks, padded distractors). The review also found that item `files` were never shown to the learner: they now appear above the code. `getattr` joined the feature guard.
4. **Exercises** (done 2026-12-08): 62 (1–2 per objective, none for 6.2.x/6.3.x; 1.3.1 parses a `requirements.txt`, x.3 checks only the types of `platform` values), written in parallel per section, then reviewed: checks rewritten from lambda tricks to plain `:=` sequences, `re` dropped from a solution, and exercise `files` are now shown with their contents.
5. **Flashcards** (done 2026-12-08): 202 cards (4–5 per core objective, 3–4 per extra; concept cards for 6.2/6.3), written section by section; the coverage test is on. `**bold**` in card text now renders (the reference card already used it).
6. **Guides and polish** (done 2026-12-08): the exam-day guide was rechecked against the live PCAP, 31-03 and testing-policy pages (added: coding items on 31-03, unlimited retakes, 31-04 release date, 31-03 credentials keep lifetime validity, the 31-04 passing standard note); the cheat sheet gained section 6, `match`/loop `else`/`pathlib`/`bytearray`, introspection, and the `__all__`/`errno` extras, with 31-04-only parts marked. `blueprint.ts` matches the live 31-04 syllabus word for word.

**After 2027-11-30**: drop the 31-03 profile and extras, or hide them behind a "retired exam" note.
