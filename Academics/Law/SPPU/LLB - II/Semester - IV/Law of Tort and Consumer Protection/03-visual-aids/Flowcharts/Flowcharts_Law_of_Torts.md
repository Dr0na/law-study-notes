# 🔄 Flowcharts - Law of Tort and Consumer Protection

Each diagram summarises a decision sequence. Read the applicable module for conditions and exceptions.

---

## Actionable injury

```mermaid
flowchart TD
A[Identify the legal right] --> B{Was it infringed?}
B -->|No| C[Loss alone is insufficient]
B -->|Yes| D{Is damage essential?}
D -->|Yes| E[Prove damage and causation]
D -->|No| F[Consider nominal damages]
E --> G[Test defences and relief]
F --> G
```

---

## Consent and claimant fault

```mermaid
flowchart TD
A[Identify the risk] --> B{Free and informed acceptance?}
B -->|Yes| C[Check scope and legal validity]
B -->|No| D{Did claimant carelessness contribute?}
D -->|Yes| E[Assess proportionate reduction]
D -->|No| F[Examine remaining defences]
```

---

## Publication and privacy

```mermaid
flowchart TD
A[Read the full publication] --> B[Check identification and third-party receipt]
B --> C[Assess meaning and defences]
A --> D[Identify private facts disclosed]
D --> E[Check consent and public interest]
C --> F[Select relief for established harm]
E --> F
```

---

## Vicarious liability

```mermaid
flowchart TD
A[Prove underlying tort] --> B[Identify employment or agency]
B --> C{Connection with assigned work?}
C -->|Yes| D[Assess employer liability]
C -->|No| E[Examine personal venture]
D --> F[For State actors examine function and remedy]
```

---

## Motor compensation

```mermaid
flowchart TD
A[Check date and injury] --> B{Vehicle identifiable?}
B -->|No| C[Examine hit-and-run scheme]
B -->|Yes| D[Assess fault under section 166]
B -->|Yes| E[Check death or grievous hurt under section 164]
D --> F[Determine forum and time limit]
E --> G[Check fixed compensation and settlement effect]
```

---

## Consumer complaint

```mermaid
flowchart TD
A[Check consumer and ground] --> B[Identify ordinary or unfair contract claim]
B --> C[Apply value and territorial rules]
C --> D[Check limitation and file]
D --> E[Admission and response]
E --> F[Evidence or mediation]
F --> G[Order and enforcement]
```
