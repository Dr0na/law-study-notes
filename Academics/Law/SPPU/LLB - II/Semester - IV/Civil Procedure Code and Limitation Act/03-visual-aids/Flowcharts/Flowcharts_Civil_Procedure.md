# 🔄 Flowcharts - Civil Procedure

Use these for the ordinary route. For exceptions read the corresponding module.

---

## Life of an ordinary civil suit

```mermaid
flowchart TD
A[Identify relief and cause of action] --> B[Check forum, time, parties and fee]
B --> C[Present plaint and documents]
C --> D[Scrutiny and service]
D --> E[Defence and any counterclaim]
E --> F[Admissions, disclosure and settlement inquiry]
F --> G{Settlement reached?}
G -->|Yes| H[Record lawful compromise if applicable]
G -->|No| I[Issues and evidence]
I --> J[Arguments, judgment and decree]
J --> K[Execution unless stayed or satisfied]
J --> L[Check appeal route separately]
```

---

## Scrutiny of a plaint

```mermaid
flowchart TD
A{Proper forum?} -->|No| B[Return under Order VII Rule 10]
A -->|Yes| C{Rule 11 ground apparent?}
C -->|No| D[Continue and try disputed facts]
C -->|Undervaluation or insufficient fee| E[Direct correction within time]
E -->|Corrected| D
E -->|Default after opportunity| F[Reject with reasons]
C -->|No cause disclosed or apparent legal bar| F
F --> G[Deemed decree: examine first appeal]
```

---

## Limitation calculation

```mermaid
flowchart TD
A[Identify proceeding and governing statute] --> B[Find accrual and ordinary last day]
B --> C[Test disability, postponement and exclusions]
C --> D{Valid acknowledgment before expiry?}
D -->|Yes| E[Recalculate from signature]
D -->|No| F[Keep adjusted date]
E --> G[Check court reopening and filing]
F --> G
G --> H{Still late?}
H -->|Yes| I{Eligible for section 5?}
I -->|Yes| J[Prove sufficient cause]
I -->|No| K[Apply statutory bar unless another saving applies]
H -->|No| L[Proceed on merits]
```

---

## Default of appearance

```mermaid
flowchart TD
A[Defendant absent at hearing] --> B{Due service?}
B -->|No| C[Fresh service]
B -->|Yes| D{Enough time to appear?}
D -->|No| E[Postpone and notify]
D -->|Yes| F[May proceed ex parte and test proof]
F --> G{Decree already passed?}
G -->|No| H[Consider stage and Order IX Rule 7]
G -->|Yes| I[Compare Rule 13 and section 96 subsection 2]
```

---

## Execution of a decree

```mermaid
flowchart TD
A[Read operative relief and check stay] --> B[Verify balance and executing forum]
B --> C{Relief?}
C -->|Possession| D[Delivery and resistance inquiry]
C -->|Money| E[Locate non-exempt property]
C -->|Required act| F[Consider Order XXI Rule 32]
E --> G[Attachment and third-party objections]
G --> H[Sale only to extent necessary]
H --> I[Confirm, distribute and record satisfaction]
```

---

## Appeal classification

```mermaid
flowchart TD
A{What was decided?} -->|Original decree| B[Section 96 and Order XLI]
A -->|Appellate decree| C[Section 100 and Order XLII]
A -->|Order| D{Listed or expressly appealable?}
C --> E[Formulate substantial question of law]
D -->|Yes| F[Section 104 and Order XLIII or special enactment]
D -->|No| G[Check section 105 and limited alternative remedies]
B --> H[Consider separate stay application]
E --> H
```
