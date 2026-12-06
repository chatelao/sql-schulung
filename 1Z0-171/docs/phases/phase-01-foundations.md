# Phase 1: Onboarding, Baseline & Relational Foundations (`L001`–`L020`)

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %)  
**Verwendete Schemas**: `SCOTT/TIGER` (`EMP`, `DEPT`) → `HR` (`EMPLOYEES`, `DEPARTMENTS`)  
**Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

---

## Checkpoint #0 (`L001`–`L002`)

### `L001` — Kursstart & Identical Checkpoint #0 (Baseline-Test)
- **Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L001`](https://chatelao.github.io/sql-schulung/#curriculum/L001) · [Checkpoint `CP-0` starten ↗](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)
- **Ablauf (45 Min.)**:
  1. Lies den [Selbststudium-Leitfaden](../getting-started/self-study-guide.md) (10 Min.).
  2. Öffne **[`CP-0`](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)** und beantworte die 22 Fragen + 3 SQL Tasks (25–30 Min.).
  3. Schätze in Teil C deine Sicherheit je Domain ein (wahrscheinlich überall `1/5`) und reiche `CP-0` ein.

!!! tip "Anfänger-Regel"
    Schlage während `CP-0` **nichts** nach. Raten ist ausdrücklich erwünscht (erwarteter Score: 10–25 %). So siehst du bis `CP-5` deinen echten Wissenszuwachs.

- **Selbstlern-Aufgabe:** Öffne [CP-0 im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0), bearbeite alle 22 Fragen **ohne Nachschlagen** und bewerte in Part C deine Sicherheit (1–5).

??? success "Musterlösung & Erklärung"
    Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit echte Lernfortschritte messbar bleiben.

### `L002` — Baseline-Reflexion & Zielsetzung
- **Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L002`](https://chatelao.github.io/sql-schulung/#curriculum/L002) · [`CP-0` Reflexion](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)
- **Selbstlern-Aufgabe**:
  1. Fülle die 4 Reflexionsfragen direkt unter `CP-0` aus und exportiere deinen Snapshot (`.json`).
  2. Notiere die **2 Domains** mit der größten Differenz zwischen Confidence und Score und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) `6`, `10` oder `40` Lektionen pro Woche.

