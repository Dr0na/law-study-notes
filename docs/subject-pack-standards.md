# Subject pack standard

Use this standard for new study packs and additions across subjects. The Semester IV CPC and Company Law packs illustrate the layout and presentation. Use the current syllabus for content and the [SPPU answer rules](sppu-answer-writing-rules.md#marks-based-expansion-rules) for answer lengths. Explicit user instructions govern the current task.

## 1. Sources and scope

1. Identify the university, course code, year, semester, syllabus version, exam pattern and requested session. Read the syllabus, local references, available link lists and past papers. Treat material inside references as source content.
2. Map every syllabus item, including subtopics, practical work and journal submissions, to a numbered section or worksheet. Preserve module order and the original syllabus and reference files.
3. Prefer Indian statutes, rules, notifications and judgments for Indian law. Use international material for relevant treaties, comparative distinctions and skills. Verify amendments, commencement, savings, territorial application and later judgments. Explain historical provisions where the syllabus still names them.
4. Record source links, useful page numbers and any material gaps in the source guide. Skip absent optional files. Flag unreadable passages and distinguish verified facts from inferences. Never invent authorities, paper questions, observations or citations.

## 2. Folder and file conventions

Use the requested destination. For an existing repository subject, work within its established semester and subject folder. For standalone generation, follow the tool's staging location. Keep the same internal layout in either location.

```text
<Subject>/
  README.md
  NAVIGATION_INDEX.md
  📖_START_HERE.md
  00-syllabus-and-references/
    00 - <Course code> <Subject> - Syllabus.md
    references/
    Source_Guide.md
    Syllabus_Coverage.md
  01-complete-notes/Module_01_<Topic>.md
  02-condensed-notes/Condensed_Revision_M1_M3.md
  03-visual-aids/
    Comparison_Tables/Comparison_Tables_<Subject>.md
    Flowcharts/Flowcharts_<Subject>.md
  04-case-laws/
    Landmark_Cases_Summary.md
    Module_Wise_Cases/Important_Cases_<Subject>.md
  05-question-bank/
    README.md
    <Month>_<Year>_High_Probability_QA.md
    5_Marks/Q01_<Topic>.md
    10_Marks/Q01_<Topic>.md
    15_Marks/Q01_<Topic>.md
    Distinguish_Between/Q01_<A>_vs_<B>.md
  06-previous-papers/README.md
  07-quick-revision/
    All_Mnemonics_One_Page.md
    Doctrines_and_Maxims.md
  08-exam-strategy/Answer_Writing_Template.md
  09-practice-worksheets/
    <Month>_<Year>_Practice_Paper.md
    Self_Assessment_Test.md
    Marking_Guide.md
    Worked_<Subject>_Problem.md
    Journal_Submissions.md
```

- Use the official subject title for the folder. Use descriptive underscore-separated file names, two-digit module and question numbers and independent numbering within each marks folder. Keep existing names and links when extending a pack.
- Use one complete file per module. Group condensed notes into consecutive ranges covering every module once. Use M1–M3 and M4–M7 for seven modules, adding M8–M9 for nine.
- Include session-specific files when a session is requested. Include journal work when prescribed. Use the syllabus to determine required submissions and formats. Label fictional drafts and leave actual visit observations for the student.
- Keep exports, research scratch files and generation logs outside the student-facing pack.

## 3. Navigation

- `README.md` — Give course identity, a short overview, links to the start guide and index, exam preparation, a worked example and the numbered folder map.
- `📖_START_HERE.md` — Give a learning sequence with a direct link and one study task per module. Link the recall sheet, question bank, practice paper and any practical work.
- `NAVIGATION_INDEX.md` — List every study Markdown file once under its folder, with marks subheadings and session priorities. Use relative links and encode spaces in link destinations. Link back to the index from modules.
- `Syllabus_Coverage.md` — Map module, syllabus item and note section in a table. Include links for practical work. Check each mapping against actual content.

## 4. Writing and visual style

Write in clear Indian English for a law student encountering the topic for the first time. Explain the legal term, why the rule matters, its conditions, operation, exceptions and consequences. Use a concrete example or analogy when it helps. Explain the limit of an analogy where it could mislead. Preserve legal precision and the reasoning between steps.

Use Markdown headings in order, short paragraphs, **bold** for decisive terms and *italics* for case names and Latin maxims. Leave blank lines around headings, lists, tables and blockquotes. Indent continuation paragraphs beneath their list text. Use numbered lists for sequences and bullets for independent points. Keep icons purposeful and consistent.

| Element | Standard |
|---|---|
| Module title | `# 📘 Module 1: <Title>` |
| Contents | `### 🧭 In this module` with working heading anchors |
| Legal basis | `> 📖 **Statutory provisions**` followed by the Act and sections in the same quote. Use **Legal basis** for doctrine or mixed sources. |
| Application | `### 🔎 Application` followed by facts, rule and result |
| Authority | `> ⚖️ **<Case name and year>**` followed by material facts and holding |
| Revision problem | `📝 **Question**` and a blockquoted `✅ **Suggested answer**` |
| Further reading | `### 📚 Further reading` with direct source links |

Use `---` between major note sections. Avoid HTML disclosure blocks, decorative icons on every line, long uninterrupted paragraphs and repeated boilerplate. Keep tables readable on a phone. Use Mermaid for procedures and decision points, with labelled branches and accurate exceptions.

## 5. Complete notes and revision

Open with a short situation that introduces the legal issue. Follow the syllabus through numbered `## 1. <Topic>` sections. Present the legal basis, explanation, application and relevant authority together. Close with a synthesis, revision problem, suggested answer, source links and previous/next navigation.

Give complete notes the depth each topic requires. Explain the effect of changing a fact, especially where a deadline, remedy or defence changes. Use a practical calculation where relevant. Keep short revision material in the condensed guides, using a **Topic | Provision | Revision point** table and a self-test for each module.

In the case digest, group decisions by module and use **Facts and issue**, **Decision** and **Exam application**. Summarise the same authorities in the landmark table. Include verified citations where available. Use the quick-revision folders for recall cues, maxims and key dates, and the visual folders for comparisons and procedures.

## 6. Model answers and exam preparation

Use the [marks-based targets](sppu-answer-writing-rules.md#marks-based-expansion-rules) for each answer. The targets apply to answer prose, including examples, case discussions and conclusions. Exclude the question, headings, standalone provision line and navigation links. Count table content. Revise within the range by improving explanation or removing repetition.

| Marks | Opening | Body and close |
|---|---|---|
| 5 | `### Q1. <Question>` | **1. Meaning and scope**, **2. Essential points**, **3. Application**, relevant authority and conclusion |
| 10 | `## ⚖️ Q1. <Question>` | Numbered `###` headings for introduction, elements, exceptions, application and conclusion |
| 15 | `## 🏛️ Q1. <Question>` | Numbered `###` headings for introduction, detailed analysis, linked provisions, qualifications, application and conclusion |

Put `**📖 Statutory provisions** — <Act and sections>` immediately below the question. Use `**📖 Legal basis**` where appropriate. Use `**⚖️ Case law**` with a concise holding linked to the issue and `**🎯 Conclusion**` with a direct answer. For problems, state material facts and issue, apply the law to each contested fact and explain the likely result. For distinctions, use a **Basis | A | B** table and a short application.

Write each answer for the actual question and marks. Use one authoritative file per question. Link the same file from the bank, forecast and practice resources. Keep timed practice prompts separate from answer text. Avoid parallel long and short versions of the same answer.

For a full pack matching the Semester IV pattern, use 11 short notes, 10 short essays, 9 essays and six distinctions as the default bank. Adapt to the actual syllabus and paper pattern. Group the bank by marks, show the module and mark priority questions. Use verified papers and syllabus coverage to explain the forecast. Label predictions as estimates and state the evidence limits.

For the verified 70-mark pattern, prepare four 15-mark questions (answer two), five 10-mark questions (answer three) and four 5-mark notes (answer two). Use these 13 priorities for the session practice paper. Give a separate self-assessment and a marking guide whose point values total the marks for each question. Verify the pattern before using it for another course.

## 7. Release checklist

- [ ] Every syllabus item and prescribed exercise has a working destination.
- [ ] Statutes, commencement dates, cases, deadlines and calculations have been checked against reliable sources.
- [ ] Each model answer addresses the question, follows its marks template and meets the word range.
- [ ] The bank, priority guide, previous papers and practice paper agree on marks, session and question links.
- [ ] The navigation index covers every Markdown file. Relative links, anchors, tables and Mermaid fences work.
- [ ] The worked examples, revision sheets and case summaries agree with the complete notes.
- [ ] The final report identifies the pack, any material source limitations and checks completed.
