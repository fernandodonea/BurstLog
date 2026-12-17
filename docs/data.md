# Data

BurstLog does not have its own human data yet. Until we do, we work with three
existing sources. None of them is our human group, because they all use a
different language, task or population. Each one has a specific job in the
project:

| Source | Language | Writers | Task | What we use it for |
|---|---|---|---|---|
| Pro-TEXT, annotated v0.2 (children) | French | 33 pupils, about 8–11 years | narrative and argumentative texts | learning what real logs look like, data cleaning, burst and revision annotation |
| KLiCKe | English | adults (to check in `demographic_info.csv`) | argumentative essays + typing tests | practice data to test the pause analysis before we have participants |
| Hall et al. (2024), 32 students | English | 32 university students | argumentative essays | the method we follow and the values we compare against |

Our own data (planned) is described at the end.

---

## 1. Pro-TEXT – annotated corpus v0.2 (children's texts)

**Source.** https://pro-text.huma-num.fr/le-projet/ (Miletic et al., 2022).
The full Pro-TEXT project has 422 French texts in five subcorpora. The
annotated release we downloaded (`data/Pro-TEXT_annotated_corpus_v0.2.zip`)
contains only the children's texts. They were recorded with Inputlog.

**What is in the archive.**
- `csv/` – 45 files, one per text, for example `P03C6N1_db_merged.csv`.
  - `P03` = pupil, `CE2` / `CM2` / `C6` = school year, `N` / `E` = narrative or
    argumentative, the last digit = first or second text.
  - The files are **tab-separated**, even though the extension is `.csv`.
  - One row is one typed or deleted character. The main columns are `st_time`, `end_time`,
    `pause` (ms since the previous key), `event` (the character), `pos`,
    `doc_len`, `type_op`, `charStatus` (False if the character was deleted
    later), then token, lemma, POS and dependency annotation.
  - The annotation columns hold several values, written as `0=…|1=…|…`. We still
    need to work out exactly what the indices mean (see the PDF).
- `conll/` – the same texts in CoNLL format.
- `Pro-TEXT annotated corpus v0.2.pdf` – the documentation.

**Size.**

| | CE2 | CM2 | C6 | Total |
|---|---|---|---|---|
| Approximate age | 8 | 10 | 11 | |
| Pupils | 13 | 9 | 11 | 33 |
| Texts | 19 | 13 | 13 | 45 (22 narrative, 23 argumentative) |
| Median keystrokes per text | 307 | 651 | 581 | 24,799 keystrokes in all |
| Median pause (ms) | 889 | 421 | 297 | 421 |
| Median burst, 2 s threshold (letters) | 2 | 4 | 6 | |

**Is it valid?** Some pauses are missing. This is expected: the first key of a
text has no earlier key, and when several characters are deleted at once only
the first one gets a pause. There are also very long pauses: more than 600
over 10 s, 22 over a minute, and the longest is about 3.5 minutes. The log
does not tell us whether the child was thinking, talking or looking for a key.

**Why it matters for us.**
- **Now:** it was our first contact with real keystroke logs. The exploratory
  analysis in the midterm report is based on it.
- **Cleaning rules.** It taught us to use medians rather than means, and that
  we need a rule for missing and extreme pauses before any model is fitted.
- **Thresholds.** The 2 s threshold mostly captures slow typing for an 8-year
  old. This is why we will report bursts with 1, 2 and 3 s thresholds and not
  rely on one value.
- **Revisions.** Pro-TEXT also annotates text that was deleted later. We can
  use it to check that the revision detection in our app (`ActivityDetector`)
  gives sensible labels.
- **Limit.** These are French children writing long texts, so the numbers do
  not carry over to Romanian adults writing one sentence. We use them to design
  the study, not to compare.

---

## 2. KLiCKe corpus

**Source.** Tian, Crossley & Van Waes (2025), *Journal of Writing Research*,
17(1). The files are in a public Google Drive folder:
https://drive.google.com/drive/folders/13Q02Mvj7T-T1OpZzkEqfHwqM7oI61lLR

**What is in the folder** (4 files, none of them opened yet):

| File | Size |
|---|---|
| `WritingTask.zip` | 667 MB |
| `TypingTests.zip` | 238 MB |
| `VocabularyKnowledgeTest.zip` | 3.8 MB |
| `demographic_info.csv` | 880 KB |

