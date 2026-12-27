# 🔄 Flowcharts - Civil Minor Acts

---

## Interest before institution

```mermaid
flowchart TD
A["Identify claim and dates"] --> B{"Agreement or special law?"}
B -->|Yes| C["Apply its terms and limits"]
B -->|No| D{"Section 4 special case?"}
D -->|Yes| E["Use statutory start and reasonable rate"]
D -->|No| F{"Written debt due at certain time?"}
F -->|Yes| G["Section 3 from due date"]
F -->|No| H["Verify written notice claiming interest"]
G --> I["Check ceiling and repayment"]
H --> I
```

---

## Choosing a civil court

```mermaid
flowchart TD
A["Identify relief and location"] --> B{"Exclusive special forum?"}
B -->|Yes| C["Apply special statute"]
B -->|No| D["Find jurisdictional value"]
D --> E{"Within Junior Division limit?"}
E -->|Yes| F["Junior Division if otherwise competent"]
E -->|No| G["Senior Division for ordinary claim"]
F --> H["Check appeal provision"]
G --> H
H --> I{"Value exceeds one crore?"}
I -->|Yes| J["High Court under section 26"]
I -->|No| K["Ordinarily District Court"]
```

---

## Valuation on appeal

```mermaid
flowchart TD
A["Compare correct and stated value"] --> B{"Wrong monetary forum?"}
B -->|No| C["Examine any fee deficit separately"]
B -->|Yes| D["Check timing of objection"]
D --> E{"Prejudice to merits shown?"}
E -->|No| F["Decide other grounds on available record"]
E -->|Yes| G["Record reasons and apply section 11"]
G --> H["Direct any remand to competent court"]
```

---

## Court-fee computation

```mermaid
flowchart TD
A["Identify filing and real relief"] --> B{"Exempt document?"}
B -->|Yes| C["Record exemption"]
B -->|No| D{"Fixed entry?"}
D -->|Yes| E["Pay prescribed amount"]
D -->|No| F["Value under section 6"]
F --> G["Apply bands and part units"]
G --> H["Aggregate distinct subjects if applicable"]
E --> I["Verify and cancel payment"]
H --> I
```

---

## Registration refusal

```mermaid
flowchart TD
A["Obtain reasons under section 71"] --> B{"Execution denied?"}
B -->|Yes| C["Section 73 application within 30 days"]
B -->|No| D["Section 72 appeal within 30 days"]
C --> E["Inquiry under section 74"]
D --> F{"Registration ordered?"}
E --> F
F -->|Yes| G["Present within 30 days of order"]
F -->|No| H["Section 77 suit within 30 days of Registrar refusal"]
H --> I["If decree directs registration present within 30 days"]
```

---

## Stamp scrutiny

```mermaid
flowchart TD
A["Identify instrument and duty"] --> B{"Duly stamped?"}
B -->|Yes| C["Consider other objections"]
B -->|No| D["Impound under section 33"]
D --> E{"Admission after payment under section 34?"}
E -->|Yes| F["Send copy and collection under section 37"]
E -->|No| G["Send original for Collector action"]
G --> H["Determine duty and applicable penalty"]
H --> I["Endorse as required under section 41"]
I --> C
F --> C
```
