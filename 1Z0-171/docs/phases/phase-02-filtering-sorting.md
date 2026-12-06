# Phase 2: Filtering, Sorting & Substitution Variables (`L021`–`L042`)

**Exam Domain**: Domain 2 (*Retrieving and Sorting Data*, 15 % gesamt)  
**Verwendete Schemas**: `SCOTT.EMP`, `HR.EMPLOYEES`, `HR.JOBS`  
**Interactive Studio**: [Phase 2 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-2) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-2) · [SQL\*Plus Simulator](https://chatelao.github.io/sql-schulung/#labs/sqlplus) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

---

## `WHERE`-Klausel & einfache Vergleiche (`L021`–`L024`)

### `L021` — Zeilen filtern mit `WHERE`
- **Lernziel**: Du schränkst Abfrageergebnisse gezielt auf relevante Zeilen ein. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L021`](https://chatelao.github.io/sql-schulung/#curriculum/L021) · [SQL Ref: SELECT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE deptno = 10
  ;
  ```
  **Erwartete Ausgabe**: 3 Zeilen (`CLARK`, `KING`, `MILLER`).
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `SCOTT.EMP`, die mehr als `2500` verdienen (erwartet: 5 Zeilen):
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE sal > XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , job
         , sal
      FROM scott.emp
     WHERE sal > 2500
    ;
    ```
    Liefert 5 Zeilen: `JONES (2975)`, `BLAKE (2850)`, `SCOTT (3000)`, `KING (5000)`, `FORD (3000)`.

### `L022` — Comparison Operators (`=`, `<>`, `!=`, `<`, `>`, `<=`, `>=`)
- **Lernziel**: Du verwendest Vergleichsoperatoren sicher und beachtest Case-Sensitivity bei Zeichenketten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L022`](https://chatelao.github.io/sql-schulung/#curriculum/L022) · [SQL Ref: Comparison Conditions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Comparison-Conditions.html)
- **Konzept**: SQL-Schlüsselwörter sind case-insensitive (`select` = `SELECT`), aber **Zeichenketten innerhalb von `'...'` sind case-sensitive** (`'CLERK'` ≠ `'clerk'`).
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE job <> 'CLERK'
  ;
  ```
  Liefert alle 10 Mitarbeitenden, die *nicht* `'CLERK'` sind.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Die folgende Query mit `'clerk'` liefert **0 Zeilen**, obwohl es 4 Clerks gibt. Korrigiere `XXX` auf die exakte Schreibweise:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE job = 'XXX'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
      FROM scott.emp
     WHERE job = 'CLERK'
    ;
    ```
    In `SCOTT.EMP` ist `JOB` in Großbuchstaben (`'CLERK'`) gespeichert. Liefert `SMITH`, `ADAMS`, `JAMES`, `MILLER`.

### `L023` — Date Literals in `WHERE`
- **Lernziel**: Du filterst Datumsspalten portabel mit dem ANSI-Date-Literal `DATE 'YYYY-MM-DD'`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L023`](https://chatelao.github.io/sql-schulung/#curriculum/L023) · [SQL Ref: Literals](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , hiredate
    FROM scott.emp
   WHERE hiredate >= DATE '1982-01-01'
  ;
  ```
  **Erwartete Ausgabe**: 3 Zeilen (`SCOTT`, `ADAMS`, `MILLER`).
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeitenden in `scott.emp`, die nach dem `01.01.1982` eingestellt wurden (Format `YYYY-MM-DD`):
  ```sql
  SELECT ename
       , hiredate
    FROM scott.emp
   WHERE hiredate > DATE 'XXX'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , hiredate
      FROM scott.emp
     WHERE hiredate > DATE '1982-01-01'
    ;
    ```
    ANSI Date Literals nutzen immer das Format `DATE 'YYYY-MM-DD'` unabhängig von `NLS_DATE_FORMAT` (`2 Zeilen`: `SCOTT`, `ADAMS`).

### `L024` — Warum `SELECT`-Aliases in `WHERE` fehlschlagen
- **Lernziel**: Du verstehst die logische Verarbeitungsreihenfolge (`FROM` → `WHERE` → `SELECT` → `ORDER BY`). *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L024`](https://chatelao.github.io/sql-schulung/#curriculum/L024) · [SQL Syntax Cheat Sheet](../cheatsheets/sql-syntax.md)
- **Exam Trap**: `SELECT ename, sal * 12 annual FROM scott.emp WHERE annual > 30000;` wirft **`ORA-00904: "ANNUAL": invalid identifier`**, weil Oracle `WHERE` *vor* `SELECT` auswertet.
- **Beispiel (Fehlerhafte Referenz per Copy-Paste reproduzieren)**:
  ```sql
  SELECT ename
       , sal * 12 AS annual
    FROM scott.emp
   WHERE annual > 30000
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Repariere die fehlerhafte Query für `XXX`, sodass sie alle Mitarbeiter mit Jahresgehalt > 30.000 liefert (erwartet: 5 Zeilen):
  ```sql
  SELECT ename
       , sal * 12 AS annual
    FROM scott.emp
   WHERE XXX > 30000
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 AS annual
      FROM scott.emp
     WHERE sal * 12 > 30000
    ;
    ```
    Da `WHERE` vor `SELECT` ausgeführt wird, muss der Rechenausdruck `sal * 12` direkt in `WHERE` wiederholt werden.

---

## Range-, List-, Pattern- & Null-Filter (`L025`–`L028b`)

### `L025` — Inklusive Bereiche mit `BETWEEN ... AND ...`
- **Lernziel**: Du filterst Wertebereiche inklusiv und vermeidest die Reihenfolge-Falle. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L025`](https://chatelao.github.io/sql-schulung/#curriculum/L025) · [SQL Ref: BETWEEN Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/BETWEEN-Condition.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal BETWEEN 1250 AND 2850
  ;
  ```
  **Erwartete Ausgabe**: 7 Zeilen (`ALLEN`, `WARD`, `MARTIN`, `BLAKE`, `CLARK`, `TURNER`, `MILLER` — beide Grenzen inklusive!).

!!! warning "1Z0-171 Exam Trap"
    Die Untergrenze muss **zuerst** stehen: `WHERE sal BETWEEN 2850 AND 1250` ist gültiges SQL, liefert aber **0 Zeilen**!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib alle Mitarbeitenden mit Gehalt zwischen `1250` und `1600` (inklusive Grenzen!) aus:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal XXX 1250 XXX 1600
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     WHERE sal BETWEEN 1250 AND 1600
    ;
    ```
    `BETWEEN` ist immer inklusive (`>= 1250 AND <= 1600`, `4 Zeilen`).

### `L026a` — Mengenzugehörigkeit mit `IN`
- **Lernziel**: Du prüfst Zugehörigkeit zu Wertelisten kompakt mit `IN`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L026`](https://chatelao.github.io/sql-schulung/#curriculum/L026) · [SQL Ref: IN Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/IN-Condition.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE job IN ('MANAGER', 'ANALYST')
  ;
  ```
  **Erwartete Ausgabe**: 5 Zeilen (`JONES`, `BLAKE`, `CLARK`, `SCOTT`, `FORD`).
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `SCOTT.EMP`, deren `deptno` in der Liste `10` oder `30` liegt (erwartet: 9 Zeilen):
  ```sql
  SELECT ename
       , deptno
    FROM scott.emp
   WHERE deptno XXX (10, 30)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
     WHERE deptno IN (10, 30)
    ;
    ```
    `IN (10, 30)` ist gleichbedeutend mit `deptno = 10 OR deptno = 30`.

### `L026b` — Ausschluss mit `NOT IN` & die `NULL`-Falle
- **Lernziel**: Du schließt Wertelisten mit `NOT IN` aus und weißt, warum ein `NULL` in der Liste alle Treffer zerstört. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L026`](https://chatelao.github.io/sql-schulung/#curriculum/L026) · [SQL Ref: IN Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/IN-Condition.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE job NOT IN ('CLERK', 'SALESMAN')
  ;
  ```
  Liefert 6 Zeilen (`JONES`, `BLAKE`, `CLARK`, `SCOTT`, `KING`, `FORD`).

!!! warning "1Z0-171 Exam Trap"
    Steht in einer `NOT IN (...)`-Liste auch nur ein einziges `NULL`, liefert die gesamte Abfrage **0 Zeilen**!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Teste die Falle selbst (`XXX` durch `NULL` ersetzen) und erkläre, warum **0 Zeilen** herauskommen:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE empno NOT IN (7369, XXX)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
      FROM scott.emp
     WHERE empno NOT IN (7369, NULL)
    ;
    ```
    `NOT IN (7369, NULL)` entspricht `empno != 7369 AND empno != NULL`. Da `empno != NULL` immer `UNKNOWN` ergibt, ist die gesamte `AND`-Bedingung für jede Zeile `UNKNOWN` → **0 Zeilen**!

### `L027a` — Pattern Matching mit `LIKE` (`%` und `_`)
- **Lernziel**: Du suchst Textmuster mit `%` (0..n Zeichen) und `_` (exakt 1 Zeichen). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L027`](https://chatelao.github.io/sql-schulung/#curriculum/L027) · [SQL Ref: LIKE Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Pattern-matching-Conditions.html)
- **Beispiel 1 (`%` für beliebig viele Zeichen — 2 Zeilen: `ALLEN`, `ADAMS`)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE ename LIKE 'A%'
  ;
  ```
- **Beispiel 2 (`_` für genau 1 Zeichen — 1 Zeile: `SMITH`)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE ename LIKE '___TH'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `SCOTT.EMP`, deren Name an der **zweiten Stelle** ein `'L'` hat (erwartet: 3 Zeilen: `ALLEN`, `BLAKE`, `CLARK`):
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE ename LIKE 'XXX'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
      FROM scott.emp
     WHERE ename LIKE '_L%'
    ;
    ```
    `_` steht für genau 1 beliebiges Zeichen, `'L'` an 2. Position, `%` für 0..N weitere Zeichen.

### `L027b` — Wörtliche Platzhalter suchen mit `LIKE ... ESCAPE`
- **Lernziel**: Du maskierst wörtliche `_`- oder `%`-Zeichen in Suchmustern über `ESCAPE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L027`](https://chatelao.github.io/sql-schulung/#curriculum/L027) · [SQL Ref: LIKE Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Pattern-matching-Conditions.html)
- **Beispiel (Copy-Paste ausführbar — liefert `SA_MAN`, `SA_REP`)**:
  ```sql
  SELECT job_id
    FROM hr.jobs
   WHERE job_id LIKE 'SA\_%' ESCAPE '\'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde in `HR.JOBS` alle Job-IDs, die mit `'IT_'` beginnen (maskiere `_` mit `\` und `ESCAPE '\'`):
  ```sql
  SELECT job_id
    FROM hr.jobs
   WHERE job_id LIKE 'XXX' ESCAPE '\'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job_id
      FROM hr.jobs
     WHERE job_id LIKE 'IT\_%' ESCAPE '\'
    ;
    ```
    Ohne `ESCAPE '\'` würde `_` als Wildcard jedes Zeichen nach `IT` akzeptieren (`IT_PROG`, 1 Zeile).

### `L028a` — Fehlende Werte finden mit `IS NULL`
- **Lernziel**: Du filterst `NULL`-Werte korrekt mit `IS NULL` statt `= NULL`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L028`](https://chatelao.github.io/sql-schulung/#curriculum/L028) · [SQL Ref: Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html)
- **Beispiel (Copy-Paste ausführbar — 10 Zeilen)**:
  ```sql
  SELECT ename
       , comm
    FROM scott.emp
   WHERE comm IS NULL
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `WHERE comm = NULL` oder `WHERE comm <> NULL` wirft **keinen** Fehler – es liefert stillschweigend **0 Zeilen**, weil jeder Vergleich mit `NULL` zu `UNKNOWN` auswertet!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Die Query `WHERE mgr = NULL` liefert 0 Zeilen. Korrigiere `XXX`, um den Mitarbeiter ohne Vorgesetzten (`KING`) zu finden:
  ```sql
  SELECT ename
       , mgr
    FROM scott.emp
   WHERE mgr XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , mgr
      FROM scott.emp
     WHERE mgr IS NULL
    ;
    ```
    Liefert `KING` (1 Zeile).

### `L028b` — Vorhandene Werte finden mit `IS NOT NULL`
- **Lernziel**: Du schließt `NULL`-Werte mit `IS NOT NULL` aus (und erkennst den Unterschied zu `0`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L028`](https://chatelao.github.io/sql-schulung/#curriculum/L028) · [SQL Ref: Nulls](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html)
- **Beispiel (Copy-Paste ausführbar — 4 Zeilen inkl. `TURNER` mit `0`!)**:
  ```sql
  SELECT ename
       , comm
    FROM scott.emp
   WHERE comm IS NOT NULL
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `HR.EMPLOYEES`, die eine Provision (`commission_pct`) besitzen (erwartet: 35 Zeilen):
  ```sql
  SELECT employee_id
       , last_name
       , commission_pct
    FROM hr.employees
   WHERE commission_pct XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
         , last_name
         , commission_pct
      FROM hr.employees
     WHERE commission_pct IS NOT NULL
    ;
    ```
    Liefert alle **35** Vertriebsmitarbeitenden.

---

## Boolean Logic & Operator Precedence (`L029`–`L033`)

### `L029` — Bedingungen kombinieren mit `AND`
- **Lernziel**: Du verknüpfst mehrere Pflichtbedingungen mit `AND`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L029`](https://chatelao.github.io/sql-schulung/#curriculum/L029)
- **Beispiel (Copy-Paste ausführbar — 3 Zeilen: `ALLEN`, `BLAKE`, `TURNER`)**:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE deptno = 30
     AND sal >= 1500
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle `CLERK`s in `scott.emp` mit einem Gehalt unter `1200`:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE job = 'CLERK'
     XXX sal < 1200
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , job
         , sal
      FROM scott.emp
     WHERE job = 'CLERK'
       AND sal < 1200
    ;
    ```
    Liefert `SMITH` (`800`), `ADAMS` (`1100`) und `JAMES` (`950`).

### `L030` — Bedingungen erweitern mit `OR`
- **Lernziel**: Du lässt alternative Kriterien mit `OR` zu. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L030`](https://chatelao.github.io/sql-schulung/#curriculum/L030)
- **Beispiel (Copy-Paste ausführbar — 6 Zeilen)**:
  ```sql
  SELECT ename
       , deptno
       , job
    FROM scott.emp
   WHERE deptno = 10
      OR job = 'CLERK'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib alle Mitarbeiter aus `SCOTT.EMP` aus, die entweder in Abteilung `20` arbeiten oder den Job `'PRESIDENT'` haben (erwartet: 6 Zeilen):
  ```sql
  SELECT ename
       , deptno
       , job
    FROM scott.emp
   WHERE deptno = 20
      XXX job = 'PRESIDENT'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
         , job
      FROM scott.emp
     WHERE deptno = 20
        OR job = 'PRESIDENT'
    ;
    ```
    Liefert die 5 Mitarbeitenden aus Dept `20` plus `KING` (`PRESIDENT`).

### `L031` — Negieren mit `NOT` & 3-Valued Logic
- **Lernziel**: Du wendest die 3-wertige Logik (`TRUE`, `FALSE`, `UNKNOWN`) auf `AND`, `OR` und `NOT` sicher an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L031`](https://chatelao.github.io/sql-schulung/#curriculum/L031)

| A | B | `A AND B` | `A OR B` | `NOT A` |
| :---: | :---: | :---: | :---: | :---: |
| `TRUE` | `UNKNOWN` | **`UNKNOWN`** | **`TRUE`** | `FALSE` |
| `FALSE` | `UNKNOWN` | **`FALSE`** | **`UNKNOWN`** | `TRUE` |
| `UNKNOWN` | `UNKNOWN` | `UNKNOWN` | `UNKNOWN` | **`UNKNOWN`** |

- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE NOT (job = 'CLERK')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde Mitarbeitende in `deptno` `10` oder `20`, die zusätzlich `sal >= 2500` verdienen:
  ```sql
  SELECT ename
       , deptno
       , sal
    FROM scott.emp
   WHERE (deptno = 10 XXX deptno = 20)
     XXX sal >= 2500
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
         , sal
      FROM scott.emp
     WHERE (deptno = 10 OR deptno = 20)
       AND sal >= 2500
    ;
    ```
    Ohne Klammern würde `AND` vor `OR` binden!

### `L032` — Precedence Rules (`NOT` → `AND` → `OR`)
- **Lernziel**: Du verhinderst logische Fehler durch Verstehen von `AND` vor `OR` und durch Klammern. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L032`](https://chatelao.github.io/sql-schulung/#curriculum/L032)
- **Beispiel 1 (Ohne Klammern — liefert ALLE Salesmen, auch unter 1500!, plus President > 1500 = 5 Zeilen)**:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE job = 'SALESMAN'
      OR job = 'PRESIDENT'
     AND sal > 1500
  ;
  ```
- **Beispiel 2 (Mit Klammern — ändert die Bedeutung komplett = 3 Zeilen: `ALLEN`, `KING`, `TURNER`)**:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE (job = 'SALESMAN' OR job = 'PRESIDENT')
     AND sal > 1500
  ;
  ```
- **Selbstlern-Aufgabe**: Welche Zeilen liefert die folgende Query? Erst im Kopf tippen, dann per Copy-Paste prüfen:
  ```sql
  SELECT ename
       , comm
    FROM scott.emp
   WHERE NOT (comm > 0)
  ;
  ```

??? success "Musterlösung & Erklärung"
    Nur **`TURNER`** (`comm = 0`). Die 10 Zeilen mit `comm IS NULL` ergeben `NOT (UNKNOWN)` = `UNKNOWN` und werden **nicht** zurückgegeben!

### `L033` — Interaktives Precedence-Training (Grenzfälle auf `HR` & `SCOTT`)
- **Lernziel**: Du löst komplexe kombinierte `WHERE`-Filter sicher ohne IDE. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L033`](https://chatelao.github.io/sql-schulung/#curriculum/L033)
- **Beispiel-Vorlage (Ersetze jeweils die `XXX`-Filterbedingungen)**:
  1. `SCOTT.EMP`: Alle Mitarbeiter aus `deptno = 20` oder `30`, die mindestens `2850` verdienen (erwartet: 4 Zeilen):
     ```sql
     SELECT ename
          , deptno
          , sal
       FROM scott.emp
      WHERE deptno IN (XXX, XXX)
        AND sal >= XXX
     ;
     ```
  2. `SCOTT.EMP`: Alle Mitarbeiter, deren `job` weder `'CLERK'` noch `'SALESMAN'` ist (erwartet: 6 Zeilen).
  3. `SCOTT.EMP`: Warum liefert `WHERE NOT (comm > 0)` nicht `SMITH` (erwartet: nur `TURNER`)?
  4. `HR.EMPLOYEES`: Alle Mitarbeiter mit `department_id IN (50, 80)` und `salary >= 10000` (erwartet: 15 Zeilen).
  5. `HR.EMPLOYEES`: Alle Mitarbeiter ohne `commission_pct`, die `IT_PROG` oder `SA_REP` sind (erwartet: 5 Zeilen — alle `IT_PROG`, denn `SA_REP` hat immer eine Provision).

??? success "Musterlösungen zu L033 (1–5)"
    **Aufgabe 1:**
    ```sql
    SELECT ename
         , deptno
         , sal
      FROM scott.emp
     WHERE deptno IN (20, 30)
       AND sal >= 2850
    ;
    ```
    **Aufgabe 2:**
    ```sql
    SELECT ename
         , job
      FROM scott.emp
     WHERE job NOT IN ('CLERK', 'SALESMAN')
    ;
    ```
    **Aufgabe 3:** Bei `SMITH` ist `comm` `NULL` → `NOT (NULL > 0)` = `NOT (UNKNOWN)` = `UNKNOWN`! Nur `TURNER` (`comm = 0`) ergibt `TRUE`.

    **Aufgabe 4:**
    ```sql
    SELECT employee_id
         , last_name
         , salary
      FROM hr.employees
     WHERE department_id IN (50, 80)
       AND salary >= 10000
    ;
    ```
    **Aufgabe 5:**
    ```sql
    SELECT employee_id
         , last_name
         , job_id
      FROM hr.employees
     WHERE commission_pct IS NULL
       AND job_id IN ('IT_PROG', 'SA_REP')
    ;
    ```

---

## Sorting & Row Limiting (`L034`–`L037b`)

### `L034` — Sortieren mit `ORDER BY` (`ASC` / `DESC`)
- **Lernziel**: Du sortierst Ergebnisse nach einer oder mehreren Spalten auf- und absteigend. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L034`](https://chatelao.github.io/sql-schulung/#curriculum/L034) · [SQL Ref: Sorting Query Results](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Sorting-Query-Results.html)
- **Beispiel (Copy-Paste ausführbar — Standard ohne Angabe ist immer `ASC`)**:
  ```sql
  SELECT ename
       , deptno
       , sal
    FROM scott.emp
   ORDER BY deptno ASC
       , sal DESC
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Sortiere `scott.emp` aufsteigend nach `deptno` (`ASC`) und innerhalb der Abteilung absteigend nach `sal` (`DESC`):
  ```sql
  SELECT deptno
       , ename
       , sal
    FROM scott.emp
   ORDER BY deptno XXX
       , sal XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT deptno
         , ename
         , sal
      FROM scott.emp
     ORDER BY deptno ASC
         , sal DESC
    ;
    ```
    `ASC` ist Standard, `DESC` sortiert absteigend (`14 Zeilen`).

### `L035a` — Sortieren nach Column Alias & Spaltenposition
- **Lernziel**: Du nutzt berechnete Column Aliases und numerische Spaltenpositionen in `ORDER BY`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L035`](https://chatelao.github.io/sql-schulung/#curriculum/L035)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , sal * 12 AS annual_sal
    FROM scott.emp
   ORDER BY annual_sal DESC
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Sortiere in `scott.emp` absteigend über den Alias `annual_sal` (ersetze `XXX` durch `annual_sal` oder Position `2`):
  ```sql
  SELECT ename
       , sal * 12 AS annual_sal
    FROM scott.emp
   ORDER BY XXX DESC
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 AS annual_sal
      FROM scott.emp
     ORDER BY annual_sal DESC
    ;
    ```
    `ORDER BY` wird erst *nach* `SELECT` ausgewertet — deshalb kennt es alle Spalten-Aliases! Alternativ geht auch die Positionszahl `ORDER BY 2 DESC`.

### `L035b` — Sortierposition von `NULL` steuern (`NULLS FIRST` / `NULLS LAST`)
- **Lernziel**: Du steuerst mit `NULLS FIRST` und `NULLS LAST`, wo `NULL`-Werte bei der Sortierung erscheinen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L035`](https://chatelao.github.io/sql-schulung/#curriculum/L035)

!!! warning "1Z0-171 Exam Trap"
    Standardmäßig behandelt Oracle `NULL` als den **größten Wert**: Bei `ASC` stehen `NULL`s **zuletzt (`NULLS LAST`)**, bei `DESC` stehen `NULL`s **zuerst (`NULLS FIRST`)**!

- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , comm
    FROM scott.emp
   ORDER BY comm DESC NULLS LAST
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Sortiere nach Provision aufsteigend (`ASC`), aber zeige `NULL`-Werte **zuerst**:
  ```sql
  SELECT ename
       , comm
    FROM scott.emp
   ORDER BY comm ASC XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , comm
      FROM scott.emp
     ORDER BY comm ASC NULLS FIRST
    ;
    ```
    Standard bei `ASC` ist `NULLS LAST`; mit `NULLS FIRST` stehen die 10 `NULL`-Zeilen oben.

### `L036a` — Ergebnisse begrenzen mit `FETCH FIRST ... ROWS ONLY`
- **Lernziel**: Du begrenzt sortierte Ergebnisse auf die ersten *N* Zeilen mit ANSI-Syntax. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L036`](https://chatelao.github.io/sql-schulung/#curriculum/L036)
- **Beispiel (Top 3 Bestverdiener in `SCOTT`: `KING`, `SCOTT`, `FORD`)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY sal DESC
   FETCH FIRST 3 ROWS ONLY
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib die **5** bestbezahlten Mitarbeitenden in `HR.EMPLOYEES` aus:
  ```sql
  SELECT last_name
       , salary
    FROM hr.employees
   ORDER BY salary DESC
   FETCH FIRST XXX ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT last_name
         , salary
      FROM hr.employees
     ORDER BY salary DESC
     FETCH FIRST 5 ROWS ONLY
    ;
    ```
    Immer mit `ORDER BY` kombinieren, damit „die ersten 5“ eindeutig definiert sind!

### `L036b` — Seitenweises Blättern mit `OFFSET ... ROWS`
- **Lernziel**: Du überspringst führende Zeilen per `OFFSET` für Pagination-Abfragen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L036`](https://chatelao.github.io/sql-schulung/#curriculum/L036)
- **Beispiel (Pagination: Top 3 überspringen, nächste 3 holen)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY sal DESC
  OFFSET 3 ROWS
   FETCH NEXT 3 ROWS ONLY
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Überspringe die **3** höchsten Gehälter in `scott.emp` und gib die nächsten **3** (exakt `ONLY`) aus:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY sal DESC
  OFFSET XXX ROWS
   FETCH NEXT XXX ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     ORDER BY sal DESC
    OFFSET 3 ROWS
     FETCH NEXT 3 ROWS ONLY
    ;
    ```
    `OFFSET 3 ROWS` überspringt `KING`, `SCOTT`, `FORD` und liefert `JONES (2975)`, `BLAKE (2850)`, `CLARK (2450)`.

### `L037a` — Gleichstände mitnehmen mit `WITH TIES`
- **Lernziel**: Du unterscheidest exakte Zeilenzahl (`ONLY`) von Gleichstands-Mitnahme (`WITH TIES`). *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L037`](https://chatelao.github.io/sql-schulung/#curriculum/L037)
- **Beispiel (Liefert 3 Zeilen statt 2, weil `SCOTT` und `FORD` beide `3000` verdienen!)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY sal DESC
   FETCH FIRST 2 ROWS WITH TIES
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze das fehlende `ORDER BY`, damit `FETCH FIRST 2 ROWS WITH TIES` ohne Fehler funktioniert (`WITH TIES` erfordert zwingend `ORDER BY`):
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY XXX DESC
   FETCH FIRST 2 ROWS WITH TIES
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     ORDER BY sal DESC
     FETCH FIRST 2 ROWS WITH TIES
    ;
    ```
    Ohne `ORDER BY` wirft `WITH TIES` in Oracle einen Fehler (`ORA-30483` / Syntaxfehler), da Gleichstand nicht definiert ist.

### `L037b` — Prozentuale Begrenzung mit `PERCENT`
- **Lernziel**: Du fragst mit `PERCENT` einen prozentualen Anteil der Ergebnismenge ab. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L037`](https://chatelao.github.io/sql-schulung/#curriculum/L037)
- **Beispiel (Top 25 % der Gehälter in `SCOTT.EMP` = 4 von 14 Zeilen aufgerundet)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   ORDER BY sal DESC
   FETCH FIRST 25 PERCENT ROWS ONLY
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige die Top **10 Prozent** der bestbezahlten Mitarbeitenden in `HR.EMPLOYEES` (erwartet: 11 Zeilen von 107):
  ```sql
  SELECT last_name
       , salary
    FROM hr.employees
   ORDER BY salary DESC
   FETCH FIRST XXX PERCENT ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT last_name
         , salary
      FROM hr.employees
     ORDER BY salary DESC
     FETCH FIRST 10 PERCENT ROWS ONLY
    ;
    ```
    `10 %` von `107` ergibt `10.7` → Oracle rundet auf **11 Zeilen** auf.

---

## SQL\*Plus Substitution Variables (`L038a`–`L040`)

### `L038a` — Einmalige Substitution mit Single Ampersand (`&`)
- **Lernziel**: Du verwendest `&var` für benutzergeführte Eingaben pro Abfrage-Ausführung. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L038`](https://chatelao.github.io/sql-schulung/#curriculum/L038) · [Spool-Transkripte](../cheatsheets/sqlplus-transcripts.md)
- **Beispiel (Copy-Paste ausführbar — fragt bei jeder Ausführung neu nach `dept_num`)**:
  ```sql
  SELECT empno
       , ename
       , sal
    FROM scott.emp
   WHERE deptno = &dept_num
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Frage per `&target_job` dynamisch nach einem Job (z. B. `CLERK`) — vergiss nicht die `'...'` um Zeichenketten-Variablen:
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE job = '&XXX'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , job
         , sal
      FROM scott.emp
     WHERE job = '&target_job'
    ;
    ```
    Da der eingegebene Text ein SQL-Stringliteral ist, muss `'&target_job'` in einfache Anführungszeichen gesetzt werden (oder der Benutzer tippt sie mit ein).

### `L038b` — Session-weite Substitution mit Double Ampersand (`&&`)
- **Lernziel**: Du speicherst Benutzereingaben mit `&&var` für die laufende Session und nutzt sie mehrfach ohne erneute Abfrage. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L038`](https://chatelao.github.io/sql-schulung/#curriculum/L038) · [Spool-Transkripte](../cheatsheets/sqlplus-transcripts.md)
- **Beispiel (Copy-Paste ausführbar — fragt genau einmal nach `col_name`, z. B. `sal`, und nutzt den Wert auch bei `ORDER BY &col_name`)**:
  ```sql
  SELECT empno
       , ename
       , &&col_name
    FROM scott.emp
   ORDER BY &col_name
  ;
  ```
- **Selbstlern-Aufgabe**: Was passiert, wenn du nach dem Beispiel oben direkt ein zweites Statement mit `&col_name` ausführst — und wann fragt SQL\*Plus / SQLcl wieder neu?

??? success "Musterlösung & Erklärung"
    Beim zweiten `SELECT` mit `&col_name` wird **ohne** erneute Rückfrage derselbe Wert verwendet, weil `&&col_name` die Variable dauerhaft in der Session definiert hat. Erst nach `UNDEFINE col_name` fragt der Client erneut.

### `L039a` — Variablen explizit setzen mit `DEFINE`
- **Lernziel**: Du legst Substitution-Variablen per `DEFINE` fest, ohne auf interaktive Prompts zu warten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L039`](https://chatelao.github.io/sql-schulung/#curriculum/L039)
- **Beispiel Schritt 1 (`DEFINE` — Client-Befehl in SQL\*Plus / SQLcl / Simulator)**:
  ```sql
  DEFINE target_dept = 20
  ```
- **Beispiel Schritt 2 (`SELECT` mit gesetzter Variable)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE deptno = &target_dept
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze eine Variable `v_job` auf `'CLERK'`:
  ```sql
  DEFINE v_job = 'XXX'
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    DEFINE v_job = 'CLERK'
    ```
    Danach kannst du `SELECT ename FROM scott.emp WHERE job = '&v_job';` ohne Eingabeaufforderung ausführen.

### `L039b` — Variablen löschen mit `UNDEFINE`
- **Lernziel**: Du entfernst definierte Session-Variablen wieder sauber mit `UNDEFINE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L039`](https://chatelao.github.io/sql-schulung/#curriculum/L039)
- **Beispiel (Copy-Paste in SQL\*Plus / SQLcl / Simulator)**:
  ```sql
  UNDEFINE target_dept
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Lösche die zuvor angelegte Variable `v_job` aus der Session:
  ```sql
  UNDEFINE XXX
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    UNDEFINE v_job
    ```
    Nach `UNDEFINE v_job` fragt die nächste Query mit `&v_job` wieder nach einem neuen Wert.

### `L039c` — `old:`/`new:`-Ausgabe steuern mit `SET VERIFY ON/OFF`
- **Lernziel**: Du schaltest die Substitutions-Protokollzeilen (`old:`/`new:`) gezielt ein oder aus. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L039`](https://chatelao.github.io/sql-schulung/#curriculum/L039)
- **Beispiel (Kontrolle einschalten — Client-Befehl in SQL\*Plus / SQLcl / Simulator)**:
  ```sql
  SET VERIFY ON
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Schalte die `old:`/`new:`-Ausgabe für saubere Berichte im Spool aus:
  ```sql
  SET VERIFY XXX
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SET VERIFY OFF
    ```
    `SET VERIFY OFF` unterdrückt die `old:`/`new:`-Meldungen im Spool.

### `L040` — Variante A CLI-Lab vs. Variante B Simulator
- **Lernziel**: Du trainierst Substitution Variables praktisch in deiner gewählten Umgebung. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L040`](https://chatelao.github.io/sql-schulung/#curriculum/L040) · [SQL\*Plus Simulator öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/sqlplus)
- **Selbstlern-Aufgabe**: Teste im **[SQL\*Plus Simulator](https://chatelao.github.io/sql-schulung/#labs/sqlplus)** (Variante B) bzw. in `sqlcl`/`sqlplus` (Variante A) nacheinander `&&dno`, ein zweites `SELECT` mit `&dno` und anschließendes `UNDEFINE dno`, und vergleiche die Ausgabe mit den [Spool-Transkripten](../cheatsheets/sqlplus-transcripts.md).

??? success "Musterlösung & Erklärung"
    Beim zweiten `SELECT` mit `&dno` wird ohne erneute Eingabe der gespeicherte Wert verwendet; erst nach `UNDEFINE dno` fragt SQL\*Plus erneut.

---

## Checkpoint #1 (`L041`–`L042`)

### `L041` — Identical Checkpoint #1 (Assessment)
- **Lernziel**: Du misst deinen objektiven Fortschritt nach Phase 1 & 2. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L041`](https://chatelao.github.io/sql-schulung/#curriculum/L041) · [Checkpoint `CP-1` starten ↗](https://chatelao.github.io/sql-schulung/#checkpoints/CP-1)
- **Erwartetes Niveau**: **30–40 %** gesamt (Domains 1 & 2 sollten deutlich gestiegen sein).
- **Selbstlern-Aufgabe:** Starte [CP-1 im Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-1) und absolviere alle 22 Fragen + Part B + Part C.

??? success "Musterlösung & Erklärung"
    Ziel nach Phase 2: **30–40 %** Gesamtscore, mit deutlichem Anstieg in Domains 1 & 2 gegenüber `CP-0`.

### `L042` — Fortschrittsvergleich & Reflexion (`CP-1` vs. `CP-0`)
- **Lernziel**: Du erkennst Blind Spots und setzt dein Lernziel für Phase 3 (25 % Exam-Gewicht!). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L042`](https://chatelao.github.io/sql-schulung/#curriculum/L042) · [`CP-1` Reflexion](https://chatelao.github.io/sql-schulung/#checkpoints/CP-1)
- **Pflicht-Check**: Exportiere nach `CP-1` dein wöchentliches Lernstand-Backup (`.json`).
- **Selbstlern-Aufgabe:** Vergleiche deinen `CP-1`-Score mit `CP-0` und notiere mindestens 1 Domain, in der deine Confidence zu hoch war (Blind Spot).

??? success "Musterlösung & Erklärung"
    Typisch nach Phase 2: `NULLS FIRST/LAST` oder `FETCH ... WITH TIES` werden oft überschätzt, wenn man sie selten tippt.

---

### Visuelle Orientierung: 3-wertige Logik, Präzedenz & Top-N

```mermaid
flowchart TD
    Q["WHERE Bedingung"] --> T["TRUE -> Zeile im Ergebnis"]
    Q --> F["FALSE -> Zeile verworfen"]
    Q --> U["UNKNOWN (durch NULL) -> Zeile verworfen!"]
```
*Alt-Text: Entscheidungsbaum der 3-wertigen Logik in Oracle SQL: Nur TRUE gelangt ins Ergebnis, FALSE und UNKNOWN werden verworfen.*

```mermaid
flowchart LR
    P1["1. Klammern ( )"] --> P2["2. Vergleichsoperatoren (=, >, IN, LIKE, IS NULL)"]
    P2 --> P3["3. NOT"]
    P3 --> P4["4. AND"]
    P4 --> P5["5. OR"]
```
*Alt-Text: Operator-Präzedenz von Klammern über Vergleiche, NOT und AND bis OR.*

```mermaid
flowchart LR
    S["Sortierte Zeilen (ORDER BY sal DESC)"] --> O["FETCH FIRST 3 ROWS ONLY -> exakt 3 Zeilen"]
    S --> W["FETCH FIRST 3 ROWS WITH TIES -> alle Gleichstände auf Platz 3 inklusive"]
```
*Alt-Text: Vergleich zwischen FETCH FIRST ... ONLY und WITH TIES bei Gleichständen auf dem letzten Rang.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Bewerten):** Finde den Denkfehler in `SELECT ename FROM scott.emp WHERE deptno = 10 OR deptno = 20 AND sal > 2000;`. *(Lösung: `AND` bindet stärker als `OR`; es fehlen Klammern um `deptno = 10 OR deptno = 20`.)*
- **Basis:** Alle `CLERK`s in `scott.emp` sortiert nach `sal DESC`.
- **Plus:** Top-3-Verdiener in `hr.employees` mit `FETCH FIRST 3 ROWS WITH TIES` + `NVL(commission_pct, 0)`.
- **Challenge:** Kombiniere `LIKE '_A%'`, `BETWEEN` auf `hiredate` (`DATE '1981-01-01'`) und `NULLS LAST`.

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (Klammer-Falle):** Vergleicht `WHERE deptno = 10 OR deptno = 20 AND sal > 2000` mit geklammerter Variante `WHERE (deptno = 10 OR deptno = 20) AND sal > 2000` auf `scott.emp`. Dokumentiert vor dem Ausführen im Teams-Chat, welche Zeilen sich unterscheiden.
2. **Paaraufgabe B (Top-N-Ranking):** Erstellt in `hr.employees` eine Top-5-Gehaltsliste einmal mit `FETCH FIRST 5 ROWS ONLY` und einmal mit `WITH TIES` — erklärt im Plenum (Remote first), warum sich die Zeilenzahl unterscheidet.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Übersetze einen typischen Filter aus deinem Berichtswesen (z. B. *„Alle offenen Vorgänge der letzten 30 Tage aus Abteilung A oder B über 1.000 CHF“*) in ein `WHERE`-Statement mit expliziter Klammerung und `ORDER BY ... NULLS LAST`.
