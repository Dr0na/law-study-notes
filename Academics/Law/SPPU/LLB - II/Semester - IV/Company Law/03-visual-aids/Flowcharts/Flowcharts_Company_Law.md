# 🔄 Flowcharts - Company Law

Each diagram summarises a decision sequence. Read the applicable module for conditions and exceptions.

---

## Incorporation

```mermaid
flowchart TD
A[Choose form and objects] --> B[Reserve name and prepare MOA and AOA]
B --> C[Obtain consents and declarations]
C --> D[File with Registrar]
D --> E[Certificate and corporate identity number]
E --> F[Verify registered office]
F --> G[Check section 10A before business or borrowing]
```

---

## Authority to contract

```mermaid
flowchart TD
A{Within corporate capacity?} -->|No| B[Examine ultra vires and remedies]
A -->|Yes| C{Officer apparently authorised?}
C -->|No| D[Investigate authority]
C -->|Yes| E{Visible defect or knowledge of irregularity?}
E -->|Yes| F[Inquire further]
E -->|No| G[Consider indoor management]
```

---

## Issue of securities

```mermaid
flowchart TD
A[Identify funding need] --> B{Offer route}
B -->|Public| C[Prospectus and SEBI requirements]
B -->|Private placement| D[Identified offerees and banking channel]
B -->|Rights or bonus| E[Check sections 62 or 63]
C --> F[Verify conditions and allot]
D --> F
E --> F
F --> G[Return and register or depository credit]
```

---

## Member meeting

```mermaid
flowchart TD
A[Identify competent organ and business] --> B[Notice and explanatory statement]
B --> C{Quorum present?}
C -->|No| D[Check cancellation or adjournment]
C -->|Yes| E[Determine voting rights and threshold]
E --> F[Record result and minutes]
F --> G[File specified resolutions]
```

---

## Minority protection

```mermaid
flowchart TD
A{Whose right is affected?} -->|Personal| B[Examine individual remedy]
A -->|Company| C[Check control and derivative claim]
A -->|Oppressive affairs| D[Check sections 241 and 244]
D --> E[Prove statutory findings under section 242]
E --> F[Select proportionate relief]
A -->|Collective claim| G[Check section 245 eligibility]
```

---

## Unspent CSR

```mermaid
flowchart TD
A[Calculate obligation and eligible spend] --> B{Shortfall?}
B -->|No| C[Record and report]
B -->|Yes| D{Qualifying ongoing project?}
D -->|No| E[Schedule VII fund within six months]
D -->|Yes| F[Unspent CSR Account within 30 days]
F --> G[Spend within next three financial years]
G --> H[Remaining amount to fund within 30 days after third year]
E --> C
H --> C
```
