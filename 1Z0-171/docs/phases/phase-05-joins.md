# Phase 5: Displaying Data from Multiple Tables — Joins (`L083`–`L102`)

**Exam Domain**: Domain 4 (*Displaying Data from Multiple Tables*, 10 %)  
**Verwendete Schemas**: `SCOTT` (`EMP`, `DEPT`, `SALGRADE`), `HR` (`EMPLOYEES`, `DEPARTMENTS`, `LOCATIONS`, `COUNTRIES`)  
**Interactive Studio**: [Phase 5 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-5) · [Join Visualizer](https://chatelao.github.io/sql-schulung/#labs/joins) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-5) · [Flashcards D4](https://chatelao.github.io/sql-schulung/#flashcards/D4)

---

## Join Mental Model & `CROSS JOIN` (`L083`–`L085`)

### `L083` — Warum Joins existieren & Row-Matching-Intuition
- **Lernziel**: Du verstehst visuell, wie jede Zeile der linken Tabelle über einen Schlüsselwert ihre passende(n) Zeile(n) in der rechten Tabelle findet. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L083`](https://chatelao.github.io/sql-schulung/#curriculum/L083) · [Join Visualizer öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/joins/INNER)
- **Beispiel (Copy-Paste ausführbar — Mitarbeitername mit Abteilungsnamen aus `DEPT` kombiniert = 14 Zeilen)**:
  ```sql
  SELECT e.ename
       , e.deptno
       , d.dname
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
- **Selbstlern-Aufgabe:** Wie viele Spalten und wie viele Zeilen entstehen theoretisch, wenn `SCOTT.EMP` (14×8) und `SCOTT.DEPT` (4×3) gejoint werden — einmal ohne Join-Bedingung (`CROSS JOIN`) und einmal über `e.deptno = d.deptno`?

??? success "Musterlösung & Erklärung"
    `8 + 3 = 11` Spalten; ohne Join-Bedingung `14 × 4 = 56` Zeilen (`CROSS JOIN`), mit `e.deptno = d.deptno` genau **14 Zeilen**.

### `L084` — Cartesian Products (`CROSS JOIN`)
- **Lernziel**: Du erkennst, wann ein Kreuzprodukt (`N × M` Zeilen) entsteht und wie du es mit `CROSS JOIN` explizit schreibst. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L084`](https://chatelao.github.io/sql-schulung/#curriculum/L084) · [Join Visualizer: CROSS ↗](https://chatelao.github.io/sql-schulung/#labs/joins/CROSS)
- **Beispiel (Copy-Paste ausführbar — liefert `14 × 4 = 56` Zeilen)**:
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
   CROSS JOIN scott.dept d
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Erzeuge explizit das kartesische Produkt aus `scott.emp` und `scott.salgrade` (`14 × 5 = 70` Zeilen):
  ```sql
  SELECT e.ename
       , s.grade
    FROM scott.emp e
   XXX scott.salgrade s
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , s.grade
      FROM scott.emp e
     CROSS JOIN scott.salgrade s
    ;
    ```
    Ergebnis: `14 × 5 = 70` Zeilen.

### `L085` — Mehrdeutige Spalten auflösen (`ORA-00918`)
- **Lernziel**: Du qualifizierst gleichnamige Spalten konsequent mit Table Aliases. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L085`](https://chatelao.github.io/sql-schulung/#curriculum/L085)
- **Beispiel (`ORA-00918` provozieren — Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , deptno
       , dname
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
  Wirft **`ORA-00918: column ambiguously defined`**, weil `deptno` in beiden Tabellen existiert.
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Löse die Mehrdeutigkeit auf, indem du `deptno` mit dem Tabellen-Alias `e.` qualifizierst:
  ```sql
  SELECT e.ename
       , XXX.deptno
       , d.dname
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , e.deptno
         , d.dname
      FROM scott.emp e
      JOIN scott.dept d ON e.deptno = d.deptno
    ;
    ```
    `deptno` existiert in beiden Tabellen — in der `SELECT`-Liste muss sie qualifiziert werden (`e.deptno` oder `d.deptno`).

---

## `INNER JOIN ... ON`, `NATURAL JOIN` & `USING` (`L086`–`L092`)

### `L086` — Standard `INNER JOIN ... ON`
- **Lernziel**: Du verknüpfst zwei Tabellen über `INNER JOIN ... ON` und weißt, dass ungematchte Zeilen wegfallen. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L086`](https://chatelao.github.io/sql-schulung/#curriculum/L086)
- **Beispiel (Copy-Paste ausführbar — 14 Zeilen, `DEPT 40` fehlt!)**:
  ```sql
  SELECT e.empno
       , e.ename
       , e.deptno
       , d.dname
       , d.loc
    FROM scott.emp e
   INNER JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Verbinde `scott.emp` und `scott.dept` per `INNER JOIN`, inklusive Abteilungsstandort `loc`:
  ```sql
  SELECT e.ename
       , d.dname
       , d.loc
    FROM scott.emp e
   XXX scott.dept d XXX e.deptno = d.deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , d.dname
         , d.loc
      FROM scott.emp e
     INNER JOIN scott.dept d ON e.deptno = d.deptno
    ;
    ```
    Liefert 14 Zeilen (`DEPT 40 OPERATIONS` hat keine Mitarbeitenden und fehlt).

### `L087` — Drei oder mehr Tabellen joinen (`HR`)
- **Lernziel**: Du verkettest 3–4 Tabellen über `JOIN ... ON` entlang des ERD. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L087`](https://chatelao.github.io/sql-schulung/#curriculum/L087)
- **Beispiel (Copy-Paste ausführbar — 106 Zeilen; Kimberely Grant fehlt wegen `department_id IS NULL`)**:
  ```sql
  SELECT e.last_name
       , d.department_name
       , l.city
       , c.country_name
    FROM hr.employees e
    JOIN hr.departments d ON e.department_id = d.department_id
    JOIN hr.locations l ON d.location_id = l.location_id
    JOIN hr.countries c ON l.country_id = c.country_id
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze in derselben Kette den Join auf `hr.regions r`, um zusätzlich den Regionsnamen (`Europe`, `Americas`, ...) anzuzeigen:
  ```sql
  SELECT e.last_name
       , c.country_name
       , r.region_name
    FROM hr.employees e
    JOIN hr.departments d ON e.department_id = d.department_id
    JOIN hr.locations l ON d.location_id = l.location_id
    JOIN hr.countries c ON l.country_id = c.country_id
    JOIN hr.regions r ON c.XXX = r.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.last_name
         , c.country_name
         , r.region_name
      FROM hr.employees e
      JOIN hr.departments d ON e.department_id = d.department_id
      JOIN hr.locations l ON d.location_id = l.location_id
      JOIN hr.countries c ON l.country_id = c.country_id
      JOIN hr.regions r ON c.region_id = r.region_id
    ;
    ```
    `Kimberely Grant` hat `department_id IS NULL` — beim `INNER JOIN` gibt es keinen Match, also bleiben **106 statt 107 Zeilen**.

### `L088` — `WHERE` & `GROUP BY` mit Joins kombinieren
- **Lernziel**: Du filterst und aggregierst über gejointe Tabellen hinweg. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L088`](https://chatelao.github.io/sql-schulung/#curriculum/L088)
- **Beispiel (Copy-Paste ausführbar — Mitarbeiterzahl je `d.dname`)**:
  ```sql
  SELECT d.dname
       , COUNT(*) AS cnt
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
   GROUP BY d.dname
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne je `d.dname` und `d.loc` in `SCOTT` die Mitarbeiteranzahl und Gehaltssumme nur für Mitarbeiter mit `e.sal >= 1000` (erwartet: 3 Zeilen):
  ```sql
  SELECT d.dname
       , d.loc
       , COUNT(*) AS cnt
       , SUM(e.sal) AS total_sal
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
   WHERE e.sal >= XXX
   GROUP BY d.dname
       , XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT d.dname
         , d.loc
         , COUNT(*) AS cnt
         , SUM(e.sal) AS total_sal
      FROM scott.emp e
      JOIN scott.dept d ON e.deptno = d.deptno
     WHERE e.sal >= 1000
     GROUP BY d.dname
         , d.loc
    ;
    ```

### `L089` — `NATURAL JOIN` & seine versteckte Multi-Column-Falle
- **Lernziel**: Du durchschaust die Risiken von `NATURAL JOIN` bei mehreren gleichnamigen Spalten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L089`](https://chatelao.github.io/sql-schulung/#curriculum/L089)
- **Beispiel 1 (In `SCOTT` unauffällig — nur `DEPTNO` stimmt überein → 14 Zeilen)**:
  ```sql
  SELECT empno
       , ename
       , dname
    FROM scott.emp
  NATURAL JOIN scott.dept
  ;
  ```
- **Beispiel 2 (Falle in `HR` — `DEPARTMENT_ID` UND `MANAGER_ID` sind gleichnamig → nur 32 statt 106 Zeilen!)**:
  ```sql
  SELECT employee_id
       , last_name
       , department_name
    FROM hr.employees
  NATURAL JOIN hr.departments
  ;
  ```
- **Selbstlern-Aufgabe:** Welche versteckte Gefahr birgt `SELECT * FROM hr.employees NATURAL JOIN hr.departments;` — und warum verschwinden dort 75 Mitarbeitende?

??? success "Musterlösung & Erklärung"
    `NATURAL JOIN` joint automatisch über **alle** gleichnamigen Spalten — hier sowohl `department_id` als auch `manager_id`! Dadurch werden nur Mitarbeitende gezeigt, deren direkter Vorgesetzter zugleich Leiter der Abteilung ist (**32 statt 106 Zeilen**).

### `L090` — `JOIN ... USING (col)`
- **Lernziel**: Du verknüpfst explizit benannte gleichnamige Spalten mit `USING`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L090`](https://chatelao.github.io/sql-schulung/#curriculum/L090)
- **Beispiel (Copy-Paste ausführbar — 14 Zeilen)**:
  ```sql
  SELECT e.ename
       , deptno
       , d.dname
    FROM scott.emp e
    JOIN scott.dept d USING (deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Verbinde `hr.employees` und `hr.departments` kontrolliert über `USING (department_id)` (106 Zeilen statt 32 bei `NATURAL JOIN`!):
  ```sql
  SELECT e.last_name
       , department_id
       , d.department_name
    FROM hr.employees e
    JOIN hr.departments d XXX (department_id)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.last_name
         , department_id
         , d.department_name
      FROM hr.employees e
      JOIN hr.departments d USING (department_id)
    ;
    ```
    Die Verknüpfungsspalte `department_id` steht **ohne** Tabellen-Qualifier.

### `L091` — Die `ORA-25154`-Regel (`USING`-Qualifier-Falle)
- **Lernziel**: Du vermeidest den häufigsten Prüfungsfehler bei `USING`. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L091`](https://chatelao.github.io/sql-schulung/#curriculum/L091)

!!! warning "1Z0-171 Exam Trap (`ORA-25154`)"
    Setze vor eine in `USING (...)` aufgeführte Spalte **niemals** einen Tabellennamen oder Alias – weder in `SELECT`, `WHERE`, `GROUP BY` noch in `ORDER BY`! `SELECT e.deptno ... USING (deptno)` wirft **`ORA-25154`**.

- **Beispiel (`ORA-25154` provozieren — `e.deptno` ist bei `USING (deptno)` verboten!)**:
  ```sql
  SELECT e.ename
       , e.deptno
    FROM scott.emp e
    JOIN scott.dept d USING (deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Korrigiere den `ORA-25154`-Fehler, indem du die Join-Spalte `deptno` **ohne** Qualifier schreibst:
  ```sql
  SELECT e.ename
       , XXX
    FROM scott.emp e
    JOIN scott.dept d USING (deptno)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , deptno
      FROM scott.emp e
      JOIN scott.dept d USING (deptno)
    ;
    ```
    Eine in `USING (...)` genannte Spalte darf nirgends im Statement (auch nicht in `SELECT`/`WHERE`/`ORDER BY`) mit einem Tabellen-Alias qualifiziert werden!

### `L092` — Vergleich: `ON`, `USING` und `NATURAL JOIN`
- **Lernziel**: Du wählst für jede Anforderung die passende Join-Variante. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L092`](https://chatelao.github.io/sql-schulung/#curriculum/L092)

| Join-Art | Verknüpfte Spalten | Qualifier auf Join-Spalte erlaubt? | Ungleiche Spaltennamen möglich? |
| :--- | :--- | :---: | :---: |
| `JOIN ... ON` | Explizite Bedingung | **Ja** (Pflicht!) | **Ja** (`e.mgr = m.empno`) |
| `JOIN ... USING (c)` | Explizit benannte Spalte `c` | **Nein** (`ORA-25154`) | Nein |
| `NATURAL JOIN` | *Alle* gleichnamigen Spalten | **Nein** (`ORA-25155`) | Nein |

- **Beispiel (`JOIN ... ON` für ungleiche Spaltennamen — Copy-Paste ausführbar)**:
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
- **Selbstlern-Aufgabe**: Wann musst du zwingend `JOIN ... ON` statt `USING` oder `NATURAL JOIN` verwenden?

??? success "Musterlösung & Erklärung"
    Immer dann, wenn die Join-Spalten **unterschiedlich heißen** (z. B. `e.mgr = m.empno`), bei **Non-Equijoins** (`BETWEEN`), oder wenn man mehrere gleichnamige Spalten kontrolliert auseinanderhalten will.

---

## Outer Joins (`LEFT`, `RIGHT`, `FULL`) (`L093`–`L096`)

### `L093` — `LEFT OUTER JOIN` (`HR` Unassigned Employees)
- **Lernziel**: Du bewahrst alle Zeilen der linken Tabelle, auch ohne Treffer rechts. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L093`](https://chatelao.github.io/sql-schulung/#curriculum/L093) · [Join Visualizer: LEFT ↗](https://chatelao.github.io/sql-schulung/#labs/joins/LEFT)
- **Beispiel (Copy-Paste ausführbar — alle 14 Employees inkl. Zuordnung)**:
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
    LEFT OUTER JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige alle 107 `hr.employees` inklusive `Kimberely Grant` (ohne Abteilung):
  ```sql
  SELECT e.last_name
       , d.department_name
    FROM hr.employees e
    XXX hr.departments d ON e.department_id = d.department_id
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.last_name
         , d.department_name
      FROM hr.employees e
      LEFT OUTER JOIN hr.departments d ON e.department_id = d.department_id
    ;
    ```
    `Kimberely Grant` erscheint mit `department_name = NULL` (`107 Zeilen`).

### `L094` — `RIGHT OUTER JOIN` (`SCOTT.DEPT` #40 `OPERATIONS` erhalten)
- **Lernziel**: Du bewahrst alle Zeilen der rechten Tabelle. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L094`](https://chatelao.github.io/sql-schulung/#curriculum/L094) · [Join Visualizer: RIGHT ↗](https://chatelao.github.io/sql-schulung/#labs/joins/RIGHT)
- **Beispiel (Copy-Paste ausführbar — 15 Zeilen: 14 Employees + `40 OPERATIONS`)**:
  ```sql
  SELECT e.ename
       , d.deptno
       , d.dname
    FROM scott.emp e
   RIGHT OUTER JOIN scott.dept d ON e.deptno = d.deptno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige alle 27 Abteilungen aus `hr.departments` inklusive der Abteilungen ohne Mitarbeitende über `RIGHT OUTER JOIN`:
  ```sql
  SELECT d.department_name
       , e.last_name
    FROM hr.employees e
   XXX hr.departments d ON e.department_id = d.department_id
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT d.department_name
         , e.last_name
      FROM hr.employees e
     RIGHT OUTER JOIN hr.departments d ON e.department_id = d.department_id
    ;
    ```
    Alle leeren Abteilungen bleiben mit `last_name = NULL` sichtbar (`122 Zeilen`).

### `L095` — `FULL OUTER JOIN`
- **Lernziel**: Du bewahrst ungematchte Zeilen von **beiden** Seiten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L095`](https://chatelao.github.io/sql-schulung/#curriculum/L095) · [Join Visualizer: FULL ↗](https://chatelao.github.io/sql-schulung/#labs/joins/FULL)
- **Beispiel (Copy-Paste ausführbar — bewahrt sowohl `Kimberely Grant` als auch alle leeren `HR`-Abteilungen)**:
  ```sql
  SELECT e.last_name
       , d.department_name
    FROM hr.employees e
    FULL OUTER JOIN hr.departments d ON e.department_id = d.department_id
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze das Join-Schlüsselwort für einen vollständigen zweiseitigen Outer Join zwischen `scott.emp` und `scott.dept`:
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
    XXX scott.dept d ON e.deptno = d.deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , d.dname
      FROM scott.emp e
      FULL OUTER JOIN scott.dept d ON e.deptno = d.deptno
    ;
    ```
    Es bleiben sowohl Mitarbeitende ohne Abteilung als auch leere Abteilungen (`40 OPERATIONS`) erhalten (`15 Zeilen`).

### `L096` — Outer Join `ON`- vs. `WHERE`-Filter-Falle
- **Lernziel**: Du platzierst optionale Filter auf die äußere Tabelle korrekt in `ON` statt `WHERE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L096`](https://chatelao.github.io/sql-schulung/#curriculum/L096)
- **Beispiel (Richtig: alle 4 Departments bleiben erhalten, nur `CLERK`s werden gejoint → 7 Zeilen inkl. `30` und `40`!)**:
  ```sql
  SELECT d.dname
       , e.ename
    FROM scott.dept d
    LEFT JOIN scott.emp e ON d.deptno = e.deptno AND e.job = 'CLERK'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze den Filter `e.job = 'SALESMAN'` an die richtige Stelle in der `ON`-Klausel (nicht `WHERE`!), damit alle 4 Abteilungen inklusive `40 OPERATIONS` erhalten bleiben:
  ```sql
  SELECT d.dname
       , e.ename
    FROM scott.dept d
    LEFT JOIN scott.emp e ON d.deptno = e.deptno XXX e.job = 'SALESMAN'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT d.dname
         , e.ename
      FROM scott.dept d
      LEFT JOIN scott.emp e ON d.deptno = e.deptno AND e.job = 'SALESMAN'
    ;
    ```
    Ein `WHERE`-Filter läuft **nach** dem Join und verwirft alle erzeugten `NULL`-Zeilen (`e.job IS NULL`) — deshalb gehört der Filter auf die äußere Tabelle immer ins **`ON`**!

---

## Self-Joins, Non-Equijoins & Reporting (`L097`–`L102`)

### `L097` — Self-Join (`EMP` → `MGR`)
- **Lernziel**: Du verknüpfst eine Tabelle mit sich selbst über zwei verschiedene Table Aliases. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L097`](https://chatelao.github.io/sql-schulung/#curriculum/L097) · [Join Visualizer: SELF ↗](https://chatelao.github.io/sql-schulung/#labs/joins/SELF)
- **Beispiel (Copy-Paste ausführbar — 14 Zeilen: `KING` hat `manager = NULL`)**:
  ```sql
  SELECT e.ename AS employee
       , m.ename AS manager
    FROM scott.emp e
    LEFT JOIN scott.emp m ON e.mgr = m.empno
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib jeden Mitarbeiter aus `scott.emp` mit seinem Vorgesetzten (inkl. `KING` als `'TOP'`) aus:
  ```sql
  SELECT e.ename AS mitarbeiter
       , NVL(m.ename, 'TOP') AS chef
    FROM scott.emp e
    XXX scott.emp m ON e.mgr = m.XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename AS mitarbeiter
         , NVL(m.ename, 'TOP') AS chef
      FROM scott.emp e
      LEFT JOIN scott.emp m ON e.mgr = m.empno
    ;
    ```
    `LEFT JOIN` bewahrt `KING` (`mgr IS NULL`, `14 Zeilen`).

### `L098` — Non-Equijoin (`SCOTT.EMP` + `SCOTT.SALGRADE`)
- **Lernziel**: Du joinst Tabellen über Wertebereiche (`BETWEEN`, `<`, `>`) statt `=`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L098`](https://chatelao.github.io/sql-schulung/#curriculum/L098) · [Join Visualizer: NONEQUI ↗](https://chatelao.github.io/sql-schulung/#labs/joins/NONEQUI)
- **Beispiel (Copy-Paste ausführbar — 14 Zeilen)**:
  ```sql
  SELECT e.ename
       , e.sal
       , s.grade
    FROM scott.emp e
    JOIN scott.salgrade s ON e.sal BETWEEN s.losal AND s.hisal
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ordne jedem Mitarbeiter in `scott.emp` seine Gehaltsstufe aus `scott.salgrade` zu:
  ```sql
  SELECT e.ename
       , e.sal
       , s.grade
    FROM scott.emp e
    JOIN scott.salgrade s ON e.sal XXX s.losal XXX s.hisal
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , e.sal
         , s.grade
      FROM scott.emp e
      JOIN scott.salgrade s ON e.sal BETWEEN s.losal AND s.hisal
    ;
    ```
    Klassischer Non-Equijoin (`14 Zeilen`).

### `L099` — Legacy Oracle `(+)` Join-Syntax erkennen
- **Lernziel**: Du liest die ältere Oracle-`(+)`-Syntax sicher und übersetzt sie in ANSI-Outer-Joins. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L099`](https://chatelao.github.io/sql-schulung/#curriculum/L099)
- **Merkregel**: Das `(+)` steht immer auf der **optionalen/fehlenden** Seite (`WHERE e.deptno(+) = d.deptno` → alle `DEPT`-Zeilen bleiben erhalten = `RIGHT OUTER JOIN`). Ein `FULL OUTER JOIN` ist mit `(+)` **nicht** direkt möglich.
- **Beispiel (Legacy Oracle-Syntax — Copy-Paste ausführbar)**:
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
       , scott.dept d
   WHERE e.deptno = d.deptno(+)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Übersetze das Beispiel in moderne ANSI-Syntax (`LEFT OUTER JOIN`):
  ```sql
  SELECT e.ename
       , d.dname
    FROM scott.emp e
    XXX scott.dept d ON e.deptno = d.deptno
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , d.dname
      FROM scott.emp e
      LEFT OUTER JOIN scott.dept d ON e.deptno = d.deptno
    ;
    ```
    Das `(+)` steht bei Oracle-Legacy-Syntax auf der **optionalen** (`NULL`-ergänzten) Seite.

### `L100` — Multi-Way Join aus `EMP`, `DEPT`, `MGR` & `SALGRADE`
- **Lernziel**: Du kombinierst Equi-Join, Self-Join und Non-Equijoin in einer einzigen Query. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L100`](https://chatelao.github.io/sql-schulung/#curriculum/L100)
- **Beispiel (Copy-Paste ausführbar — kombiniert `EMP`, `DEPT` und `SALGRADE`)**:
  ```sql
  SELECT e.ename
       , d.dname
       , s.grade
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
    JOIN scott.salgrade s ON e.sal BETWEEN s.losal AND s.hisal
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze zusätzlich den Self-Join auf den Vorgesetzten (`LEFT JOIN`), sodass auch `KING` erhalten bleibt (14 Zeilen):
  ```sql
  SELECT e.ename
       , d.dname
       , m.ename AS manager
       , e.sal
       , s.grade
    FROM scott.emp e
    JOIN scott.dept d ON e.deptno = d.deptno
    XXX scott.emp m ON e.mgr = m.empno
    JOIN scott.salgrade s ON e.sal BETWEEN s.losal AND s.hisal
   ORDER BY s.grade DESC
       , e.ename
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT e.ename
         , d.dname
         , m.ename AS manager
         , e.sal
         , s.grade
      FROM scott.emp e
      JOIN scott.dept d ON e.deptno = d.deptno
      LEFT JOIN scott.emp m ON e.mgr = m.empno
      JOIN scott.salgrade s ON e.sal BETWEEN s.losal AND s.hisal
     ORDER BY s.grade DESC
         , e.ename
    ;
    ```

### `L101`–`L102` — Multi-Table Reporting Lab (`SCOTT` & `HR`)
- **Lernziel**: Du erstellst vollständige Fachberichte mit Joins, Aggregation und Outer-Join-Vollständigkeit. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L101`](https://chatelao.github.io/sql-schulung/#curriculum/L101) · [Tracker `L102`](https://chatelao.github.io/sql-schulung/#curriculum/L102)
- **Selbstlern-Aufgaben (Ersetze `XXX`)**:
  1. (`L101`) Liste **alle 4** `SCOTT.DEPT`-Abteilungen mit Mitarbeiteranzahl (inkl. `OPERATIONS = 0`) und Durchschnittsgehalt auf:
     ```sql
     SELECT d.dname
          , COUNT(e.empno) AS headcount
          , ROUND(AVG(NVL(e.sal, 0)), 2) AS avg_sal
       FROM scott.dept d
       XXX scott.emp e ON d.deptno = e.deptno
      GROUP BY d.dname
      ORDER BY d.dname
     ;
     ```
  2. (`L102`) Liste alle `HR`-Abteilungen (`department_name`) inklusive der leeren Abteilungen mit ihrer Mitarbeiteranzahl auf (erwartet: 27 Zeilen).

??? success "Musterlösungen zu L101–L102"
    **L101 (`SCOTT`):**
    ```sql
    SELECT d.dname
         , COUNT(e.empno) AS headcount
         , ROUND(AVG(NVL(e.sal, 0)), 2) AS avg_sal
      FROM scott.dept d
      LEFT JOIN scott.emp e ON d.deptno = e.deptno
     GROUP BY d.dname
     ORDER BY d.dname
    ;
    ```
    **L102 (`HR`):**
    ```sql
    SELECT d.department_name
         , COUNT(e.employee_id) AS headcount
      FROM hr.departments d
      LEFT JOIN hr.employees e ON d.department_id = e.department_id
     GROUP BY d.department_name
     ORDER BY headcount DESC
         , d.department_name
    ;
    ```

---
### Visuelle Orientierung: Join-Typen, Outer-Filter & Self-Join

```mermaid
flowchart TD
    J["Join-Typen"] --> IJ["INNER JOIN: nur passende Paare"]
    J --> LJ["LEFT OUTER JOIN: alle linken + passende rechte (sonst NULL)"]
    J --> RJ["RIGHT OUTER JOIN: alle rechten + passende linke (sonst NULL)"]
    J --> FJ["FULL OUTER JOIN: alle beider Seiten"]
```
*Alt-Text: Übersicht der vier ANSI-Join-Typen INNER, LEFT OUTER, RIGHT OUTER und FULL OUTER JOIN.*

```mermaid
flowchart LR
    L1["LEFT JOIN ... ON ... AND d.loc = 'NEW YORK'"] --> R1["Alle linken Zeilen bleiben erhalten!"]
    L2["LEFT JOIN ... ON ... WHERE d.loc = 'NEW YORK'"] --> R2["NULL-Zeilen werden verworfen -> wird faktisch INNER JOIN!"]
```
*Alt-Text: Unterschied zwischen Filterung in der ON-Klausel vs. WHERE-Klausel bei einem LEFT OUTER JOIN.*

```mermaid
flowchart TD
    K["KING (EMPNO 7839, MGR NULL)"] --> J["JONES (EMPNO 7566, MGR 7839)"]
    K --> B["BLAKE (EMPNO 7698, MGR 7839)"]
    J --> S["SCOTT (EMPNO 7788, MGR 7566)"]
```
*Alt-Text: Self-Join-Hierarchie in SCOTT.EMP über die Spalten EMPNO und MGR.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** Warum verwandelt `LEFT JOIN scott.dept d ON e.deptno = d.deptno WHERE d.loc = 'NEW YORK'` den Outer Join faktisch in einen Inner Join? *(Lösung: `WHERE` verwirft alle Zeilen mit `d.loc IS NULL`; der Filter muss ins `ON`.)*
- **Basis:** `INNER JOIN` zwischen `scott.emp` und `scott.dept`.
- **Plus:** `LEFT OUTER JOIN` auf `hr.employees` + `hr.departments` + `hr.locations` (alle 107 Zeilen erhalten!).
- **Challenge (Advanced-Ausblick):** Baue den Self-Join `EMP -> MGR` zu einer vollständigen Hierarchie mit `CONNECT BY` aus ([Modul 1](../advanced/modul-01-hierarchies.md)).

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (Verschwundene Zeilen):** Führt auf `hr.employees` und `hr.departments` zuerst einen `INNER JOIN`, dann `LEFT OUTER JOIN` und schliesslich einen `LEFT OUTER JOIN` mit `WHERE d.location_id = 1700` aus. Markiert gemeinsam `Kimberely Grant` und erklärt, wann sie verschwindet.
2. **Paaraufgabe B (Self-Join Organigramm):** Erstellt in `scott.emp` eine Manager-Mitarbeiter-Liste (`e.ename || ' -> ' || NVL(m.ename, 'TOP')`), bei der auch `KING` erhalten bleibt.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Skizziere zwei Tabellen aus deinem Fachbereich (z. B. *Aufträge* + *Kunden* oder *Tickets* + *Bearbeiter*), entscheide bewusst zwischen `INNER` und `LEFT OUTER JOIN` und prüfe, ob unzugeordnete Datensätze sichtbar bleiben müssen.
