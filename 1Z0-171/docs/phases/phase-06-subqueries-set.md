# Phase 6: Subqueries & Compound Queries (`L103`–`L122`)

**Exam Domains**: Domain 5 (*Using Subqueries*, 5 %) + Domain 6 (*Using SET Operators*, 5 %)  
**Verwendete Schemas**: `SCOTT.EMP`, `SCOTT.DEPT`, `HR.EMPLOYEES`, `HR.JOB_HISTORY`  
**Interactive Studio**: [Phase 6 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-6) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-6) · [Join & SET Visualizer](https://chatelao.github.io/sql-schulung/#labs/joins/MINUS) · [Flashcards D5](https://chatelao.github.io/sql-schulung/#flashcards/D5) · [Flashcards D6](https://chatelao.github.io/sql-schulung/#flashcards/D6)

---

## Single-Row Subqueries (`L103`–`L107`)

### `L103` — Was ist eine Subquery? („Wer verdient mehr als `JONES`?“)
- **Lernziel**: Du verwendest verschachtelte `SELECT`-Abfragen in `WHERE`, wenn ein Vergleichswert zuerst aus der Datenbank ermittelt werden muss. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L103`](https://chatelao.github.io/sql-schulung/#curriculum/L103) · [SQL Ref: Using Subqueries](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Using-Subqueries.html)
- **Beispiel (Copy-Paste ausführbar — 3 Zeilen: `SCOTT 3000`, `KING 5000`, `FORD 3000`)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal > (SELECT sal FROM scott.emp WHERE ename = 'JONES')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeitenden in `scott.emp`, die mehr verdienen als `JONES`:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal > (SELECT XXX FROM scott.emp WHERE ename = 'JONES')
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     WHERE sal > (SELECT sal FROM scott.emp WHERE ename = 'JONES')
    ;
    ```
    `JONES` verdient `2975`; die äußere Query liefert `KING`, `FORD`, `SCOTT` (`3 Zeilen`).

### `L104` — Subqueries in `HAVING` und Scalar Subqueries in `SELECT`
- **Lernziel**: Du vergleichst Gruppenaggregate gegen einen Subquery-Wert (`HAVING`) und bettest skalare Subqueries in `SELECT`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L104`](https://chatelao.github.io/sql-schulung/#curriculum/L104)
- **Beispiel (Abteilungen, deren Mindestgehalt über dem von Dept 30 = `950` liegt → `Dept 10` mit `1300`)**:
  ```sql
  SELECT deptno
       , MIN(sal) AS min_sal
    FROM scott.emp
   GROUP BY deptno
  HAVING MIN(sal) > (SELECT MIN(sal) FROM scott.emp WHERE deptno = 30)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige nur Abteilungen in `scott.emp`, deren Durchschnittsgehalt über dem Gesamtdurchschnitt liegt:
  ```sql
  SELECT deptno
       , ROUND(AVG(sal), 2) AS avg_sal
    FROM scott.emp
   GROUP BY deptno
     XXX AVG(sal) > (SELECT AVG(sal) FROM scott.emp)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT deptno
         , ROUND(AVG(sal), 2) AS avg_sal
      FROM scott.emp
     GROUP BY deptno
    HAVING AVG(sal) > (SELECT AVG(sal) FROM scott.emp)
    ;
    ```
    Nur `DEPT 10` (`2916.67 > 2073.21`) bleibt übrig.

### `L105` — Der `ORA-01427`-Fehler (Single-Row Operator, Multi-Row Result)
- **Lernziel**: Du erkennst und behebst `ORA-01427: single-row subquery returns more than one row`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L105`](https://chatelao.github.io/sql-schulung/#curriculum/L105)
- **Beispiel (`ORA-01427` provozieren — `=` erwartet max. 1 Zeile, die Subquery liefert aber 2!)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE deptno = (SELECT deptno FROM scott.dept WHERE loc IN ('DALLAS', 'CHICAGO'))
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Korrigiere den `ORA-01427`-Fehler, indem du den Single-Row-Operator `=` durch einen Multi-Row-Operator (`IN`) ersetzt:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE sal XXX (SELECT MIN(sal) FROM scott.emp GROUP BY deptno)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
      FROM scott.emp
     WHERE sal IN (SELECT MIN(sal) FROM scott.emp GROUP BY deptno)
    ;
    ```
    Die Subquery liefert **3 Zeilen** (je ein Minimum pro `deptno`), weshalb `=` mit `ORA-01427` abbricht und `IN` benötigt wird.

### `L106` — Verhalten leerer Subqueries (liefert `NULL`)
- **Lernziel**: Du sagst das Verhalten einer Subquery mit 0 Ergebniszeilen korrekt voraus. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L106`](https://chatelao.github.io/sql-schulung/#curriculum/L106)
- **Beispiel (Copy-Paste ausführbar — innere Query liefert 0 Zeilen → `NULL`, äußere Query liefert **0 Zeilen, keinen Fehler!**)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE sal > (SELECT sal FROM scott.emp WHERE ename = 'NOBODY')
  ;
  ```
- **Selbstlern-Aufgabe**: Was passiert, wenn du bei einem `SELECT` eine Scalar Subquery in der `SELECT`-Liste verwendest, die 0 Zeilen zurückgibt (`SELECT ename, (SELECT dname FROM scott.dept WHERE deptno = 99) AS abt FROM scott.emp;`)?

??? success "Musterlösung & Erklärung"
    **Kein Fehler!** Die leere Scalar Subquery gibt für jede Zeile einfach `NULL` zurück (`14 Zeilen` mit `abt = NULL`).

### `L107` — Single-Row Subquery Practice Lab
- **Lernziel**: Du kombinierst mehrere Single-Row Subqueries in einer Abfrage. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L107`](https://chatelao.github.io/sql-schulung/#curriculum/L107)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE job = (SELECT job FROM scott.emp WHERE ename = 'SCOTT')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `SCOTT.EMP`, die denselben `job` wie `SCOTT` haben, aber weniger verdienen als `KING` (erwartet: 2 Zeilen — `SCOTT` und `FORD`):
  ```sql
  SELECT ename
       , job
       , sal
    FROM scott.emp
   WHERE job = (SELECT job FROM scott.emp WHERE ename = 'XXX')
     AND sal < (SELECT sal FROM scott.emp WHERE ename = 'XXX')
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , job
         , sal
      FROM scott.emp
     WHERE job = (SELECT job FROM scott.emp WHERE ename = 'SCOTT')
       AND sal < (SELECT sal FROM scott.emp WHERE ename = 'KING')
    ;
    ```

---

## Multi-Row Subqueries & die `NOT IN` + `NULL`-Falle (`L108a`–`L112`)

### `L108a` — Mengenzugehörigkeit mit Subquery (`IN`)
- **Lernziel**: Du vergleichst Werte gegen eine mehrzeilige Subquery-Menge mit `IN`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L108`](https://chatelao.github.io/sql-schulung/#curriculum/L108) · [SQL Ref: IN Condition](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/IN-Condition.html)
- **Beispiel (Copy-Paste ausführbar — alle Mitarbeiter an den Standorten `NEW YORK` oder `DALLAS`)**:
  ```sql
  SELECT ename
       , deptno
    FROM scott.emp
   WHERE deptno IN (SELECT deptno FROM scott.dept WHERE loc IN ('NEW YORK', 'DALLAS'))
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `HR.EMPLOYEES`, die in einer Abteilung arbeiten, deren `location_id = 1700` ist:
  ```sql
  SELECT last_name
       , department_id
    FROM hr.employees
   WHERE department_id XXX (SELECT department_id FROM hr.departments WHERE location_id = 1700)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT last_name
         , department_id
      FROM hr.employees
     WHERE department_id IN (SELECT department_id FROM hr.departments WHERE location_id = 1700)
    ;
    ```
    Liefert `18` Zeilen.

### `L108b` — Vergleich gegen mindestens einen Wert (`ANY`)
- **Lernziel**: Du wendest `ANY` (`> ANY` = größer als das Minimum, `< ANY` = kleiner als das Maximum) sicher an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L108`](https://chatelao.github.io/sql-schulung/#curriculum/L108) · [SQL Ref: Comparison Conditions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Comparison-Conditions.html)
- **Merksatz**: `> ANY` = größer als das **Minimum**; `< ANY` = kleiner als das **Maximum**.
- **Beispiel (Copy-Paste ausführbar — verdient mehr als *mindestens ein* Salesman, also `> 1250` → 10 Zeilen)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal > ANY (SELECT sal FROM scott.emp WHERE job = 'SALESMAN')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `scott.emp`, die *weniger* verdienen als irgendein `ANALYST` (`< 3000`):
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal < XXX (SELECT sal FROM scott.emp WHERE job = 'ANALYST')
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     WHERE sal < ANY (SELECT sal FROM scott.emp WHERE job = 'ANALYST')
    ;
    ```
    `< ANY` bedeutet kleiner als das Maximum (`< 3000`) und liefert `11` Zeilen.

### `L108c` — Vergleich gegen alle Werte (`ALL`)
- **Lernziel**: Du wendest `ALL` (`> ALL` = größer als das Maximum, `< ALL` = kleiner als das Minimum) sicher an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L108`](https://chatelao.github.io/sql-schulung/#curriculum/L108) · [SQL Ref: Comparison Conditions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Comparison-Conditions.html)
- **Merksatz**: `> ALL` = größer als das **Maximum**; `< ALL` = kleiner als das **Minimum**.
- **Beispiel (Copy-Paste ausführbar — verdient mehr als *alle* Salesmen, also `> 1600` → 5 Zeilen)**:
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal > ALL (SELECT sal FROM scott.emp WHERE job = 'SALESMAN')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle Mitarbeiter in `scott.emp`, die weniger verdienen als *jeder* Salesman (`< 1250` → `SMITH`, `ADAMS`, `JAMES`):
  ```sql
  SELECT ename
       , sal
    FROM scott.emp
   WHERE sal < XXX (SELECT sal FROM scott.emp WHERE job = 'SALESMAN')
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
      FROM scott.emp
     WHERE sal < ALL (SELECT sal FROM scott.emp WHERE job = 'SALESMAN')
    ;
    ```
    `< ALL` bedeutet kleiner als das Minimum (`< 1250`) und liefert `3` Zeilen.

### `L109` — Die `NOT IN` + `NULL`-Falle auf `SCOTT.EMP` beweisen
- **Lernziel**: Du beweist und löst eine der berühmtesten `1Z0-171`-Prüfungsfallen. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L109`](https://chatelao.github.io/sql-schulung/#curriculum/L109)
- **Beispiel 1 (Falle — liefert **0 Zeilen**, weil `KING` `mgr = NULL` hat!)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE empno NOT IN (SELECT mgr FROM scott.emp)
  ;
  ```
- **Beispiel 2 (Fix — `NULL`s in der Subquery ausschließen → liefert 8 Nicht-Manager!)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE empno NOT IN (SELECT mgr FROM scott.emp WHERE mgr IS NOT NULL)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze den `NULL`-Schutz in der Subquery, um alle 8 Nicht-Manager in `scott.emp` zu erhalten:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE empno NOT IN (SELECT mgr FROM scott.emp WHERE mgr XXX)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
      FROM scott.emp
     WHERE empno NOT IN (SELECT mgr FROM scott.emp WHERE mgr IS NOT NULL)
    ;
    ```
    Ohne `WHERE mgr IS NOT NULL` liefert `NOT IN` **0 Zeilen**, weil `KING` `mgr IS NULL` hat!

### `L110` — Warum `IN` mit `NULL` funktioniert, `NOT IN` aber scheitert
- **Lernziel**: Du leitest die 3-wertige Logik hinter `IN` vs. `NOT IN` exakt her. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L110`](https://chatelao.github.io/sql-schulung/#curriculum/L110)
- **Herleitung**:
  - `x IN (7839, NULL)` ≡ `(x = 7839) OR (x = NULL)` → `TRUE OR UNKNOWN` = **`TRUE`** (für Treffer).
  - `x NOT IN (7839, NULL)` ≡ `(x <> 7839) AND (x <> NULL)` → `TRUE AND UNKNOWN` = **`UNKNOWN`** (für *alle* Zeilen → 0 Treffer!).
- **Beispiel (Copy-Paste ausführbar — liefert `KING`, obwohl `NULL` in der Liste steht!)**:
  ```sql
  SELECT ename
    FROM scott.emp
   WHERE empno IN (7839, NULL)
  ;
  ```
- **Selbstlern-Aufgabe**: Erkläre kurz: Warum funktioniert `WHERE empno IN (7839, NULL)`, während `NOT IN (7839, NULL)` scheitert?

??? success "Musterlösung & Erklärung"
    `IN` nutzt `OR` (`= 7839 OR = NULL` → `TRUE OR UNKNOWN` = `TRUE`). `NOT IN` nutzt `AND` (`!= 7839 AND != NULL` → `TRUE AND UNKNOWN` = `UNKNOWN`).

### `L111`–`L112` — Multi-Row Subquery Drills (`HR.EMPLOYEES`)
- **Lernziel**: Du wendest `< ANY`, `> ALL` und Null-sicheres `NOT IN` sicher auf `HR.EMPLOYEES` an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L111`](https://chatelao.github.io/sql-schulung/#curriculum/L111) · [Tracker `L112`](https://chatelao.github.io/sql-schulung/#curriculum/L112)
- **Selbstlern-Aufgaben (Ersetze `XXX`)**:
  1. (`L111`) Finde alle `HR.EMPLOYEES`, die weniger verdienen als *irgendein* `IT_PROG` (`< ANY`, erwartet: 47 Zeilen):
     ```sql
     SELECT employee_id
          , last_name
          , salary
       FROM hr.employees
      WHERE salary < XXX (SELECT salary FROM hr.employees WHERE job_id = 'IT_PROG')
     ;
     ```
  2. (`L112`) Finde alle `HR.EMPLOYEES`, die keine Manager sind (`NOT IN` + `IS NOT NULL`, erwartet: 89 Zeilen).

??? success "Musterlösungen zu L111–L112"
    **L111:**
    ```sql
    SELECT employee_id
         , last_name
         , salary
      FROM hr.employees
     WHERE salary < ANY (SELECT salary FROM hr.employees WHERE job_id = 'IT_PROG')
    ;
    ```
    **L112:**
    ```sql
    SELECT employee_id
         , last_name
      FROM hr.employees
     WHERE employee_id NOT IN (SELECT manager_id FROM hr.employees WHERE manager_id IS NOT NULL)
    ;
    ```

---

## Inline Views, Multi-Column & Correlated Subqueries (`L113a`–`L116b`)

### `L113a` — Inline Views (Subqueries in `FROM`)
- **Lernziel**: Du berechnest Vor-Aggregationen in einer Inline View in der `FROM`-Klausel und joinst sie in der Hauptabfrage. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L113`](https://chatelao.github.io/sql-schulung/#curriculum/L113)
- **Beispiel (Copy-Paste ausführbar — 6 Zeilen)**:
  ```sql
  SELECT e.ename
       , e.sal
       , d.avg_sal
    FROM scott.emp e
    JOIN (SELECT deptno, ROUND(AVG(sal), 2) AS avg_sal FROM scott.emp GROUP BY deptno) d ON e.deptno = d.deptno
   WHERE e.sal > d.avg_sal
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige über eine Inline View jede Abteilung mit der Anzahl Mitarbeitender und dem Namen der Abteilung aus `scott.dept`:
  ```sql
  SELECT d.dname
       , agg.cnt
    FROM scott.dept d
    JOIN (SELECT deptno, COUNT(*) AS cnt FROM scott.emp GROUP BY XXX) agg ON d.deptno = agg.deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT d.dname
         , agg.cnt
      FROM scott.dept d
      JOIN (SELECT deptno, COUNT(*) AS cnt FROM scott.emp GROUP BY deptno) agg ON d.deptno = agg.deptno
    ;
    ```
    Liefert 3 Zeilen (`ACCOUNTING 3`, `RESEARCH 5`, `SALES 6`).

### `L113b` — Subquery Factoring mit `WITH` (CTE)
- **Lernziel**: Du strukturierst komplexe Vor-Abfragen lesbar als Common Table Expression mit `WITH`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L113`](https://chatelao.github.io/sql-schulung/#curriculum/L113) · [SQL Ref: SELECT (WITH Clause)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  WITH dept_totals AS (
      SELECT deptno
           , SUM(sal) AS total_sal
        FROM scott.emp
       GROUP BY deptno
  )
  SELECT *
    FROM dept_totals
   WHERE total_sal > 9000
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne mit einer `WITH`-CTE das Durchschnittsgehalt je Abteilung und filtere in der Hauptabfrage auf `avg_sal > 2000`:
  ```sql
  XXX dept_avg AS (
      SELECT deptno
           , AVG(sal) AS avg_sal
        FROM scott.emp
       GROUP BY deptno
  )
  SELECT *
    FROM dept_avg
   WHERE avg_sal > 2000
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    WITH dept_avg AS (
        SELECT deptno
             , AVG(sal) AS avg_sal
          FROM scott.emp
         GROUP BY deptno
    )
    SELECT *
      FROM dept_avg
     WHERE avg_sal > 2000
    ;
    ```
    Liefert `DEPT 10` und `DEPT 20`.

