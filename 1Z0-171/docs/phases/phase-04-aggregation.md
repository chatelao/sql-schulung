# Phase 4: Grouping & Aggregating Data (`L069`–`L082`)

**Exam Domain**: Domain 3 Teil 2 (*Aggregate Functions*, ca. 7 % der Prüfung)  
**Verwendete Schemas**: `SCOTT.EMP`, `HR.EMPLOYEES`  
**Interactive Studio**: [Phase 4 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-4) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-4) · [Human Compiler](https://chatelao.github.io/sql-schulung/#labs/compiler) · [Flashcards D3](https://chatelao.github.io/sql-schulung/#flashcards/D3)

---

## Aggregate Functions & `NULL` Traps (`L069a`–`L073`)

### `L069a` — Gesamtsummen berechnen mit `SUM`
- **Lernziel**: Du summierst numerische Spalten über viele Zeilen mit `SUM` und weißt, dass `NULL` ignoriert wird. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L069`](https://chatelao.github.io/sql-schulung/#curriculum/L069) · [SQL Ref: SUM](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SUM.html)
- **Regel**: `SUM` funktioniert ausschließlich auf numerischen Werten (und ignoriert `NULL`).
- **Beispiel (Copy-Paste ausführbar — liefert `29025`)**:
  ```sql
  SELECT SUM(sal) AS total_payroll
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne die Gesamtsumme aller gezahlten Provisionen (`comm`) in `scott.emp` (erwartet: `2200`):
  ```sql
  SELECT XXX(comm) AS total_comm
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SUM(comm) AS total_comm
      FROM scott.emp
    ;
    ```
    Liefert `2200` (`300 + 500 + 1400 + 0`); die 10 `NULL`-Werte werden sauber übersprungen.

### `L069b` — Durchschnittswerte berechnen mit `AVG`
- **Lernziel**: Du berechnest arithmetische Mittelwerte auf numerischen Spalten mit `AVG`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L069`](https://chatelao.github.io/sql-schulung/#curriculum/L069) · [SQL Ref: AVG](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/AVG.html)
- **Regel**: `AVG` funktioniert nur auf Zahlen und teilt durch die Anzahl *nicht-leerer* Zeilen (Details dazu in `L071`).
- **Beispiel (Copy-Paste ausführbar — liefert `2073.21`)**:
  ```sql
  SELECT ROUND(AVG(sal), 2) AS avg_sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne das durchschnittliche Gehalt (`salary`) in `HR.EMPLOYEES` (auf 2 Nachkommastellen gerundet):
  ```sql
  SELECT ROUND(XXX(salary), 2) AS avg_hr_sal
    FROM hr.employees
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ROUND(AVG(salary), 2) AS avg_hr_sal
      FROM hr.employees
    ;
    ```
    Liefert `6461.83`.

### `L069c` — Kleinsten Wert finden mit `MIN`
- **Lernziel**: Du ermittelst kleinste Zahlen, früheste Daten oder alphabetisch erste Strings mit `MIN`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L069`](https://chatelao.github.io/sql-schulung/#curriculum/L069) · [SQL Ref: MIN](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MIN.html)
- **Regel**: `MIN` funktioniert auf **Zahlen, Strings und Datumsangaben**.
- **Beispiel (Copy-Paste ausführbar — liefert `800`)**:
  ```sql
  SELECT MIN(sal) AS min_sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde das früheste Einstellungsdatum (`hiredate`) in `scott.emp`:
  ```sql
  SELECT XXX(hiredate) AS earliest_hire
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT MIN(hiredate) AS earliest_hire
      FROM scott.emp
    ;
    ```
    Liefert `1980-12-17` (`SMITH`).

### `L069d` — Größten Wert finden mit `MAX`
- **Lernziel**: Du ermittelst größte Zahlen, späteste Daten oder alphabetisch letzte Strings mit `MAX`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L069`](https://chatelao.github.io/sql-schulung/#curriculum/L069) · [SQL Ref: MAX](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MAX.html)
- **Regel**: `MAX` funktioniert auf **Zahlen, Strings und Datumsangaben**.
- **Beispiel (Copy-Paste ausführbar — liefert `5000`)**:
  ```sql
  SELECT MAX(sal) AS max_sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde das späteste Einstellungsdatum (`hiredate`) in `scott.emp`:
  ```sql
  SELECT XXX(hiredate) AS latest_hire
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT MAX(hiredate) AS latest_hire
      FROM scott.emp
    ;
    ```
    Liefert `1987-05-23` (`ADAMS`).

### `L070a` — Alle Zeilen zählen mit `COUNT(*)`
- **Lernziel**: Du zählst die Gesamtanzahl aller Ergebniszeilen inklusive `NULL`-Zeilen mit `COUNT(*)`. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L070`](https://chatelao.github.io/sql-schulung/#curriculum/L070) · [SQL Ref: COUNT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COUNT.html)
- **Beispiel (Copy-Paste ausführbar — liefert `14`)**:
  ```sql
  SELECT COUNT(*) AS total_rows
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zähle sämtliche Zeilen in `HR.EMPLOYEES` (erwartet: `107`):
  ```sql
  SELECT COUNT(XXX) AS total_staff
    FROM hr.employees
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*) AS total_staff
      FROM hr.employees
    ;
    ```
    `COUNT(*)` zählt ausnahmslos alle Zeilen der Tabelle (`107`).

### `L070b` — Nicht-leere Werte zählen mit `COUNT(col)`
- **Lernziel**: Du zählst nur die Zeilen mit echtem Wert (`IS NOT NULL`) über `COUNT(spalte)`. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L070`](https://chatelao.github.io/sql-schulung/#curriculum/L070) · [SQL Ref: COUNT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COUNT.html)
- **Beispiel (Copy-Paste ausführbar — liefert `4`, denn 10 sind `NULL`)**:
  ```sql
  SELECT COUNT(comm) AS non_null_comms
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zähle in `HR.EMPLOYEES`, wie viele Mitarbeitende eine eingetragene `commission_pct` besitzen (erwartet: `35`):
  ```sql
  SELECT COUNT(XXX) AS sales_staff
    FROM hr.employees
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(commission_pct) AS sales_staff
      FROM hr.employees
    ;
    ```
    `COUNT(col)` überspringt sämtliche `NULL`-Werte und liefert `35` von `107`.

### `L070c` — Eindeutige Werte zählen mit `COUNT(DISTINCT col)`
- **Lernziel**: Du zählst unterschiedliche, nicht-leere Werte in einer Spalte über `COUNT(DISTINCT spalte)`. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L070`](https://chatelao.github.io/sql-schulung/#curriculum/L070) · [SQL Ref: COUNT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COUNT.html)
- **Beispiel (Copy-Paste ausführbar — liefert `5`)**:
  ```sql
  SELECT COUNT(DISTINCT job) AS unique_jobs
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Wie viele unterschiedliche Abteilungen (`deptno`) sind in `scott.emp` belegt (erwartet: `3`)?
  ```sql
  SELECT COUNT(XXX deptno) AS unique_depts
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(DISTINCT deptno) AS unique_depts
      FROM scott.emp
    ;
    ```
    Liefert `3` (`10`, `20`, `30` — Dept `40` hat keine Mitarbeitenden).

### `L071` — Die `AVG` + `NULL`-Falle auf `SCOTT.EMP.COMM` beweisen
- **Lernziel**: Du beweist rechnerisch, warum Aggregate Functions (außer `COUNT(*)`) `NULL`-Werte ignorieren. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L071`](https://chatelao.github.io/sql-schulung/#curriculum/L071)
- **Herleitung**:
  - Provisionen in `SCOTT.EMP`: `300, 500, 1400, 0` (4 Zeilen) + `10× NULL`.
  - `AVG(comm)` = `(300 + 500 + 1400 + 0) / 4` = **`550`** (teilt durch 4!).
  - `AVG(NVL(comm, 0))` = `2200 / 14` = **`157.14`** (teilt durch alle 14 Mitarbeiter!).
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ROUND(AVG(comm), 2) AS nur_nicht_null
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Beweise per direktem Vergleich auf `scott.emp`, wie `NVL` den Durchschnitt über alle 14 Mitarbeitenden verändert:
  ```sql
  SELECT ROUND(AVG(comm), 2) AS nur_nicht_null
       , ROUND(AVG(XXX(comm, 0)), 2) AS alle_14
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ROUND(AVG(comm), 2) AS nur_nicht_null
         , ROUND(AVG(NVL(comm, 0)), 2) AS alle_14
      FROM scott.emp
    ;
    ```
    `AVG(comm)` teilt `2200 / 4 = 550`, während `AVG(NVL(comm, 0))` `2200 / 14 = 157.14` berechnet!

### `L072` — Group Functions mit Single-Row Columns kombinieren (`ORA-00937`)
- **Lernziel**: Du erkennst und behebst `ORA-00937: not a single-group group function`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L072`](https://chatelao.github.io/sql-schulung/#curriculum/L072)
- **Beispiel (`ORA-00937` provozieren — Copy-Paste ausführbar)**:
  ```sql
  SELECT deptno
       , MAX(sal)
    FROM scott.emp
  ;
  ```
  Oracle bricht mit `ORA-00937` ab, weil `deptno` 14 Einzelwerte hat, `MAX(sal)` aber nur 1 Gruppenwert ist.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Repariere das Statement mit `GROUP BY`, sodass du das Höchstgehalt je `deptno` erhältst (3 Zeilen):
  ```sql
  SELECT deptno
       , MAX(sal) AS max_sal
    FROM scott.emp
   GROUP BY XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT deptno
         , MAX(sal) AS max_sal
      FROM scott.emp
     GROUP BY deptno
    ;
    ```
    Jede nicht-aggregierte `SELECT`-Spalte muss im `GROUP BY` stehen.

### `L073` — Aggregate Practice Lab auf `HR.EMPLOYEES`
- **Lernziel**: Du wendest `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` sicher auf `HR.EMPLOYEES` an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L073`](https://chatelao.github.io/sql-schulung/#curriculum/L073)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT COUNT(*) AS total_staff
       , COUNT(commission_pct) AS sales_staff
    FROM hr.employees
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze beide `AVG`-Spalten (`commission_pct` vs. `NVL(commission_pct, 0)`) auf `HR.EMPLOYEES`:
  ```sql
  SELECT COUNT(*) AS total_staff
       , COUNT(commission_pct) AS sales_staff
       , ROUND(AVG(XXX), 4) AS avg_sales_comm
       , ROUND(AVG(NVL(XXX, 0)), 4) AS avg_company_comm
    FROM hr.employees
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*) AS total_staff
         , COUNT(commission_pct) AS sales_staff
         , ROUND(AVG(commission_pct), 4) AS avg_sales_comm
         , ROUND(AVG(NVL(commission_pct, 0)), 4) AS avg_company_comm
      FROM hr.employees
    ;
    ```
    Ergebnis: `107 | 35 | 0.2229 | 0.0729`.

---

## `GROUP BY`, `HAVING` & Nested Aggregates (`L074`–`L078`)

### `L074` — Gruppieren nach einer einzelnen Spalte
- **Lernziel**: Du bildest Gruppen mit `GROUP BY` und berechnest Kennzahlen pro Gruppe. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L074`](https://chatelao.github.io/sql-schulung/#curriculum/L074)
- **Beispiel (Copy-Paste ausführbar — 3 Zeilen: `10: 3 | 8750`, `20: 5 | 10875`, `30: 6 | 9400`)**:
  ```sql
  SELECT deptno
       , COUNT(*) AS headcount
       , SUM(sal) AS payroll
    FROM scott.emp
   GROUP BY deptno
   ORDER BY deptno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib je `job` die Mitarbeiteranzahl in `scott.emp` aus, sortiert nach Anzahl absteigend:
  ```sql
  SELECT job
       , COUNT(*) AS cnt
    FROM scott.emp
   XXX BY job
   ORDER BY XXX DESC
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job
         , COUNT(*) AS cnt
      FROM scott.emp
     GROUP BY job
     ORDER BY cnt DESC
    ;
    ```
    `ORDER BY` darf im Gegensatz zu `WHERE`/`HAVING` den Alias `cnt` verwenden (5 Zeilen).

### `L075` — Gruppieren nach mehreren Spalten & `ORA-00979` beheben
- **Lernziel**: Du gruppierst nach mehreren Spalten und hältst die strikte `GROUP BY`-Regel ein. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L075`](https://chatelao.github.io/sql-schulung/#curriculum/L075)
- **Regel**: Jede nicht aggregierte Spalte in `SELECT` **muss** in `GROUP BY` stehen (Spalten aus `GROUP BY` müssen aber *nicht* zwingend in `SELECT` erscheinen). Verstoß → `ORA-00979`.
- **Beispiel (`ORA-00979` provozieren — `job` fehlt in `GROUP BY`)**:
  ```sql
  SELECT deptno
       , job
       , SUM(sal) AS sum_sal
    FROM scott.emp
   GROUP BY deptno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Behebe `ORA-00979`, indem du die fehlende Spalte in `GROUP BY` ergänzt:
  ```sql
  SELECT deptno
       , job
       , SUM(sal) AS sum_sal
    FROM scott.emp
   GROUP BY deptno
       , XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT deptno
         , job
         , SUM(sal) AS sum_sal
      FROM scott.emp
     GROUP BY deptno
         , job
    ;
    ```
    Beide nicht-aggregierten Spalten (`deptno` und `job`) müssen im `GROUP BY` stehen (`9 Zeilen`).

### `L076` — `WHERE` vs. `HAVING`
- **Lernziel**: Du unterscheidest Zeilenfilter vor der Gruppierung (`WHERE`) von Gruppenfiltern nach der Gruppierung (`HAVING`). *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L076`](https://chatelao.github.io/sql-schulung/#curriculum/L076)
- **Beispiel (Copy-Paste ausführbar — liefert `Dept 20 (2175)`)**:
  ```sql
  SELECT deptno
       , ROUND(AVG(sal), 2) AS avg_sal
    FROM scott.emp
   WHERE job <> 'PRESIDENT'
   GROUP BY deptno
  HAVING AVG(sal) > 2000
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    Group Functions (`AVG(sal) > 2000`) dürfen **niemals** in `WHERE` stehen (`ORA-00934`).

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne das Durchschnittsgehalt je `deptno` nur für `sal >= 1000` und zeige nur Abteilungen mit Schnitt `> 2000`:
  ```sql
  SELECT deptno
       , AVG(sal) AS avg_sal
    FROM scott.emp
     XXX sal >= 1000
   GROUP BY deptno
     XXX AVG(sal) > 2000
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT deptno
         , AVG(sal) AS avg_sal
      FROM scott.emp
     WHERE sal >= 1000
     GROUP BY deptno
    HAVING AVG(sal) > 2000
    ;
    ```
    `WHERE` filtert vor der Gruppierung, `HAVING` filtert fertige Gruppen danach.

### `L077` — Verschachtelte Group Functions (Maximale Tiefe = 2)
- **Lernziel**: Du liest und schreibst 2-stufig verschachtelte Aggregate korrekt. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L077`](https://chatelao.github.io/sql-schulung/#curriculum/L077)
- **Beispiel (Copy-Paste ausführbar — liefert `2916.67` in 1 Zeile)**:
  ```sql
  SELECT ROUND(MAX(AVG(sal)), 2) AS highest_dept_avg
    FROM scott.emp
   GROUP BY deptno
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    Beim Verschachteln zweier Group Functions ist `GROUP BY` Pflicht, und es darf **keine** unaggregierte Spalte (wie `deptno`) in der `SELECT`-Liste stehen (`ORA-00937`)! Eine **3. Ebene** (`SUM(MAX(AVG(sal)))`) ist verboten (`ORA-00935`).

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde über eine 2-stufig verschachtelte Group Function den *niedrigsten* Abteilungs-Durchschnitt (`MIN(AVG(sal))`) in `scott.emp`:
  ```sql
  SELECT ROUND(XXX(AVG(sal)), 2) AS lowest_dept_avg
    FROM scott.emp
   GROUP BY deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ROUND(MIN(AVG(sal)), 2) AS lowest_dept_avg
      FROM scott.emp
     GROUP BY deptno
    ;
    ```
    Liefert `1566.67` (Schnitt von `DEPT 30`).

### `L078` — Payroll Summary Lab (`HR.EMPLOYEES`)
- **Lernziel**: Du erstellst mehrstufige Gruppenauswertungen auf `HR.EMPLOYEES`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L078`](https://chatelao.github.io/sql-schulung/#curriculum/L078)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT department_id
       , COUNT(*) AS cnt
    FROM hr.employees
   GROUP BY department_id
  HAVING COUNT(*) >= 10
   ORDER BY cnt DESC
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib je `department_id` und `job_id` in `HR.EMPLOYEES` die Anzahl Mitarbeiter sowie `MIN(salary)` und `MAX(salary)` aus — aber nur für Kombinationen mit mindestens `5` Mitarbeitern (erwartet: 4 Zeilen):
  ```sql
  SELECT department_id
       , job_id
       , COUNT(*) AS cnt
       , MIN(salary) AS min_sal
       , MAX(salary) AS max_sal
    FROM hr.employees
   GROUP BY department_id
       , job_id
  HAVING COUNT(*) >= XXX
   ORDER BY cnt DESC
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT department_id
         , job_id
         , COUNT(*) AS cnt
         , MIN(salary) AS min_sal
         , MAX(salary) AS max_sal
      FROM hr.employees
     GROUP BY department_id
         , job_id
    HAVING COUNT(*) >= 5
     ORDER BY cnt DESC
    ;
    ```
    Liefert 4 Gruppen (`50/ST_CLERK`, `50/SH_CLERK`, `80/SA_REP`, `60/IT_PROG`).

---

## Konsolidierung & Checkpoint #2 (`L079`–`L082`)

### `L079` — Konsolidierungs-Lab (Functions + Grouping)
- **Lernziel**: Du kombinierst Single-Row Functions (`TO_CHAR`, `NVL`, `CASE`) mit `GROUP BY` und `HAVING`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L079`](https://chatelao.github.io/sql-schulung/#curriculum/L079)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT job
       , SUM(sal + NVL(comm, 0)) AS total_comp
    FROM scott.emp
   GROUP BY job
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gruppiere `SCOTT.EMP` nach dem Einstellungsjahr (`TO_CHAR(hiredate, 'YYYY')`) und zeige je Jahr Mitarbeiteranzahl und Gesamtsumme `sal + NVL(comm, 0)` (4 Zeilen für 1980, 1981, 1982, 1987):
  ```sql
  SELECT TO_CHAR(hiredate, 'XXX') AS hire_year
       , COUNT(*) AS hires
       , SUM(sal + NVL(comm, 0)) AS total_comp
    FROM scott.emp
   GROUP BY TO_CHAR(hiredate, 'XXX')
   ORDER BY hire_year
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_CHAR(hiredate, 'YYYY') AS hire_year
         , COUNT(*) AS hires
         , SUM(sal + NVL(comm, 0)) AS total_comp
      FROM scott.emp
     GROUP BY TO_CHAR(hiredate, 'YYYY')
     ORDER BY hire_year
    ;
    ```

### `L080` — „Human Compiler“ Drill #1 (Code lesen ohne IDE)
- **Lernziel**: Du beurteilst SQL-Code aus den Phasen 1–4 rein im Kopf auf Zeilen/0 Zeilen/`ORA-`-Fehler. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L080`](https://chatelao.github.io/sql-schulung/#curriculum/L080) · [Human Compiler (Phasen 1–4) starten ↗](https://chatelao.github.io/sql-schulung/#labs/compiler/phase-1-4)
- **Selbstlern-Aufgabe:** Löse 6 Aufgaben im [Human Compiler Drill (Phasen 1–4)](https://chatelao.github.io/sql-schulung/#labs/compiler/phase-1-4), ohne vorher eine DB zu öffnen.

??? success "Musterlösung & Erklärung"
    Achte bei jeder Aufgabe auf die drei Klassiker: `NULL` in Arithmetik/`NOT IN`, `WHERE` vs. `HAVING` und `NVL`-Typkompatibilität.

### `L081` — Identical Checkpoint #2 (Assessment)
- **Lernziel**: Du misst deinen Wissenssprung nach Domain 3 (25 % Prüfungsgewicht!). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L081`](https://chatelao.github.io/sql-schulung/#curriculum/L081) · [Checkpoint `CP-2` starten ↗](https://chatelao.github.io/sql-schulung/#checkpoints/CP-2)
- **Erwartetes Niveau**: **50–60 %** gesamt.
- **Selbstlern-Aufgabe:** Absolviere [CP-2 im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-2) (22 Fragen + Part B + Part C).

??? success "Musterlösung & Erklärung"
    Zielwert nach Phase 4: **50–60 %** Gesamtscore (großer Zuwachs durch Functions & Grouping).

### `L082` — Fortschrittsvergleich & Reflexion (`CP-2` vs. `CP-0..1`)
- **Lernziel**: Du wertest dein Delta-Diagramm aus und identifizierst verbleibende Blind Spots in Domains 1–3. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L082`](https://chatelao.github.io/sql-schulung/#curriculum/L082) · [`CP-2` Reflexion](https://chatelao.github.io/sql-schulung/#checkpoints/CP-2)
- **Selbstlern-Aufgabe:** Vergleiche `CP-2` mit `CP-1`: Welche Domain aus Phase 3–4 hat am stärksten zugelegt, und wo liegt noch ein Blind Spot?

??? success "Musterlösung & Erklärung"
    Halte mindestens 1 konkrete Übungsmaßnahme im Reflexions-Log für Phase 5–6 fest.

---

### Visuelle Orientierung: Logische Abarbeitung & NULL-Verhalten

```mermaid
flowchart LR
    F["1. FROM / JOIN"] --> W["2. WHERE (Zeilen filtern)"]
    W --> G["3. GROUP BY (Gruppen bilden)"]
    G --> H["4. HAVING (Gruppen filtern)"]
    H --> S["5. SELECT (Aggregate & Aliase)"]
    S --> O["6. ORDER BY"]
```
*Alt-Text: Logische Abarbeitungsreihenfolge einer SQL-Abfrage von FROM bis ORDER BY.*

```mermaid
flowchart TD
    D["4 Zeilen in COMM: 300, 500, 1400, NULL"] --> CS["COUNT(*) = 4"]
    D --> CC["COUNT(comm) = 3 (NULL ignoriert)"]
    D --> AC["AVG(comm) = 733.33 (Summe / 3)"]
    D --> AN["AVG(NVL(comm,0)) = 550 (Summe / 4)"]
```
*Alt-Text: Unterschied zwischen COUNT(*), COUNT(col), AVG(col) und AVG(NVL(col,0)) bei NULL-Werten.*

```mermaid
flowchart LR
    G["GROUP BY (deptno, job)"] --> R["ROLLUP(deptno, job): Teilsumme je deptno + Gesamtsumme"]
    G --> C["CUBE(deptno, job): zusätzlich Teilsumme je job"]
```
*Alt-Text: Vergleich von einfachem GROUP BY mit ROLLUP und CUBE für Zwischen- und Gesamtsummen.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Bewerten):** Ein Manager fragt nach der durchschnittlichen Provision in `scott.emp`. Warum ist `AVG(comm)` (`550`) fachlich falsch, wenn 10 Personen `0` Provision erhalten? *(Lösung: `AVG(comm)` ignoriert die 10 `NULL`-Zeilen; korrekt für alle 14 Personen ist `AVG(NVL(comm, 0))` = `157.14`.)*
- **Basis:** `COUNT(*)`, `MIN(sal)`, `MAX(sal)` je `deptno`.
- **Plus:** Filtere per `WHERE sal >= 1000` und `HAVING COUNT(*) >= 3`, sortiert nach `AVG(sal) DESC`.
- **Challenge (Advanced-Ausblick):** Ergänze Zwischensummen mit `ROLLUP(deptno, job)` ([Modul 6](../advanced/modul-06-patterns-performance.md)).

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (NULL-Verzerrung):** Vergleicht in `scott.emp` `AVG(comm)` mit `AVG(NVL(comm, 0))` sowie `COUNT(*)` mit `COUNT(comm)`. Erklärt in 2 Sätzen, welche Kennzahl für das Management irreführend wäre.
2. **Paaraufgabe B (`WHERE` vs. `HAVING`):** Schreibt eine Auswertung auf `hr.employees`, die nur Mitarbeitende mit `salary >= 3000` berücksichtigt (`WHERE`) und nur Abteilungen mit mindestens 5 solchen Personen und Durchschnittsgehalt > 6000 anzeigt (`HAVING`).

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Baue ein Monats- oder Abteilungs-KPI-Reporting aus deinem Arbeitsalltag nach (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`, `GROUP BY`, `HAVING`) und dokumentiere explizit, wie `NULL`-Werte in der Kennzahl behandelt werden.