??? success "Musterlösung & Erklärung"
    Typische Einsteiger-Lücke: `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log bleibt im Studio gespeichert.

---

## Relational Foundations (`L003`–`L008`)

### `L003` — Warum Spreadsheets an Grenzen stoßen
- **Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L003`](https://chatelao.github.io/sql-schulung/#curriculum/L003)
- **Konzept & Analogie**: In einer Excel-Tabelle stehen Mitarbeitername, Abteilungsname und Standort (`DALLAS`) in jeder Zeile nebeneinander. Zieht Abteilung 20 (`RESEARCH`) von `DALLAS` nach `AUSTIN` um, müssen in Excel dutzende Zeilen einzeln geändert werden — vergisst man eine, widersprechen sich die Daten (**Update-Anomalie**). Ein **RDBMS** (Relational Database Management System) speichert jede Abteilung *genau einmal* in `DEPT` und verweist in `EMP` nur über die Nummer `DEPTNO = 20` darauf.

| Excel-Denke (1 breite Liste) | Relationale Datenbank (2 verknüpfte Tables) |
| :--- | :--- |
| `'DALLAS'` wird 5× wiederholt | `'DALLAS'` steht **1×** in `SCOTT.DEPT` (`deptno = 20`) |
| Zwei Kopien einer Datei laufen auseinander | **Single Source of Truth** für alle Benutzer |
| Formeln & Daten sind vermischt | Daten liegen getrennt von Abfragen (`SELECT`) |

- **Selbstlern-Aufgabe**: Nenne 2 Probleme, die entstehen, wenn du in einer einzigen Excel-Tabelle zusätzlich den letzten Mitarbeiter der Abteilung `OPERATIONS` löschst.

??? success "Musterlösung & Erklärung"
    1. **Lösch-Anomalie**: Mit dem letzten Mitarbeiter gehen auch die Abteilungsnummer `40`, der Name `OPERATIONS` und der Standort `BOSTON` verloren. In `SCOTT.DEPT` bleibt `DEPT 40` dagegen erhalten!
    2. **Redundanz / Inkonsistenz**: Bei mehreren Mitarbeitern wird der Standort mehrfach gespeichert und kann leicht unterschiedlich geschrieben werden (`Dallas` vs. `DALLAS`).

### `L004` — Tables, Rows, Columns & Primary Keys
- **Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L004`](https://chatelao.github.io/sql-schulung/#curriculum/L004) · [SQL Ref: Database Objects](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html)
- **Konzept**: Eine **Table** ist wie ein Aktenschrank für genau eine Objektart (z. B. `DEPT` für Abteilungen). Jede **Row** (Zeile) ist ein konkreter Datensatz, jede **Column** (Spalte) ein Merkmal (`deptno`, `dname`, `loc`). Der **Primary Key (PK)** ist die eindeutige ID jeder Zeile: Er darf **niemals doppelt** vorkommen und **niemals `NULL`** (leer) sein.
- **Beispiel (`SCOTT.DEPT` — direkt ausführbar)**:
  ```sql
  SELECT deptno
       , dname
       , loc
    FROM scott.dept
  ;
  ```
- **Selbstlern-Aufgabe**: Prüfe die Datentabelle in [`SCOTT/TIGER`](../schemas/scott-tiger.md): Warum taugt `ENAME` in `SCOTT.EMP` **nicht** als Primary Key, auch wenn aktuell alle 14 Namen verschieden sind?

??? success "Musterlösung & Erklärung"
    Zwei Mitarbeiter können denselben Nachnamen haben (z. B. ein zweiter `SMITH`). Ein Primary Key muss fachlich und technisch dauerhaft eindeutig sein — daher nutzt man eine künstliche Nummer wie `EMPNO`.

### `L005` — Tables mit Foreign Keys verknüpfen
- **Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L005`](https://chatelao.github.io/sql-schulung/#curriculum/L005) · [SQL Ref: constraint](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html)
- **Konzept**: `EMP.DEPTNO` ist ein **Foreign Key (FK)**, der auf den Primary Key `DEPT.DEPTNO` zeigt. Oracle garantiert dadurch **Referential Integrity**: Du kannst in `EMP` keinen Mitarbeiter mit `deptno = 99` anlegen, solange `99` nicht in `DEPT` existiert.
- **Beispiel**:
  ```sql
  SELECT ename
       , deptno
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe**: Schau in [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows): Welche zweite Spalte in `EMP` verweist ebenfalls auf einen Mitarbeiter in derselben Tabelle (`EMPNO`)?

??? success "Musterlösung & Erklärung"
    `MGR` (Manager-ID) verweist auf `EMPNO` des Vorgesetzten (z. B. hat `SMITH` `MGR = 7902`, das ist `FORD`). Nur `KING` hat `MGR = NULL`.

### `L006` — Entity-Relationship Diagrams (ERDs) lesen
- **Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L006`](https://chatelao.github.io/sql-schulung/#curriculum/L006)
- **Konzept**: Ein ERD zeigt Datenstrukturen grafisch:

```mermaid
erDiagram
    DEPT ||--o{ EMP : "hat Mitarbeiter"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen SCOTT.DEPT (genau eins) und SCOTT.EMP (null, ein oder viele).*

  - `||` (links bei `DEPT`): **genau ein** Department.
  - `o{` (rechts bei `EMP`, der „Krähenfuß“ / Crow's Foot): **null, ein oder viele** Employees.
- **Selbstlern-Aufgabe**: Im [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) steht `LOCATIONS ||--o{ DEPARTMENTS`. Was bedeutet das fachlich?

??? success "Musterlösung & Erklärung"
    An einem Standort (`LOCATION`) können 0, 1 oder viele Abteilungen (`DEPARTMENTS`) sitzen; jede Abteilung gehört zu einem Standort.

### `L007` — ERDs auf `SELECT`-Queries abbilden
- **Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L007`](https://chatelao.github.io/sql-schulung/#curriculum/L007) · [SQL Ref: SELECT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html)
- **Konzept**:
  - **Entity** (Rechteck im ERD) → **Table** in `FROM dept`
  - **Attribute** (Eigenschaft im Rechteck) → **Column** in `SELECT dname, loc` / `WHERE`
  - **Relationship** (Linie mit Krähenfuß) → **Join Condition** (`ON e.deptno = d.deptno`)

!!! warning "1Z0-171 Exam Trap"
    Verwechsle **Entity** und **Attribute** nicht mit einzelnen Zeilen: Eine **Row** ist eine *Instanz* einer Entity, keine Tabellenspalte.

- **Beispiel (`SCOTT.DEPT`)**:
  ```sql
  SELECT dname
       , loc
    FROM scott.dept
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Bilde das ERD `SCOTT.DEPT` → `SCOTT.EMP` auf eine Abfrage ab, die Name (`ename`) und Abteilungsnummer (`deptno`) aller Angestellten in `emp` zeigt:
  ```sql
  SELECT XXX
       , XXX
    FROM scott.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    `EMP` enthält den Foreign Key `DEPTNO`, der auf `DEPT.DEPTNO` zeigt (14 Zeilen).

### `L008` — Die vier SQL Statement Families
- **Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L008`](https://chatelao.github.io/sql-schulung/#curriculum/L008) · [SQL Ref: Types of SQL Statements](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html)

| Familie | Vollständiger Name | Kernbefehle | Auto-Commit? |
| :--- | :--- | :--- | :---: |
| **DML** | Data Manipulation Language | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Nein |
| **DDL** | Data Definition Language | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | **Ja** |
| **DCL** | Data Control Language | `GRANT`, `REVOKE` | **Ja** |
| **TCL** | Transaction Control Language | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Steuert Transaktion |

- **Selbstlern-Aufgabe**: Zu welcher Familie gehört `TRUNCATE TABLE` und warum ist das in der Praxis gefährlich?

??? success "Musterlösung & Erklärung"
    `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!). Es löst ein **implizites `COMMIT`** aus und kann daher nicht mit `ROLLBACK` rückgängig gemacht werden.

---

## Lab Setup & erste Queries (`L009`–`L012`)

### `L009` — Mit der Lab-Umgebung verbinden
- **Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L009`](https://chatelao.github.io/sql-schulung/#curriculum/L009) · [Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)
- **Schritte**:
  - **Variante A**: Verbinde VS Code / SQL Developer oder `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` (siehe [Variante A Setup](../getting-started/variant-a-inhouse.md)).
  - **Variante B**: Melde dich bei [freesql.com](https://freesql.com/) an oder klicke oben auf **Phase 1 in FreeSQL öffnen ↗**.
- **Beispiel (Smoke-Test auf `scott.dept`)**:
  ```sql
  SELECT COUNT(*)
    FROM scott.dept
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Prüfe analog die Anzahl der Zeilen in `scott.emp` (setze `emp` für `XXX` ein):
  ```sql
  SELECT COUNT(*)
    FROM scott.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*)
      FROM scott.emp
    ;
    ```
    Erwartete Ausgabe: `14`. Wenn du `ORA-00942` erhältst, fehlt das `scott.`-Präfix oder der `GRANT SELECT`.

### `L010a` — Tabellenstruktur prüfen mit `DESCRIBE`
- **Lernziel**: Du inspizierst Spaltennamen, Nullability und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L010`](https://chatelao.github.io/sql-schulung/#curriculum/L010) · [SQL Ref: DESCRIBE (SQL*Plus)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html)
- **Beispiel**:
  ```sql
  DESCRIBE scott.dept;
  ```
  **Erwartete Ausgabe**: 3 Spalten (`DEPTNO`, `DNAME`, `LOC`) samt Datentyp.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Inspiziere die Struktur von `scott.emp` (ersetze `XXX` durch `emp`). Wie viele Spalten besitzt `SCOTT.EMP`?
  ```sql
  DESCRIBE scott.XXX;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    DESCRIBE scott.emp;
    ```
    `8` Spalten (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

### `L010b` — Alle Zeilen und Spalten abrufen mit `SELECT *`
- **Lernziel**: Du fragst sämtliche Zeilen und Spalten einer Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L010`](https://chatelao.github.io/sql-schulung/#curriculum/L010) · [SQL Ref: SELECT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html)
- **Beispiel**:
  ```sql
  SELECT *
    FROM scott.dept
  ;
  ```
  **Erwartete Ausgabe**: 4 Zeilen (`10 ACCOUNTING`, `20 RESEARCH`, `30 SALES`, `40 OPERATIONS`).
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Frage alle Daten aus `scott.emp` ab (ersetze `XXX` durch `emp`). Wie viele Zeilen liefert die Query?
  ```sql
  SELECT *
    FROM scott.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM scott.emp
    ;
    ```
    Liefert **14 Zeilen** mit jeweils 8 Spalten.

### `L011` — `ORA-`-Fehlermeldungen gelassen lesen
- **Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L011`](https://chatelao.github.io/sql-schulung/#curriculum/L011) · [ORA-Fehler-Lexikon](../cheatsheets/ora-errors.md)
- **Beispiel 1 (`ORA-00942` provozieren & verstehen)**:
  ```sql
  SELECT *
    FROM scott.empp
  ;
  ```
- **Beispiel 2 (`ORA-00904` provozieren & verstehen)**:
  ```sql
  SELECT enmae
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Repariere den fehlerhaften Tabellen- und Spaltennamen in einer lauffähigen Abfrage auf `scott.emp`:
  ```sql
  SELECT XXX
    FROM scott.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    1. `ORA-00942: table or view does not exist` → `scott.empp` korrigieren zu `scott.emp`.
    2. `ORA-00904: "ENMAE": invalid identifier` → `enmae` korrigieren zu `ename`.
    ```sql
    SELECT ename
      FROM scott.emp
    ;
    ```

### `L012` — Einstieg in das `HR`-Schema
- **Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L012`](https://chatelao.github.io/sql-schulung/#curriculum/L012)
- **Beispiel**:
  ```sql
  SELECT employee_id
       , first_name
       , last_name
       , salary
    FROM hr.employees
   FETCH FIRST 5 ROWS ONLY
  ;
  ```
  **Erwartete Ausgabe**: 5 Zeilen (`100 Steven King 24000`, `101 Neena Kochhar 17000`, `102 Lex De Haan 17000`, `103 Alexander Hunold 9000`, `104 Bruce Ernst 6000`).
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Wie viele Abteilungen stehen in `HR.DEPARTMENTS`? Ersetze `XXX` durch `departments`:
  ```sql
  SELECT *
    FROM hr.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM hr.departments
    ;
    ```
    Liefert **27 Zeilen**.

---

## Projections, Arithmetic & `NULL` (`L013`–`L016b`)

### `L013` — Bestimmte Spalten auswählen (Projection)
- **Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L013`](https://chatelao.github.io/sql-schulung/#curriculum/L013)
- **Beispiel**:
  ```sql
  SELECT empno
       , ename
       , job
       , sal
    FROM scott.emp
  ;
  ```
  **Erwartete Ausgabe**: 14 Zeilen, aber nur noch 4 statt 8 Spalten.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib aus `HR.JOBS` nur `job_id`, `job_title` und `max_salary` aus:
  ```sql
  SELECT XXX
       , XXX
       , XXX
    FROM hr.jobs
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job_id
         , job_title
         , max_salary
      FROM hr.jobs
    ;
    ```
    Liefert **19 Zeilen** mit exakt 3 Spalten.

### `L014` — Arithmetische Ausdrücke (`+`, `-`, `*`, `/`)
- **Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L014`](https://chatelao.github.io/sql-schulung/#curriculum/L014) · [SQL Ref: Arithmetic Operators](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html)
- **Beispiel**:
  ```sql
  SELECT ename
       , sal
       , sal * 12 AS annual_sal
       , sal * 12 + 500 AS with_bonus
    FROM scott.emp
  ;
  ```
  **Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne für jeden Mitarbeiter in `scott.emp` das Jahresgehalt (`sal * 12`) plus einen einmaligen Bonus von `500`:
  ```sql
  SELECT ename
       , sal * XXX + XXX AS jahrespaket
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 + 500 AS jahrespaket
      FROM scott.emp
    ;
    ```
    Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

### `L015` — Operator Precedence (Punkt vor Strich)
- **Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L015`](https://chatelao.github.io/sql-schulung/#curriculum/L015) · [SQL Ref: About SQL Operators](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html)
- **Beispiel**:
  ```sql
  SELECT ename
       , sal + 100 * 12 AS mit_einmalbonus
       , (sal + 100) * 12 AS mit_monatsplus
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Sage für `SMITH` (`sal = 800`) das Ergebnis beider Ausdrücke voraus und setze dann `200` für `XXX` ein:
  ```sql
  SELECT ename
       , sal + XXX * 12 AS ohne_klammern
       , (sal + XXX) * 12 AS mit_klammern
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    1. `800 + 2400 = 3200` (Multiplikation bindet stärker!)
    2. `1000 * 12 = 12000` (Klammern erzwingen Addition zuerst).
    ```sql
    SELECT ename
         , sal + 200 * 12 AS ohne_klammern
         , (sal + 200) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```

### `L016a` — Die goldene Regel für `NULL` in der Arithmetik
- **Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L016`](https://chatelao.github.io/sql-schulung/#curriculum/L016) · [SQL Ref: Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html)
- **Beispiel**:
  ```sql
  SELECT ename
       , sal
       , comm
       , sal + comm AS total_pay
    FROM scott.emp
  ;
  ```
  **Erwartete Ausgabe** (Auszug):
  - `SMITH`: `sal = 800`, `comm = NULL` → `total_pay = NULL`
  - `ALLEN`: `sal = 1600`, `comm = 300` → `total_pay = 1900`
  - `TURNER`: `sal = 1500`, `comm = 0` → `total_pay = 1500`

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt `NULL`!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Prüfe denselben Effekt in `hr.employees`: Ersetze `XXX` durch `commission_pct` und beobachte, bei welchen Mitarbeitenden das Ergebnis `NULL` wird:
  ```sql
  SELECT first_name
       , last_name
       , salary
       , commission_pct
       , salary + salary * XXX AS gesamt_test
    FROM hr.employees
   FETCH FIRST 10 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT first_name
         , last_name
         , salary
         , commission_pct
         , salary + salary * commission_pct AS gesamt_test
      FROM hr.employees
     FETCH FIRST 10 ROWS ONLY
    ;
    ```
    Da `commission_pct` bei Mitarbeitenden ohne Provision `NULL` ist, wird der gesamte Ausdruck `salary + salary * commission_pct` ebenfalls `NULL`!

### `L016b` — `NULL` sicher durch einen Standardwert ersetzen mit `NVL`
- **Lernziel**: Du schützt arithmetische Berechnungen mit `NVL(spalte, ersatzwert)` vor unerwarteten `NULL`-Ergebnissen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L016`](https://chatelao.github.io/sql-schulung/#curriculum/L016) · [SQL Ref: NVL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html)
- **Beispiel (`NVL` isoliert)**:
  ```sql
  SELECT ename
       , comm
       , NVL(comm, 0) AS comm_sicher
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne `sal + comm` in `scott.emp` so, dass `NULL` bei `comm` als `0` gezählt wird:
  ```sql
  SELECT ename
       , sal
       , comm
       , sal + XXX(comm, 0) AS gesamt
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + NVL(comm, 0) AS gesamt
      FROM scott.emp
    ;
    ```
    Ohne `NVL` liefert `sal + comm` für 10 von 14 Mitarbeitenden `NULL`!

---

## Aliases, Concatenation, `DISTINCT` & `DUAL` (`L017a`–`L020b`)

### `L017a` — Column Aliases mit `AS`
- **Lernziel**: Du benennst Ausgabespalten mit `AS` lesbar um und kennst die automatische Großschreibung. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L017`](https://chatelao.github.io/sql-schulung/#curriculum/L017)
- **Beispiel**:
  ```sql
  SELECT ename AS employee_name
       , sal * 12 AS annual_sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Benenne in `scott.emp` die Spalte `ename` mit `mitarbeiter` und `sal * 12` mit `jahres_gehalt` um:
  ```sql
  SELECT ename AS XXX
       , sal * 12 AS XXX
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS mitarbeiter
         , sal * 12 AS jahres_gehalt
      FROM scott.emp
    ;
    ```
    Aliases ohne Anführungszeichen werden im Ergebnis automatisch zu Großbuchstaben (`MITARBEITER`, `JAHRES_GEHALT`).

### `L017b` — Leerzeichen & Schreibweise mit `"Double Quotes"`
- **Lernziel**: Du verwendest doppelte Anführungszeichen (`"..."`) gezielt für Aliase mit Leerzeichen oder exakter Groß-/Kleinschreibung. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L017`](https://chatelao.github.io/sql-schulung/#curriculum/L017)

!!! warning "1Z0-171 Exam Trap"
    Aliases ohne Anführungszeichen werden automatisch `UPPERCASE`. Leerzeichen, Sonderzeichen oder erhaltene Groß-/Kleinschreibung erfordern `"Double Quotes"`, **niemals** `'Single Quotes'` (`ORA-00923`).

- **Beispiel**:
  ```sql
  SELECT ename AS "Employee Name"
       , sal * 12 AS "Annual Salary"
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Vergib für `sal * 12` den exakten Spaltentitel `"Jahres Gehalt"` (mit Leerzeichen und Großbuchstaben):
  ```sql
  SELECT ename AS "Mitarbeiter"
       , sal * 12 AS "XXX"
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS "Mitarbeiter"
         , sal * 12 AS "Jahres Gehalt"
      FROM scott.emp
    ;
    ```
    Doppelte Anführungszeichen erzwingen exakte Groß-/Kleinschreibung und erlauben Leerzeichen im Spaltentitel.

### `L018a` — Concatenation (`||`) & Textliterale
- **Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L018`](https://chatelao.github.io/sql-schulung/#curriculum/L018) · [SQL Ref: Concatenation Operator](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html)
- **Beispiel**:
  ```sql
  SELECT ename || ' works as a ' || job AS summary
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze `NULL` für `XXX` ein und prüfe vorab: Was liefert `'Hello ' || NULL || 'World'`? (Tipp: Vergleiche mit `L016a`!)
  ```sql
  SELECT 'Hello ' || XXX || 'World' AS greeting
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 'Hello ' || NULL || 'World' AS greeting
      FROM dual
    ;
    ```
    Ergebnis: `'Hello World'`! Anders als Arithmetik (`+`) ignoriert der Verkettungsoperator `||` ein `NULL` und behandelt es wie einen leeren String.

### `L018b` — Alternative Quote Operator (`q'[...]'`)
- **Lernziel**: Du verwendest `q'[...]'`, um Apostrophe sicher in Textliteralen unterzubringen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L018`](https://chatelao.github.io/sql-schulung/#curriculum/L018) · [SQL Ref: Text Literals](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html)
- **Beispiel**:
  ```sql
  SELECT q'[Department's Name: ]' || dname AS label
    FROM scott.dept
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Erzeuge mit `q'[...]'` für jeden Mitarbeiter in `scott.emp` den Text `Employee's Name: SMITH`:
  ```sql
  SELECT q'[Employee's Name: ]' || XXX AS emp_label
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT q'[Employee's Name: ]' || ename AS emp_label
      FROM scott.emp
    ;
    ```
    Statt `[...]` funktionieren als Begrenzer auch `(...)`, `{...}` oder `!...!`.

### `L019` — Duplikate entfernen mit `DISTINCT`
- **Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*
- **Studio-Link**: [Tracker `L019`](https://chatelao.github.io/sql-schulung/#curriculum/L019)
- **Beispiel 1 (Eine Spalte — liefert 3 Zeilen: `10`, `20`, `30`)**:
  ```sql
  SELECT DISTINCT deptno
    FROM scott.emp
  ;
  ```
- **Beispiel 2 (Zwei Spalten kombiniert — liefert 9 eindeutige Paare)**:
  ```sql
  SELECT DISTINCT deptno
       , job
    FROM scott.emp
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `DISTINCT` gilt immer für die **Kombination aller Spalten** und darf nur **einmal direkt nach `SELECT`** stehen (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`).

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal sortiert aus:
  ```sql
  SELECT XXX deptno
       , job
    FROM scott.emp
   ORDER BY deptno
       , job
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT DISTINCT deptno
         , job
      FROM scott.emp
     ORDER BY deptno
         , job
    ;
    ```
    `DISTINCT` gilt immer für die gesamte Spaltenkombination (`9 Zeilen`).

### `L020a` — Einmalige Berechnungen mit `DUAL`
- **Lernziel**: Du nutzt die Ein-Zeilen-Tabelle `DUAL` für Berechnungen unabhängig von Benutzertabellen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L020`](https://chatelao.github.io/sql-schulung/#curriculum/L020) · [SQL Ref: Selecting from DUAL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html)
- **Beispiel**:
  ```sql
  SELECT 24 * 60 AS mins_per_day
    FROM dual
  ;
  ```
  *(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt auch `SELECT 24 * 60;`, für `1Z0-171` bleibt `FROM dual` der Prüfungsstandard.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne mit `DUAL` die Anzahl Stunden einer Woche (`7 * 24`):
  ```sql
  SELECT XXX * 24 AS stunden_pro_woche
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 7 * 24 AS stunden_pro_woche
      FROM dual
    ;
    ```
    Erwartete Ausgabe: `168` in genau **1 Zeile**.

### `L020b` — Aktuelles Datum mit `SYSDATE` & Phase-1-Review
- **Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datenbankdatum ab und kombinierst alle Phase-1-Konzepte in einer Abschlussabfrage. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L020`](https://chatelao.github.io/sql-schulung/#curriculum/L020) · [SQL Ref: SYSDATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html)
- **Beispiel**:
  ```sql
  SELECT SYSDATE AS heute
    FROM dual
  ;
  ```
- **Phase-1-Abschlussaufgabe (Ersetze `XXX`)**: Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeiter den Satz `SMITH (CLERK) earns 800 per month` in einer Spalte `"Employee Summary"` ausgibt:
  ```sql
  SELECT ename || ' (' || XXX || ') earns ' || XXX || ' per month' AS "Employee Summary"
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    Danach: Wiederhole die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und starte Phase 2!

---
### Visuelle Orientierung: Statement-Familien & Schema-Beziehung

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (Daten lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) mit dem Hinweis auf Auto-Commit bei DDL.*

```mermaid
erDiagram
    DEPT ||--o{ EMP : "beschaeftigt (DEPTNO)"
    DEPT {
        number DEPTNO PK
        varchar2 DNAME
        varchar2 LOC
    }
    EMP {
        number EMPNO PK
        varchar2 ENAME
        number SAL
        number COMM
        number DEPTNO FK
    }
```
*Alt-Text: ER-Diagramm der Kernbeziehung zwischen SCOTT.DEPT (1) und SCOTT.EMP (N) über DEPTNO.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** Warum liefert `SELECT ename, sal + comm FROM scott.emp;` bei 10 von 14 Mitarbeitenden `NULL`? Prüfe, welche der beiden Korrekturen stimmt: `NVL(sal + comm, 0)` vs. `sal + NVL(comm, 0)`. *(Lösung: Nur `sal + NVL(comm, 0)` bewahrt `sal`, während `NVL(sal + comm, 0)` das gesamte Gehalt auf `0` setzen würde!)*
- **Basis:** Gib `empno, ename, sal` für alle `scott.emp` aus.
- **Plus:** Gib `ename || ' verdient ' || (sal + NVL(comm, 0))` mit sauberem Alias aus.
- **Challenge:** Vergleiche die Ausgabe mit `q'[...]'`-Quote-Literals und prüfe in `hr.employees`, warum dort `commission_pct` eine Dezimalzahl (`0.2`) statt eines Fixbetrags ist.

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

*Arbeitsmodus: Je 1 Person vor Ort (Headset) + 1 Person via Teams im Breakout-Room; Rollenwechsel Driver/Navigator nach 8 Minuten.*

1. **Paaraufgabe A (NULL-Detektiv):** Analysiert gemeinsam `scott.emp` und formuliert eine Query, die `ename`, `sal`, `comm`, das fehlerhafte `sal + comm` und ein korrektes Gesamtgehalt mit `NVL(comm, 0)` ausgibt. Schreibt eine zweite Variante mit `q'[...]'`-Literal als formatierten Satz.
2. **Paaraufgabe B (Fehler-Bingo):** Ein Partner baut absichtlich je einen `ORA-00942`- und `ORA-00904`-Fehler in ein `SELECT` ein und teilt den Screen; der Navigator benennt Ursache und Fix, ohne die Tastatur zu berühren.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Nimm eine Tabelle oder einen CSV-/Excel-Export aus deinem Arbeitsalltag (Lern-Backlog). Identifiziere **Primary Key**, **Foreign Key** und mindestens **eine Spalte, die `NULL` sein darf**. Formuliere ein `SELECT` mit sinnvollen Spalten-Aliasen und `DISTINCT` auf eine Kategorien-Spalte.