### `L114` — Pairwise vs. Non-Pairwise Multi-Column Subqueries
- **Lernziel**: Du unterscheidest tupelweisen Vergleich `(a, b) IN (...)` von unabhängigen Einzelvergleichen. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L114`](https://chatelao.github.io/sql-schulung/#curriculum/L114)
- **Beispiel (Pairwise: exaktes Paar `(job, deptno)` aus der inneren Query)**:
  ```sql
  SELECT ename
       , job
       , deptno
    FROM scott.emp
   WHERE (job, deptno) IN (SELECT job, deptno FROM scott.emp WHERE sal > 2900)
  ;
  ```
- **Selbstlern-Aufgabe**: Worin unterscheidet sich `WHERE (mgr, deptno) IN (SELECT mgr, deptno FROM ...)` (Pairwise) von zwei getrennten `IN`-Prädikaten (Non-Pairwise)?

??? success "Musterlösung & Erklärung"
    **Pairwise** verlangt, dass `mgr` und `deptno` aus **derselben** Subquery-Zeile stammen. **Non-Pairwise** kombiniert alle `mgr`-Werte unabhängig mit allen `deptno`-Werten (Kreuzkombinationen möglich).

### `L115` — Correlated Subqueries
- **Lernziel**: Du schreibst korrelierte Subqueries, die auf Spalten der äußeren Query verweisen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L115`](https://chatelao.github.io/sql-schulung/#curriculum/L115)
- **Beispiel (Copy-Paste ausführbar — 6 Zeilen: `ALLEN`, `JONES`, `BLAKE`, `SCOTT`, `KING`, `FORD`)**:
  ```sql
  SELECT e.ename
       , e.sal
       , e.deptno
    FROM scott.emp e
   WHERE e.sal > (SELECT AVG(sal) FROM scott.emp i WHERE i.deptno = e.deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Verbinde die innere Subquery mit der äußeren Zeile (`e.deptno`), um alle Mitarbeitenden über dem Durchschnitt ihrer eigenen Abteilung zu finden:
  ```sql
  SELECT e.ename
       , e.deptno
       , e.sal
    FROM scott.emp e
   WHERE e.sal > (SELECT AVG(i.sal) FROM scott.emp i WHERE i.deptno = XXX)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , e.deptno
         , e.sal
      FROM scott.emp e
     WHERE e.sal > (SELECT AVG(i.sal) FROM scott.emp i WHERE i.deptno = e.deptno)
    ;
    ```
    Die innere Query referenziert `e.deptno` aus der äußeren Query (`6 Zeilen`).

### `L116a` — Existenz prüfen mit `EXISTS`
- **Lernziel**: Du prüfst mit `EXISTS (SELECT 1 FROM ...)` effizient und `NULL`-sicher, ob mindestens ein passender Datensatz existiert. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L116`](https://chatelao.github.io/sql-schulung/#curriculum/L116) · [SQL Ref: EXISTS](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/EXISTS-Condition.html)
- **Beispiel (Copy-Paste ausführbar — alle 3 Abteilungen mit mindestens 1 Mitarbeiter: `10`, `20`, `30`)**:
  ```sql
  SELECT d.deptno
       , d.dname
    FROM scott.dept d
   WHERE EXISTS (SELECT 1 FROM scott.emp e WHERE e.deptno = d.deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde per `EXISTS` alle `SCOTT.EMP`-Mitarbeitenden, die mindestens einen direkt Unterstellten haben (die 6 Manager):
  ```sql
  SELECT m.empno
       , m.ename
    FROM scott.emp m
   WHERE XXX (SELECT 1 FROM scott.emp e WHERE e.mgr = m.empno)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT m.empno
         , m.ename
      FROM scott.emp m
     WHERE EXISTS (SELECT 1 FROM scott.emp e WHERE e.mgr = m.empno)
    ;
    ```
    Liefert die 6 Manager (`JONES`, `BLAKE`, `CLARK`, `SCOTT`, `KING`, `FORD`) völlig `NULL`-sicher!

### `L116b` — Fehlende Treffer sicher finden mit `NOT EXISTS`
- **Lernziel**: Du ersetzt fehleranfälliges `NOT IN` durch die `NULL`-sichere Prüfung `NOT EXISTS`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L116`](https://chatelao.github.io/sql-schulung/#curriculum/L116) · [SQL Ref: EXISTS](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/EXISTS-Condition.html)
- **Beispiel (Copy-Paste ausführbar — liefert 1 Zeile: `40 OPERATIONS`)**:
  ```sql
  SELECT d.deptno
       , d.dname
    FROM scott.dept d
   WHERE NOT EXISTS (SELECT 1 FROM scott.emp e WHERE e.deptno = d.deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde per `NOT EXISTS` alle 8 Nicht-Manager in `scott.emp` — ohne jede `NULL`-Falle (`KING`s `mgr IS NULL` schadet hier nicht!):
  ```sql
  SELECT m.ename
    FROM scott.emp m
   WHERE XXX (SELECT 1 FROM scott.emp e WHERE e.mgr = m.empno)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT m.ename
      FROM scott.emp m
     WHERE NOT EXISTS (SELECT 1 FROM scott.emp e WHERE e.mgr = m.empno)
    ;
    ```
    Liefert zuverlässig alle **8 Nicht-Manager** (`SMITH`, `ALLEN`, `WARD`, `MARTIN`, `TURNER`, `ADAMS`, `JAMES`, `MILLER`).

---

## `SET` Operators (`L117a`–`L120`)

### `L117a` — Vereinigungsmenge ohne Duplikate (`UNION`)
- **Lernziel**: Du kombinierst Ergebnismengen vertikal mit `UNION` und weißt, dass `UNION` sortiert und Duplikate entfernt. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L117`](https://chatelao.github.io/sql-schulung/#curriculum/L117) · [SET Visualizer: UNION ↗](https://chatelao.github.io/sql-schulung/#labs/joins/UNION)
- **Beispiel (Copy-Paste ausführbar — eindeutige Jobs aus Dept 10 und Dept 30 = 4 Zeilen)**:
  ```sql
  SELECT job
    FROM scott.emp
   WHERE deptno = 10
   UNION
  SELECT job
    FROM scott.emp
   WHERE deptno = 30
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Kombiniere alle eindeutigen `(employee_id, job_id)`-Paare aus `hr.employees` und `hr.job_history` ohne Duplikate:
  ```sql
  SELECT employee_id
       , job_id
    FROM hr.employees
   XXX
  SELECT employee_id
       , job_id
    FROM hr.job_history
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
         , job_id
      FROM hr.employees
     UNION
    SELECT employee_id
         , job_id
      FROM hr.job_history
    ;
    ```
    `UNION` sortiert und dedupliziert auf **115 Zeilen** (`107 + 10 - 2` gemeinsame Paare).

### `L117b` — Schnelle Verkettung inklusive Duplikate (`UNION ALL`)
- **Lernziel**: Du hängst Ergebnismengen mit `UNION ALL` ohne teuren Sortier- und Deduplizier-Schritt direkt aneinander. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L117`](https://chatelao.github.io/sql-schulung/#curriculum/L117) · [SET Visualizer: UNION ALL ↗](https://chatelao.github.io/sql-schulung/#labs/joins/UNION_ALL)
- **Beispiel (Copy-Paste ausführbar — alle 9 Job-Nennungen aus Dept 10 und Dept 30 inklusive Doppelter)**:
  ```sql
  SELECT job
    FROM scott.emp
   WHERE deptno = 10
   UNION ALL
  SELECT job
    FROM scott.emp
   WHERE deptno = 30
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Hänge alle 107 Zeilen aus `hr.employees` und alle 10 Zeilen aus `hr.job_history` verlustfrei aneinander (`117 Zeilen`):
  ```sql
  SELECT employee_id
       , job_id
    FROM hr.employees
   XXX
  SELECT employee_id
       , job_id
    FROM hr.job_history
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
         , job_id
      FROM hr.employees
     UNION ALL
    SELECT employee_id
         , job_id
      FROM hr.job_history
    ;
    ```
    `UNION ALL` vermeidet jede Sortierung, behält alle Duplikate (`117 Zeilen`) und ist damit deutlich schneller als `UNION`.

### `L118a` — Schnittmengen bilden mit `INTERSECT`
- **Lernziel**: Du ermittelst Zeilen, die in beiden Teilabfragen identisch vorkommen, mit `INTERSECT`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L118`](https://chatelao.github.io/sql-schulung/#curriculum/L118) · [SET Visualizer: INTERSECT ↗](https://chatelao.github.io/sql-schulung/#labs/joins/INTERSECT)
- **Beispiel (Aktuelle Jobs in `HR`, die genau so auch in `JOB_HISTORY` stehen — 2 Zeilen)**:
  ```sql
  SELECT employee_id
       , job_id
    FROM hr.employees
  INTERSECT
  SELECT employee_id
       , job_id
    FROM hr.job_history
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle `job`-Bezeichnungen, die sowohl in `DEPT 10` **als auch** in `DEPT 30` vorkommen (`CLERK`, `MANAGER`):
  ```sql
  SELECT job
    FROM scott.emp
   WHERE deptno = 10
     XXX
  SELECT job
    FROM scott.emp
   WHERE deptno = 30
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job
      FROM scott.emp
     WHERE deptno = 10
    INTERSECT
    SELECT job
      FROM scott.emp
     WHERE deptno = 30
    ;
    ```
    Ergebnis: `CLERK` und `MANAGER`.

### `L118b` — Differenzmengen bilden mit `MINUS` (`EXCEPT` in 26ai/23ai)
- **Lernziel**: Du ermittelst mit `MINUS` (bzw. ANSI `EXCEPT`) alle Zeilen der ersten Abfrage, die in der zweiten fehlen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L118`](https://chatelao.github.io/sql-schulung/#curriculum/L118) · [SET Visualizer: MINUS ↗](https://chatelao.github.io/sql-schulung/#labs/joins/MINUS)
- **Beispiel (Copy-Paste ausführbar — Abteilungsnummern in `SCOTT.DEPT`, die in `SCOTT.EMP` fehlen → `40`)**:
  ```sql
  SELECT deptno
    FROM scott.dept
   MINUS
  SELECT deptno
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde alle `job`-Bezeichnungen, die in `DEPT 10` vorkommen, aber **nicht** in `DEPT 30` (`PRESIDENT`):
  ```sql
  SELECT job
    FROM scott.emp
   WHERE deptno = 10
     XXX
  SELECT job
    FROM scott.emp
   WHERE deptno = 30
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job
      FROM scott.emp
     WHERE deptno = 10
     MINUS
    SELECT job
      FROM scott.emp
     WHERE deptno = 30
    ;
    ```
    Liefert `PRESIDENT` (`CLERK` und `MANAGER` kommen auch in Dept `30` vor und werden abgezogen).

### `L119` — Spaltenabgleich, Dummy Columns & `ORDER BY`-Platzierung
- **Lernziel**: Du hältst alle 3 Syntax-Regeln für Compound Queries fehlerfrei ein. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L119`](https://chatelao.github.io/sql-schulung/#curriculum/L119)
- **Die 3 Regeln**:
  1. Gleiche **Spaltenanzahl** in jedem `SELECT` (fehlende Spalten über `TO_CHAR(NULL)`, `TO_NUMBER(NULL)` ergänzen).
  2. Kompatible **Datentyp-Gruppen** je Spaltenposition.
  3. Spaltenüberschriften stammen vom **1. `SELECT`**; `ORDER BY` darf **nur einmal ganz am Ende** stehen (`ORA-00933` sonst).
- **Beispiel (Dummy Column `TO_CHAR(NULL)` + abschließendes `ORDER BY` — Copy-Paste ausführbar)**:
  ```sql
  SELECT ename AS name_or_dept
       , job AS role_info
    FROM scott.emp
   WHERE deptno = 10
   UNION ALL
  SELECT dname
       , TO_CHAR(NULL)
    FROM scott.dept
   WHERE deptno = 40
   ORDER BY name_or_dept
  ;
  ```
- **Selbstlern-Aufgabe**: Wo darf `ORDER BY` bei einer Compound Query stehen und welche Spaltennamen gelten?

??? success "Musterlösung & Erklärung"
    `ORDER BY` darf **nur ganz am Ende** nach der letzten Query stehen; es gelten ausschließlich die Spaltennamen/Aliase der **ersten** `SELECT`-Liste.

### `L120` — Compound Query Lab (`HR.EMPLOYEES` + `HR.JOB_HISTORY`)
- **Lernziel**: Du kombinierst reale Historien- und Stammdaten mit `UNION ALL` und `MINUS`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L120`](https://chatelao.github.io/sql-schulung/#curriculum/L120)
- **Beispiel (Copy-Paste ausführbar — zeigt `employee_id` mit Job-Historie)**:
  ```sql
  SELECT employee_id
    FROM hr.job_history
   ORDER BY employee_id
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Liste alle `employee_id` aus `HR.EMPLOYEES` auf, die **keinen** Eintrag in `HR.JOB_HISTORY` haben (`MINUS`, erwartet: 100 Zeilen), sortiert nach `employee_id`:
  ```sql
  SELECT employee_id
    FROM hr.employees
     XXX
  SELECT employee_id
    FROM hr.job_history
   ORDER BY employee_id
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
      FROM hr.employees
     MINUS
    SELECT employee_id
      FROM hr.job_history
     ORDER BY employee_id
    ;
    ```

---

## Checkpoint #3 (`L121`–`L122`)

### `L121` — Identical Checkpoint #3 (Assessment)
- **Lernziel**: Du erreichst erstmals die Bestehensgrenze von **65 %**! *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L121`](https://chatelao.github.io/sql-schulung/#curriculum/L121) · [Checkpoint `CP-3` starten ↗](https://chatelao.github.io/sql-schulung/#checkpoints/CP-3)
- **Erwartetes Niveau**: **65–72 %** gesamt.
- **Selbstlern-Aufgabe:** Absolviere [CP-3 im Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-3) (22 Fragen + Part B + Part C).

??? success "Musterlösung & Erklärung"
    Meilenstein nach Phase 6: Erstmaliges Überschreiten der **65–72-%**-Prüfungsschwelle.

### `L122` — Fortschrittsvergleich & Reflexion (`CP-3` vs. `CP-0..2`)
- **Lernziel**: Du prüfst deine Wachstumskurve auf GitHub Pages und dokumentierst den Fokus für DML/DDL (Phasen 7–8). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L122`](https://chatelao.github.io/sql-schulung/#curriculum/L122) · [`CP-3` Reflexion](https://chatelao.github.io/sql-schulung/#checkpoints/CP-3)
- **Selbstlern-Aufgabe:** Prüfe nach `CP-3`, ob Joins (`Domain 4`) und Subqueries (`Domain 5`) über 65 % liegen; falls nicht, wiederhole `L096` und `L109`.

??? success "Musterlösung & Erklärung"
    Notiere die 2 wichtigsten Erkenntnisse im Reflexions-Log und exportiere ein Backup (`.json`).

---

### Visuelle Orientierung: Subqueries, NOT IN vs. NOT EXISTS & SET-Operatoren

```mermaid
flowchart TD
    SQ["Subquery-Typen"] --> SR["Single-Row (=, >, <) -> max. 1 Zeile"]
    SQ --> MR["Multi-Row (IN, ANY, ALL) -> 0..N Zeilen"]
    SQ --> CR["Correlated (EXISTS / NOT EXISTS) -> pro äusserer Zeile"]
```
*Alt-Text: Klassifikation von Subqueries in Single-Row, Multi-Row und Correlated Subqueries.*

```mermaid
flowchart LR
    NI["NOT IN (10, 20, NULL)"] --> NRes["Ergebnis: IMMER 0 Zeilen (UNKNOWN)!"]
    NE["NOT EXISTS (SELECT 1 FROM ... WHERE ...)"] --> ERes["NULL-sicher: liefert fehlende Zeilen"]
```
*Alt-Text: Die NOT-IN-NULL-Falle im Vergleich zur NULL-sicheren NOT-EXISTS-Variante.*

```mermaid
flowchart LR
    S["SET-Operatoren (gleiche Spaltenzahl & kompatible Typen)"] --> U["UNION (dedupliziert & sortiert)"]
    S --> UA["UNION ALL (alle Zeilen, schnell)"]
    S --> I["INTERSECT (Schnittmenge)"]
    S --> M["MINUS (A ohne B)"]
```
*Alt-Text: Übersicht der vier SET-Operatoren UNION, UNION ALL, INTERSECT und MINUS.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** Warum liefert `WHERE empno NOT IN (SELECT mgr FROM scott.emp)` 0 Zeilen, obwohl nur 6 Personen Manager sind? *(Lösung: `KING` hat `mgr IS NULL`, und `x != NULL` ergibt `UNKNOWN`.)*
- **Basis:** Single-Row Subquery (`sal > (SELECT AVG(sal) FROM scott.emp)`).
- **Plus:** Correlated Subquery + `NOT EXISTS` für Abteilungen ohne Mitarbeitende.
- **Challenge (Advanced-Ausblick):** Vergleiche `WITH`-CTE mit einer rekursiven CTE ([Modul 1](../advanced/modul-01-hierarchies.md)) oder `ROW_NUMBER()` ([Modul 5](../advanced/modul-05-window-pivoting.md)).

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (`NOT IN` vs. `NOT EXISTS`):** Testet auf `scott.emp`: Warum liefert `WHERE empno NOT IN (SELECT mgr FROM emp)` **0 Zeilen**? Schreibt die sichere `NOT EXISTS`-Alternative.
2. **Paaraufgabe B (`SET`-Abgleich):** Findet mit `MINUS` (und alternativ mit `LEFT JOIN ... IS NULL`) alle `hr.departments`, die aktuell keine Mitarbeitenden haben.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Formuliere eine typische Abweichungs- oder Ausreisser-Analyse aus deinem Job (*„Welche Kunden haben dieses Jahr bestellt, aber nicht letztes Jahr?“* oder *„Welche Positionen liegen über dem Gruppen-Durchschnitt?“*) mit `NOT EXISTS` / `MINUS` oder korrelierter Subquery.
