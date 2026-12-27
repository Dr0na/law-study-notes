# 🔄 Flowcharts - Competition Law

---

## Agreement analysis

```mermaid
flowchart TD
A[Identify evidence of coordination] --> B{Specified horizontal restraint?}
B -->|Yes| C[Apply section 3 subsection 3 presumption]
B -->|No| D[Assess effects under section 3 subsection 4]
C --> E[Check rebuttal and joint venture proviso]
D --> F[Assess section 19 factors]
E --> G[Check applicable exceptions]
F --> G
```

---

## Dominance inquiry

```mermaid
flowchart TD
A[Define product and geographical markets] --> B[Apply section 19 factors]
B --> C{Dominance established?}
C -->|No| D[Section 4 claim fails]
C -->|Yes| E[Identify specific abuse]
E --> F[Examine justification and evidence]
F --> G[Select remedy if violation proved]
```

---

## Combination screening

```mermaid
flowchart TD
A[Identify transaction and control] --> B{Deal value above ₹2000 crore and Indian nexus?}
B -->|Yes| C[Check applicable exemptions]
B -->|No| D[Apply enterprise and group financial tests]
D --> E{Ordinary threshold crossed?}
E -->|Yes| F[Check small target rule]
E -->|No| G[Outside section 5 on these facts]
F -->|Qualifies| G
F -->|Does not qualify| C
C --> H[Notify if required before implementation]
```

---

## CCI inquiry

```mermaid
flowchart TD
A[Information reference or own motion] --> B{Prima facie case?}
B -->|No| C[Close under section 26 subsection 2]
B -->|Yes| D[Direct DG investigation]
D --> E[Consider report and hear parties]
E --> F{Contravention established?}
F -->|No| G[Close inquiry]
F -->|Yes| H[Reasoned order and remedy]
```

---

## Resolution options

```mermaid
flowchart TD
A{Nature of allegation} -->|Cartel| B[Consider lesser penalty disclosure]
A -->|Vertical restraint or abuse| C{DG report received?}
C -->|No| D[Check commitment window after inquiry direction]
C -->|Yes| E[Check settlement window before final order]
D --> F[CCI assesses proposal]
E --> F
```

---

## Appeals

```mermaid
flowchart TD
A[Identify CCI decision] --> B{Appealable under section 53A?}
B -->|Yes| C[Check 60 days and applicable deposit]
C --> D[NCLAT review]
D --> E[Check section 53T Supreme Court appeal]
B -->|No| F[Check statutory limits and available remedies]
```
