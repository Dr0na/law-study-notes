# Generate law study material

Generate **comprehensive, exam-oriented** law study material using the rule:

- **`.cursor/rules/autonomous-law-study-material-generator.mdc`**

Read `docs/subject-pack-standards.md` and `docs/sppu-answer-writing-rules.md` first. Apply their student-facing standards throughout. Follow the Cursor rule for discovery, classification, knowledge-base merge, layer outputs, model answer formats, question bank structure, legal-accuracy discipline, deduplication, icons, and naming conventions.

## INPUT

- **INPUT_DIRECTORY**: Root folder to scan (syllabus, PYQs, books, PDFs, notes, acts, cases, mixed files). Pass as the command **input** when you run the slash command.

## Execution workflow

### Step 1 — Scan and classify

1. **Recursively scan** the entire **INPUT_DIRECTORY** (all nested paths).
2. **Classify** every file: syllabus, PYQs, bare acts, case law, reference material, classroom notes.
3. **Identify** the subject name, relevant statutes, module/unit count, and any PYQs.

### Step 2 — Build knowledge base

4. **Merge** syllabus topics with reference material, statutes, cases, and notes into a unified knowledge base.
5. **Align** all generation to the **syllabus hierarchy** (module/unit order). If no syllabus exists, infer and flag.

### Step 3 — Generate navigation trio

6. Create `README.md` (repository overview), `NAVIGATION_INDEX.md` (master index), and `📖_START_HERE.md` (study path guide) at the root of the selected subject folder.

### Step 4 — Generate Layer 1: Complete Notes

7. Create **one file per module/unit** in `01-complete-notes/`: `Module_NN_{Title}.md`.
8. Each file: statutory provisions, definitions with section numbers, essential elements with counts, detailed explanations, case laws woven in, conclusions.
9. Use the standard module layout with a revision problem and solution.
10. Place recall cues in the quick-revision sheet and Mermaid diagrams in the visual aids.

### Step 5 — Generate Layer 2: Condensed Notes

11. Group consecutive modules into revision guides.
12. Use topic, provision and revision point tables.
13. Include a self-test for each module.

### Step 6 — Generate Layer 3: Visual Aids

14. Consolidate comparisons in `Comparison_Tables_<Subject>.md`.
15. Consolidate Mermaid diagrams in `Flowcharts_<Subject>.md`.
16. Use meaningful labels and show exceptions where they change the outcome.

### Step 7 — Generate Layer 4: Case Law Digests

17. Create `04-case-laws/Module_Wise_Cases/Important_Cases_{Subject}.md`.
18. Use Facts and issue, Decision and Exam application. Include the landmark cases summary.

### Step 8 — Generate Layer 5: Question Bank (CRITICAL)

19. Create **individual Q&A files** (one question + model answer per file) in:
    - `05-question-bank/5_Marks/Q01_{Topic}.md` ...
    - `05-question-bank/10_Marks/Q01_{Topic}.md` ...
    - `05-question-bank/15_Marks/Q01_{Topic}.md` ...
    - `05-question-bank/Distinguish_Between/Q01_{A}_vs_{B}.md` ...
20. Every question file MUST contain a **complete model answer** — not just the question.
21. Follow the marks templates and word targets in the shared standards.
22. Use the session guide to link the selected answers by marks and explain the evidence behind each selection.

### Step 9 — Generate Layers 6-8: Revision, Strategy, Practice

23. Create `07-quick-revision/Doctrines_and_Maxims.md`: maxims table, section checklists, essential counts, `07-quick-revision/All_Mnemonics_One_Page.md` for recall cues.
24. Create `08-exam-strategy/Answer_Writing_Template.md`: answer scaffolds by mark level.
25. Create `09-practice-worksheets/Self_Assessment_Test.md`: full mock paper.
26. Create `06-previous-papers/README.md`: PYQ analysis or absence note.

### Step 10 — Final verification

27. Verify the pack against the shared release checklist, including every answer’s word count and the paper totals.

28. Update `NAVIGATION_INDEX.md` to link every generated file.

## Output quality (must satisfy)

- ✅ Exam-oriented and **university-style**
- ✅ Concise but **comprehensive** where marks demand depth
- ✅ **Legally accurate** — no invented sections, articles, cases, or citations
- ✅ **Revision-friendly** and high-scoring structure (counts, headings, conclusions)
- ✅ Uses **icons/emojis** for visual navigation throughout
- ✅ Every question has a **complete model answer** (not just the question text)
- ✅ **Mnemonics (🧠)** embedded after every major enumerable list
- ✅ **Mermaid diagrams (📐)** for hierarchies, processes, and decision trees

## Do not generate

- ❌ Logs, debug files, raw metadata dumps
- ❌ Temporary or clutter artifacts unrelated to the study pack
- ❌ Bullet-only skeletons marketed as "complete" notes
- ❌ Question files without model answers

## Reply checklist

After generation, report:
- 📂 Path to the selected subject folder
- 📋 **Inventory**: what was classified (syllabus path, PYQ count if any, main acts/statutes)
- 📊 **Module/unit count** and total files generated
- 📝 **Question bank counts**: X files in 5_Marks, Y in 10_Marks, Z in 15_Marks, W in Distinguish_Between
- 🧠 **Mnemonics count**: total mnemonics generated
- 📐 **Diagrams count**: total Mermaid diagrams generated
- 📍 Where **README** / **NAVIGATION_INDEX** / **📖_START_HERE** live

## PLACEHOLDERS

```text
INPUT_DIRECTORY: {{input}}
```