The whole corpus has about 5,000 argumentative essays in English, with
keystroke logs and quality scores. It was made by Yu Tian, the author of
FlexKeyLogger, the logger our app uses. Its CSV files may therefore look like
our own export, but we have not checked yet.

**How we will use it: as practice data**, to check that the analysis works
before we have our own participants.

1. Download 20–30 CSV logs from `WritingTask`, not all 5,000, plus the same
   writers' files from `TypingTests`.
2. Calculate the transitions between words for each writer.
3. Group the pauses with the mixture model from Hall et al. (2024).
4. Compare the groups with Hall's results. Both studies use argumentative
   essays in English, so the groups should look roughly similar. If ours are
   very different, there is probably a bug in our code.
5. Test the typing speed correction on the typing tests, because our study
   will have a copying task too.

It suits this job better than Pro-TEXT because the writers are adults.

**Do not use it as our human group.** These are long English essays, not
one-sentence Romanian summaries.

**Why it matters for the statistics.**
- It checks the whole chain (parsing, transitions, the < 50 ms filter, the log
  transform, the mixture model) on data where we roughly know what the answer
  should be.
- The typing tests let us try the typing speed covariate before we use it in
  the mixed models.
- **Little data per person.** One summary gives only a few dozen transitions.
  With KLiCKe we can cut long essays down to the same size and see whether the
  three groups can still be found. This tells us how much we need to pool
  participants in our own analysis.

---

## 3. Hall et al. (2024) – 32 university students

**Source.** Hall, Baaijen & Galbraith, "Constructing theoretically informed
measures of pause duration in experimentally manipulated writing", *Reading
and Writing* 37:329–357 (published online in 2022).
https://doi.org/10.1007/s11145-022-10284-4

**What it is.** 32 university students wrote argumentative essays in English
while their keystrokes were logged.
- The authors measured **linear transitions**: the time from the last character
  of one unit (word, sentence) to the first character of the next, with no
  revision in between. They removed transitions under 50 ms as accidental key
  presses.
- Only about 55% of the transitions between sentences were linear.
- For 23 of the 32 writers, transitions between words were best described by
  three overlapping groups, with means of about 270 ms, 400–443 ms and
  1300 ms. The authors relate them to word retrieval, phrase planning and
  reflection, but present this as a hypothesis.

**Why it matters for us.**
- **Method.** Our main process measure (transitions between words, linear
  only, under 50 ms removed, log transform, mixture model) follows this paper.
- **Reference values.** The three group means are what we compare our KLiCKe
  test run against (see section 2).
- **Thresholds.** All three means are below 2 s, so a fixed 2 s rule would miss
  most of this structure. This is why we do not rely on one threshold.
- **Scripts.** The authors published scripts for building the pause measures.
  We plan to adapt them for our analysis.

**Still to check.** We do not know yet whether the 32 raw logs are public. If
they are not, we use the paper only for its method and reported values. We
also need to confirm whether the published scripts are R or Excel.

---

## 4. Our own data (planned)

- **Fragments.** About 120 fragments of Romanian literature have been
  collected. We will choose a small set of similar length in two conditions:
  easy to picture and hard to picture. We will avoid very famous passages.
- **Human participants.** About 10 adults, three or four fragments each. For
  each fragment we record reading time, the keystroke log (CSV / IDFX from the
  app), webcam gaze (WebGazer, three areas: fragment, text box, elsewhere) and
  the final summary. We also record a short copying task for typing speed.
- **LLMs.** At least four models (GPT, Claude, Llama, one Romanian model from
  OpenLLM-Ro). Each model summarises every fragment several times, always in
  a new conversation. We save the model version, settings, date and output.

## How the sources fit into the analysis

```
Pro-TEXT  ──► learn the log format, cleaning rules, burst/revision labels
KLiCKe    ──► run the pause pipeline ──► compare with Hall et al. ──► fix bugs
Hall et al. ─► method + reference values ─────────────┘
                                │
                                ▼
          our data: the same pipeline on Romanian summaries
          + mixed models (participant and fragment as random effects)
          + similarity and ratings for humans vs LLMs
```
