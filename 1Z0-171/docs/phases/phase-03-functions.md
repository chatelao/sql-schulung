# Phase 3: Single-Row, Conversion & Conditional Functions (`L043a`–`L068`)

**Exam Domain**: Domain 3 Teil 1 (*Using Functions*, ca. 18 % der Gesamtprüfung)  
**Verwendete Schemas**: `SCOTT.EMP`, `HR.EMPLOYEES`, `DUAL`  
**Interactive Studio**: [Phase 3 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-3) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-3) · [String Slicer](https://chatelao.github.io/sql-schulung/#labs/slicer) · [Flashcards D3](https://chatelao.github.io/sql-schulung/#flashcards/D3)

---

## Case & Basic Character Functions (`L043a`–`L046`)

### `L043a` — Zeichenketten in Kleinbuchstaben wandeln (`LOWER`)
- **Lernziel**: Du wandelst Textausgaben mit `LOWER` in Kleinbuchstaben um und nutzt sie für case-insensitive Suchfilter. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L043`](https://chatelao.github.io/sql-schulung/#curriculum/L043) · [SQL Ref: LOWER](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LOWER.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , LOWER(job) AS job_low
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib alle Mitarbeiter aus `HR.EMPLOYEES` aus, deren `last_name` kleingeschrieben `'king'` lautet (erwartet: 2 Zeilen):
  ```sql
  SELECT employee_id
       , first_name
       , last_name
    FROM hr.employees
   WHERE XXX(last_name) = 'king'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
         , first_name
         , last_name
      FROM hr.employees
     WHERE LOWER(last_name) = 'king'
    ;
    ```
    Liefert `100 Steven King` und `156 Janette King` (2 Zeilen).

### `L043b` — Zeichenketten in Großbuchstaben wandeln (`UPPER`)
- **Lernziel**: Du wandelst Textausgaben und Vergleichswerte mit `UPPER` einheitlich in Großbuchstaben um. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L043`](https://chatelao.github.io/sql-schulung/#curriculum/L043) · [SQL Ref: UPPER](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/UPPER.html)
- **Beispiel (Case-insensitiver Suchfilter — liefert 1 Zeile)**:
  ```sql
  SELECT ename
       , job
    FROM scott.emp
   WHERE UPPER(ename) = 'SMITH'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Gib `first_name` und `last_name` in Großbuchstaben für `HR.EMPLOYEES` aus (`FETCH FIRST 5 ROWS ONLY`):
  ```sql
  SELECT XXX(first_name) AS first_up
       , XXX(last_name) AS last_up
    FROM hr.employees
   FETCH FIRST 5 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT UPPER(first_name) AS first_up
         , UPPER(last_name) AS last_up
      FROM hr.employees
     FETCH FIRST 5 ROWS ONLY
    ;
    ```

### `L043c` — Wortanfänge großschreiben mit `INITCAP`
- **Lernziel**: Du formatierst Großbuchstaben-Texte mit `INITCAP` in saubere Titelschreibweise. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L043`](https://chatelao.github.io/sql-schulung/#curriculum/L043) · [SQL Ref: INITCAP](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INITCAP.html)
- **Beispiel (Copy-Paste ausführbar — liefert `'Smith'`, `'Allen'`, ...)**:
  ```sql
  SELECT ename
       , INITCAP(ename) AS proper_name
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Wandle die Jobtitel (`job`) in `scott.emp` so um, dass jeweils nur der erste Buchstabe groß ist (`Clerk`, `Salesman`, ...):
  ```sql
  SELECT ename
       , XXX(job) AS proper_job
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , INITCAP(job) AS proper_job
      FROM scott.emp
    ;
    ```
    `INITCAP` setzt jeden Wortanfang auf Großbuchstaben und alle übrigen Buchstaben auf Kleinbuchstaben.

### `L044a` — Zwei Strings verbinden mit `CONCAT`
- **Lernziel**: Du kennst die strikte 2-Argument-Grenze von `CONCAT` im Vergleich zu `||`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L044`](https://chatelao.github.io/sql-schulung/#curriculum/L044) · [SQL Ref: CONCAT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CONCAT.html)

!!! warning "1Z0-171 Exam Trap"
    `CONCAT('A', 'B', 'C')` wirft **`ORA-00909: invalid number of arguments`**, weil `CONCAT` **strikt 2 Argumente** akzeptiert! Für 3+ Teile musst du `CONCAT` verschachteln (`CONCAT(CONCAT('A','B'),'C')`) oder besser `||` verwenden.

- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT CONCAT(ename, job) AS combined
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Verbinde Vor- und Nachname aus `hr.employees` mit einem Leerzeichen dazwischen über verschachteltes `CONCAT`:
  ```sql
  SELECT XXX(first_name, XXX(' ', last_name)) AS full_name
    FROM hr.employees
   FETCH FIRST 10 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT CONCAT(first_name, CONCAT(' ', last_name)) AS full_name
      FROM hr.employees
     FETCH FIRST 10 ROWS ONLY
    ;
    ```
    `CONCAT` akzeptiert exakt 2 Argumente; für 3+ Teile ist `||` meist lesbarer.

### `L044b` — Zeichenlänge messen mit `LENGTH`
- **Lernziel**: Du ermittelst die Anzahl Zeichen einer Zeichenkette mit `LENGTH`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L044`](https://chatelao.github.io/sql-schulung/#curriculum/L044) · [SQL Ref: LENGTH](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LENGTH.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , LENGTH(ename) AS name_len
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ermittle die Zeichenlänge aller Nachnamen (`last_name`) in `hr.employees`:
  ```sql
  SELECT last_name
       , XXX(last_name) AS len
    FROM hr.employees
   FETCH FIRST 10 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT last_name
         , LENGTH(last_name) AS len
      FROM hr.employees
     FETCH FIRST 10 ROWS ONLY
    ;
    ```
    `LENGTH(NULL)` liefert übrigens ebenfalls `NULL`.

### `L045a` — Randzeichen entfernen mit `TRIM`
- **Lernziel**: Du entfernst führende/nachfolgende Zeichen gezielt mit `TRIM` und kennst die `ORA-30001`-Regel. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L045`](https://chatelao.github.io/sql-schulung/#curriculum/L045) · [SQL Ref: TRIM](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TRIM.html)
- **Beispiel 1 (Beide Seiten trimmen — liefert `'MITH'`)**:
  ```sql
  SELECT TRIM('S' FROM 'SMITHS') AS trimmed
    FROM dual
  ;
  ```
- **Beispiel 2 (Nur links mit `LEADING` — liefert `'7499'`)**:
  ```sql
  SELECT TRIM(LEADING '0' FROM '007499') AS clean_id
    FROM dual
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `TRIM(char FROM str)` erlaubt als Trim-Zeichen **nur ein einzelnes Zeichen** (`TRIM('AB' FROM 'ABSMITH')` wirft **`ORA-30001`**)!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Entferne alle führenden und nachfolgenden `'x'` aus `'xxSQLxx'` (`'SQL'` erwartet):
  ```sql
  SELECT XXX('x' FROM 'xxSQLxx') AS result_str
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TRIM('x' FROM 'xxSQLxx') AS result_str
      FROM dual
    ;
    ```
    Liefert `'SQL'` — `TRIM` entfernt standardmäßig von beiden Seiten (`BOTH`).

### `L045b` — Links trimmen mit `LTRIM`
- **Lernziel**: Du entfernst mehrere oder unterschiedliche Zeichen gezielt vom String-Anfang mit `LTRIM`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L045`](https://chatelao.github.io/sql-schulung/#curriculum/L045) · [SQL Ref: LTRIM](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LTRIM.html)
- **Beispiel (Mehrere Zeichen links entfernen — bei `TRIM` verboten, bei `LTRIM` erlaubt!)**:
  ```sql
  SELECT LTRIM('ABSMITH', 'AB') AS clean_name
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Entferne alle führenden Zeichen `'0'` und `'-'` vom String `'00--4711'`:
  ```sql
  SELECT XXX('00--4711', '0-') AS clean_num
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT LTRIM('00--4711', '0-') AS clean_num
      FROM dual
    ;
    ```
    `LTRIM` prüft jedes Zeichen aus dem Set `'0-'` zeichenweise von links und liefert `'4711'`.

### `L045c` — Rechts trimmen mit `RTRIM`
- **Lernziel**: Du entfernst gezielt Zeichen vom String-Ende mit `RTRIM`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L045`](https://chatelao.github.io/sql-schulung/#curriculum/L045) · [SQL Ref: RTRIM](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/RTRIM.html)
- **Beispiel (Copy-Paste ausführbar — liefert `'ORACLE'`)**:
  ```sql
  SELECT RTRIM('ORACLE___', '_') AS clean_text
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Entferne alle nachgestellten Ausrufezeichen und Punkte am Ende von `'SQL!!.'`:
  ```sql
  SELECT XXX('SQL!!.', '!.') AS clean_text
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT RTRIM('SQL!!.', '!.') AS clean_text
      FROM dual
    ;
    ```
    Liefert `'SQL'`.

### `L046` — `REPLACE`
- **Lernziel**: Du ersetzt oder löschst Teilstrings innerhalb eines Textes. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L046`](https://chatelao.github.io/sql-schulung/#curriculum/L046) · [SQL Ref: REPLACE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/REPLACE.html)
- **Beispiel 1 (Ersetzen — liefert `'BLACK AND BLUE'`)**:
  ```sql
  SELECT REPLACE('JACK AND JUE', 'J', 'BL') AS replaced
    FROM dual
  ;
  ```
- **Beispiel 2 (Ohne 3. Argument = Löschen — liefert `'123456789'`)**:
  ```sql
  SELECT REPLACE('123-456-789', '-') AS digits_only
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ersetze in `'ORACLE 26ai/23ai'` die Zeichenfolge `'26ai/23ai'` durch `'26ai'`:
  ```sql
  SELECT XXX('ORACLE 26ai/23ai', '26ai/23ai', '26ai') AS clean_ver
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT REPLACE('ORACLE 26ai/23ai', '26ai/23ai', '26ai') AS clean_ver
      FROM dual
    ;
    ```
    Ergebnis: `'ORACLE 26ai'`.

---

## String Slicing & Searching (`L047`–`L050c`)

### `L047` — `SUBSTR` (Positive Startpositionen – 1-basiert!)
- **Lernziel**: Du schneidest Teilstrings mit Oracles 1-basierter Indizierung präzise aus. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L047`](https://chatelao.github.io/sql-schulung/#curriculum/L047) · [String Slicer öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/slicer)
- **Positionstabelle für `'SALESMAN'`**:

| Zeichen | `S` | `A` | `L` | `E` | `S` | `M` | `A` | `N` |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Positiv** | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` |
| **Negativ** | `-8` | `-7` | `-6` | `-5` | `-4` | `-3` | `-2` | `-1` |

- **Beispiel (Copy-Paste ausführbar — liefert `'SALES'` und `'MAN'`; Start `0` wird wie `1` behandelt!)**:
  ```sql
  SELECT SUBSTR('SALESMAN', 1, 5) AS part1
       , SUBSTR('SALESMAN', 6) AS part2
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Schneide aus `'ORACLE'` genau `'RAC'` aus (ab Position `2`, Länge `3`):
  ```sql
  SELECT SUBSTR('ORACLE', XXX, XXX) AS slice
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SUBSTR('ORACLE', 2, 3) AS slice
      FROM dual
    ;
    ```
    Position 1 = `O`, Position 2 = `R`, ab dort 3 Zeichen (`R`, `A`, `C`) → `'RAC'`.

### `L048` — `SUBSTR` mit negativen Startpositionen
- **Lernziel**: Du zählst Startpositionen sicher vom String-Ende rückwärts. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L048`](https://chatelao.github.io/sql-schulung/#curriculum/L048) · [String Slicer öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/slicer)
- **Beispiel (Copy-Paste ausführbar — liefert `'MA'`, denn Start `-3` ist `'M'`, dann 2 Zeichen von links nach rechts)**:
  ```sql
  SELECT SUBSTR('SALESMAN', -3, 2) AS neg_slice
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Sage das Ergebnis von `SUBSTR('ORACLE23AI', -4, 3)` voraus (`'23A'`) und prüfe es durch Einsetzen von `-4` und `3`:
  ```sql
  SELECT SUBSTR('ORACLE23AI', XXX, XXX) AS neg_slice
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SUBSTR('ORACLE23AI', -4, 3) AS neg_slice
      FROM dual
    ;
    ```
    Position `-4` ist `'2'` (von hinten: `I=-1, A=-2, 3=-3, 2=-4`). 3 Zeichen nach rechts ergibt **`'23A'`**.

### `L049` — `INSTR` (Suchen & n-tes Vorkommen)
- **Lernziel**: Du bestimmst die exakte Position des 1., 2. oder n-ten Vorkommens eines Substrings. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L049`](https://chatelao.github.io/sql-schulung/#curriculum/L049) · [SQL Ref: INSTR](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSTR.html)
- **Beispiel (Copy-Paste ausführbar — liefert `14`: ab Pos. 3 ist das 1. `'OR'` an Pos. 5, das 2. `'OR'` an Pos. 14)**:
  ```sql
  SELECT INSTR('CORPORATE FLOOR', 'OR', 3, 2) AS pos
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Finde die Position des **zweiten** `'A'` in `'BANANA'`:
  ```sql
  SELECT XXX('BANANA', 'A', 1, XXX) AS second_a
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT INSTR('BANANA', 'A', 1, 2) AS second_a
      FROM dual
    ;
    ```
    Ergebnis: `4` (erstes `A` auf 2, zweites `A` auf 4; nicht gefunden liefert `0`).

### `L050a` — Links auffüllen mit `LPAD`
- **Lernziel**: Du füllst Zeichenketten oder Zahlen links auf eine feste Zielbreite mit `LPAD` auf. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L050`](https://chatelao.github.io/sql-schulung/#curriculum/L050) · [SQL Ref: LPAD](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LPAD.html)
- **Beispiel (Copy-Paste ausführbar — z. B. `'***800'`)**:
  ```sql
  SELECT LPAD(sal, 6, '*') AS sal_padded
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Fülle `deptno` in `scott.dept` links mit `'0'` auf genau **4 Zeichen** auf (`'0010'`, `'0020'`, ...):
  ```sql
  SELECT XXX(deptno, 4, '0') AS dept_code
    FROM scott.dept
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT LPAD(deptno, 4, '0') AS dept_code
      FROM scott.dept
    ;
    ```

### `L050b` — Rechts auffüllen mit `RPAD`
- **Lernziel**: Du füllst Zeichenketten rechts auf eine feste Zielbreite mit `RPAD` auf. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L050`](https://chatelao.github.io/sql-schulung/#curriculum/L050) · [SQL Ref: RPAD](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/RPAD.html)
- **Beispiel (Copy-Paste ausführbar — z. B. `'SMITH.....'`)**:
  ```sql
  SELECT RPAD(ename, 10, '.') AS name_padded
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Fülle `dname` in `scott.dept` rechts mit `'-'` auf **15 Zeichen** auf:
  ```sql
  SELECT XXX(dname, 15, '-') AS dept_padded
    FROM scott.dept
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT RPAD(dname, 15, '-') AS dept_padded
      FROM scott.dept
    ;
    ```

### `L050c` — Verschachtelung von `SUBSTR` + `INSTR`
- **Lernziel**: Du schneidest dynamische Teilstrings aus, indem du `SUBSTR` und `INSTR` von innen nach außen kombinierst. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L050`](https://chatelao.github.io/sql-schulung/#curriculum/L050) · [Verschachtelungs-Leitfaden](../cheatsheets/functions-reference.md)
- **Beispiel (Teil vor dem `'@'` ausschneiden — liefert `'anna.meier'`)**:
  ```sql
  SELECT SUBSTR('anna.meier@firma.de', 1, INSTR('anna.meier@firma.de', '@') - 1) AS local_part
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Schneide aus `'anna.meier@firma.ch'` nur die Domain **nach** dem `'@'` aus:
  ```sql
  SELECT SUBSTR('anna.meier@firma.ch', XXX('anna.meier@firma.ch', '@') + 1) AS domain_part
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SUBSTR('anna.meier@firma.ch', INSTR('anna.meier@firma.ch', '@') + 1) AS domain_part
      FROM dual
    ;
    ```
    `INSTR` liefert `11`, `+ 1` startet bei `12` → `'firma.ch'`.

---

## Numeric Functions (`L051`–`L054`)

### `L051` — `ROUND(number, decimals)`
- **Lernziel**: Du rundest Zahlen kaufmännisch auf Nachkomma- und Zehner-/Hunderterstellen. *(Bloom: Erschaffen)*
- **Studio-Link**: [Tracker `L051`](https://chatelao.github.io/sql-schulung/#curriculum/L051) · [SQL Ref: ROUND (number)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ROUND-number.html)
- **Beispiel (Copy-Paste ausführbar — liefert `45.93 | 46 | 50`)**:
  ```sql
  SELECT ROUND(45.926, 2) AS dec2
       , ROUND(45.926, 0) AS dec0
       , ROUND(45.926, -1) AS tens
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Runde `156.78` auf volle Hunderter (`200` erwartet — setze `-2` ein):
  ```sql
  SELECT ROUND(156.78, XXX) AS rounded_hundreds
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ROUND(156.78, -2) AS rounded_hundreds
      FROM dual
    ;
    ```
    Negative Nachkommastellen runden links vom Dezimalpunkt (`-1` = Zehner, `-2` = Hunderter → `200`).

### `L052` — `TRUNC(number, decimals)`
- **Lernziel**: Du schneidest Ziffern ohne Rundung Richtung Null ab. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L052`](https://chatelao.github.io/sql-schulung/#curriculum/L052) · [SQL Ref: TRUNC (number)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TRUNC-number.html)
- **Beispiel (Copy-Paste ausführbar — liefert `45.92 | 45 | 40`)**:
  ```sql
  SELECT TRUNC(45.926, 2) AS dec2
       , TRUNC(45.926, 0) AS dec0
       , TRUNC(45.926, -1) AS tens
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Schneide `45.926` auf `1` Nachkommastelle (`45.9`) und auf volle Zehner (`40`) ab:
  ```sql
  SELECT TRUNC(45.926, XXX) AS one_dec
       , TRUNC(45.926, XXX) AS tens
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TRUNC(45.926, 1) AS one_dec
         , TRUNC(45.926, -1) AS tens
      FROM dual
    ;
    ```
    Liefert `45.9` und `40` — `TRUNC` schneidet ab, ohne jemals aufzurunden!

### `L053a` — Divisionsrest berechnen mit `MOD`
- **Lernziel**: Du berechnest ganzzahlige Divisionsreste mit `MOD(m, n)` (z. B. für Gerade/Ungerade-Prüfungen). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L053`](https://chatelao.github.io/sql-schulung/#curriculum/L053) · [SQL Ref: MOD](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MOD.html)
- **Beispiel (Copy-Paste ausführbar — liefert `2`)**:
  ```sql
  SELECT MOD(17, 5) AS rest
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Prüfe per `MOD`, ob `7369` (`SMITH`s `empno`) ungerade ist (`1` erwartet):
  ```sql
  SELECT XXX(7369, 2) AS is_odd
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT MOD(7369, 2) AS is_odd
      FROM dual
    ;
    ```
    Liefert `1` (ungerade; bei geraden Zahlen wäre das Ergebnis `0`).

### `L053b` — Aufrunden zur nächsten Ganzzahl (`CEIL`)
- **Lernziel**: Du rundest Zahlen mit `CEIL` strikt auf die nächstgrößere Ganzzahl auf (auch bei negativen Zahlen). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L053`](https://chatelao.github.io/sql-schulung/#curriculum/L053) · [SQL Ref: CEIL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CEIL.html)
- **Beispiel (Copy-Paste ausführbar — liefert `-4`, denn `-4 >= -4.2`!)**:
  ```sql
  SELECT CEIL(-4.2) AS ceil_neg
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Bestimme die kleinste Ganzzahl `>= 4.1` (`5` erwartet):
  ```sql
  SELECT XXX(4.1) AS ceil_pos
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT CEIL(4.1) AS ceil_pos
      FROM dual
    ;
    ```
    Ergebnis: `5`.

### `L053c` — Abrunden zur nächsten Ganzzahl (`FLOOR`)
- **Lernziel**: Du rundest Zahlen mit `FLOOR` strikt auf die nächstkleinere Ganzzahl ab (auch bei negativen Zahlen). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L053`](https://chatelao.github.io/sql-schulung/#curriculum/L053) · [SQL Ref: FLOOR](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/FLOOR.html)
- **Beispiel (Copy-Paste ausführbar — liefert `-5`, denn `-5 <= -4.2`!)**:
  ```sql
  SELECT FLOOR(-4.2) AS floor_neg
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Bestimme die größte Ganzzahl `<= 4.9` (`4` erwartet):
  ```sql
  SELECT XXX(4.9) AS floor_pos
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT FLOOR(4.9) AS floor_pos
      FROM dual
    ;
    ```
    Ergebnis: `4`.

### `L054` — Numeric Practice Clinic auf `SCOTT.EMP`
- **Lernziel**: Du wendest alle numerischen Funktionen in praxisnahen Berechnungen an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L054`](https://chatelao.github.io/sql-schulung/#curriculum/L054)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ROUND(156.78, -2) AS rounded
       , TRUNC(156.78, -2) AS truncated
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne für `SCOTT.EMP` das auf volle Hunderter abgeschnittene Gehalt (`TRUNC`) und den Restbetrag (`MOD`):
  ```sql
  SELECT ename
       , sal
       , XXX(sal, -2) AS sal_hundreds
       , XXX(sal, 100) AS remainder
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
         , TRUNC(sal, -2) AS sal_hundreds
         , MOD(sal, 100) AS remainder
      FROM scott.emp
    ;
    ```

---

## Mit Datumsangaben arbeiten (`L055`–`L060`)

### `L055` — Wie Oracle `DATE` & `SYSDATE` speichert
- **Lernziel**: Du weißt, dass `DATE` in Oracle immer auch Uhrzeit (Stunde, Minute, Sekunde) enthält. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L055`](https://chatelao.github.io/sql-schulung/#curriculum/L055) · [SQL Ref: SYSDATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html)
- **Beispiel (Copy-Paste ausführbar — macht auch Stunde/Minute/Sekunde sichtbar)**:
  ```sql
  SELECT ename
       , TO_CHAR(hiredate, 'YYYY-MM-DD HH24:MI:SS') AS full_hiredate
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Zeige das aktuelle Systemdatum inklusive Uhrzeit an, um zu beweisen, dass `SYSDATE` eine Uhrzeit enthält:
  ```sql
  SELECT TO_CHAR(XXX, 'YYYY-MM-DD HH24:MI:SS') AS now_full
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_CHAR(SYSDATE, 'YYYY-MM-DD HH24:MI:SS') AS now_full
      FROM dual
    ;
    ```
    Ohne explizites Format versteckt `NLS_DATE_FORMAT` (oft `DD-MON-RR`) den Zeitanteil — gespeichert wird er in Oracle `DATE` immer!

### `L056` — Date Arithmetic (`+` / `-` Tage)
- **Lernziel**: Du addierst Tage zu einem Datum und berechnest Tagesdifferenzen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L056`](https://chatelao.github.io/sql-schulung/#curriculum/L056)
- **Beispiel (Copy-Paste ausführbar — liefert Datum in 7 Tagen & Diensttage)**:
  ```sql
  SELECT ename
       , hiredate + 7 AS week_later
       , TRUNC(SYSDATE - hiredate) AS days_employed
    FROM scott.emp
  ;
  ```
  *(Hinweis: Zwei Daten addieren `d1 + d2` ist verboten → `ORA-00975`!)*
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Addiere genau **12 Stunden** (`0.5` oder `12/24`) zu `SYSDATE`:
  ```sql
  SELECT TO_CHAR(SYSDATE + XXX, 'YYYY-MM-DD HH24:MI') AS plus_12h
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_CHAR(SYSDATE + 0.5, 'YYYY-MM-DD HH24:MI') AS plus_12h
      FROM dual
    ;
    ```
    In Oracle Date Arithmetic entspricht `1` genau einem Tag (24 Stunden), `0.5` einem halben Tag.

### `L057a` — Monatsabstände berechnen mit `MONTHS_BETWEEN`
- **Lernziel**: Du berechnest exakte Monatsabstände zwischen zwei Daten mit `MONTHS_BETWEEN(neu, alt)`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L057`](https://chatelao.github.io/sql-schulung/#curriculum/L057) · [SQL Ref: MONTHS_BETWEEN](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MONTHS_BETWEEN.html)
- **Beispiel (Copy-Paste ausführbar — liefert `11`)**:
  ```sql
  SELECT MONTHS_BETWEEN(DATE '1981-11-17', DATE '1980-12-17') AS months_diff
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne die vollen Monate zwischen `SYSDATE` und `hiredate` in `scott.emp`:
  ```sql
  SELECT ename
       , TRUNC(XXX(SYSDATE, hiredate)) AS full_months
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , TRUNC(MONTHS_BETWEEN(SYSDATE, hiredate)) AS full_months
      FROM scott.emp
    ;
    ```
    `MONTHS_BETWEEN(neu, alt)` liefert positive Monate, wenn das erste Argument neuer ist.

### `L057b` — Kalendermonate addieren mit `ADD_MONTHS`
- **Lernziel**: Du addierst oder subtrahierst Kalendermonate inklusive Monatsende-Anpassung mit `ADD_MONTHS`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L057`](https://chatelao.github.io/sql-schulung/#curriculum/L057) · [SQL Ref: ADD_MONTHS](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ADD_MONTHS.html)
- **Beispiel (Copy-Paste ausführbar — liefert `2024-02-29` im Schaltjahr!)**:
  ```sql
  SELECT ADD_MONTHS(DATE '2024-01-31', 1) AS next_month_end
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Addiere genau **6 Monate** Probezeit auf `hiredate` in `scott.emp`:
  ```sql
  SELECT ename
       , hiredate
       , XXX(hiredate, 6) AS after_6m
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , hiredate
         , ADD_MONTHS(hiredate, 6) AS after_6m
      FROM scott.emp
    ;
    ```

### `L058a` — Nächsten Wochentag finden mit `NEXT_DAY`
- **Lernziel**: Du ermittelst das Datum des nächsten angegebenen Wochentags mit `NEXT_DAY`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L058`](https://chatelao.github.io/sql-schulung/#curriculum/L058) · [SQL Ref: NEXT_DAY](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NEXT_DAY.html)
- **Beispiel (Copy-Paste ausführbar — liefert `2026-11-20`, sprachabhängig nach `NLS_DATE_LANGUAGE`)**:
  ```sql
  SELECT NEXT_DAY(DATE '2026-11-19', 'FRIDAY') AS next_fri
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Bestimme den nächsten Montag (`'MONDAY'`) nach `SYSDATE`:
  ```sql
  SELECT XXX(SYSDATE, 'MONDAY') AS next_mon
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT NEXT_DAY(SYSDATE, 'MONDAY') AS next_mon
      FROM dual
    ;
    ```
    Liefert immer ein Datum *streng nach* dem Ausgangsdatum (selbst wenn heute Montag ist → +7 Tage).

### `L058b` — Monatsende bestimmen mit `LAST_DAY`
- **Lernziel**: Du ermittelst den letzten Kalendertag eines Monats mit `LAST_DAY`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L058`](https://chatelao.github.io/sql-schulung/#curriculum/L058) · [SQL Ref: LAST_DAY](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LAST_DAY.html)
- **Beispiel (Copy-Paste ausführbar — liefert `2026-02-28`)**:
  ```sql
  SELECT LAST_DAY(DATE '2026-02-10') AS month_end
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Bestimme den letzten Tag des aktuellen Monats:
  ```sql
  SELECT XXX(SYSDATE) AS curr_month_end
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT LAST_DAY(SYSDATE) AS curr_month_end
      FROM dual
    ;
    ```

### `L059a` — Datumsangaben runden mit `ROUND(date, fmt)`
- **Lernziel**: Du rundest Datumsangaben mit `ROUND(date, 'MONTH')` / `'YEAR'` auf den nächstgelegenen Monats- oder Jahresanfang. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L059`](https://chatelao.github.io/sql-schulung/#curriculum/L059) · [SQL Ref: ROUND (date)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ROUND-date.html)
- **Beispiel (Copy-Paste ausführbar — ab Tag 16 / Monat 7 wird aufgerundet → `1981-08-01` & `1982-01-01`)**:
  ```sql
  SELECT ROUND(DATE '1981-07-16', 'MONTH') AS r_mon
       , ROUND(DATE '1981-07-01', 'YEAR') AS r_year
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Runde `DATE '2026-05-19'` auf Monatsanfang (`'MM'` → `2026-06-01`, da der 19. in der zweiten Monatshälfte liegt):
  ```sql
  SELECT XXX(DATE '2026-05-19', 'MM') AS rounded_month
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ROUND(DATE '2026-05-19', 'MM') AS rounded_month
      FROM dual
    ;
    ```
    Ergebnis: `2026-06-01`.

### `L059b` — Datumsangaben kappen mit `TRUNC(date, fmt)`
- **Lernziel**: Du setzt Datumsangaben mit `TRUNC(date, fmt)` immer auf den Beginn von Monat, Jahr oder Tag zurück (ohne aufzurunden). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L059`](https://chatelao.github.io/sql-schulung/#curriculum/L059) · [SQL Ref: TRUNC (date)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TRUNC-date.html)
- **Beispiel (Copy-Paste ausführbar — liefert `2026-05-01` und `2026-01-01`)**:
  ```sql
  SELECT TRUNC(DATE '2026-05-19', 'MM') AS month_start
       , TRUNC(DATE '2026-05-19', 'YYYY') AS year_start
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Kapp die Uhrzeit von `SYSDATE` sauber auf Mitternacht (`00:00:00`) ab (Format `'DD'` oder ohne 2. Argument):
  ```sql
  SELECT TO_CHAR(XXX(SYSDATE, 'DD'), 'YYYY-MM-DD HH24:MI:SS') AS midnight
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_CHAR(TRUNC(SYSDATE, 'DD'), 'YYYY-MM-DD HH24:MI:SS') AS midnight
      FROM dual
    ;
    ```
    Liefert das heutige Datum mit `00:00:00`.

### `L060` — Date-Calculations-Lab auf `SCOTT.EMP` & `HR.EMPLOYEES`
- **Lernziel**: Du kombinierst Datumsfunktionen für reale HR-Fragestellungen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L060`](https://chatelao.github.io/sql-schulung/#curriculum/L060)
- **Beispiel (Copy-Paste ausführbar — Probezeitende & erster Zahltag in `SCOTT.EMP`)**:
  ```sql
  SELECT ename
       , hiredate
       , ADD_MONTHS(hiredate, 6) AS probation_end
       , LAST_DAY(hiredate) AS first_payday
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Liste alle Mitarbeiter in `HR.EMPLOYEES` auf, die exakt am `1.` eines Monats eingestellt wurden (`TRUNC(hire_date, 'MONTH') = hire_date`):
  ```sql
  SELECT employee_id
       , last_name
       , hire_date
    FROM hr.employees
   WHERE XXX(hire_date, 'MONTH') = hire_date
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT employee_id
         , last_name
         , hire_date
      FROM hr.employees
     WHERE TRUNC(hire_date, 'MONTH') = hire_date
    ;
    ```

---

## Conversion Functions (`L061`–`L064`)

### `L061` — Implicit vs. Explicit Type Conversion
- **Lernziel**: Du vermeidest fragile implizite Typumwandlungen und nutzt explizit `TO_CHAR`, `TO_DATE`, `TO_NUMBER`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L061`](https://chatelao.github.io/sql-schulung/#curriculum/L061) · [Format-Model-Referenz](../cheatsheets/functions-reference.md#date-format-models-to_char-to_date)
- **Beispiel (Explizit & portabel unabhängig von `NLS_DATE_FORMAT`)**:
  ```sql
  SELECT ename
       , hiredate
    FROM scott.emp
   WHERE hiredate = DATE '1980-12-17'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ersetze den fragilen String `'17-DEC-80'` durch ein portables `TO_DATE(..., 'DD-MON-YYYY', 'NLS_DATE_LANGUAGE=ENGLISH')` oder ANSI `DATE 'YYYY-MM-DD'`:
  ```sql
  SELECT ename
       , hiredate
    FROM scott.emp
   WHERE hiredate = DATE 'XXX'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , hiredate
      FROM scott.emp
     WHERE hiredate = DATE '1980-12-17'
    ;
    ```
    Implizite Konvertierung hängt von `NLS_DATE_FORMAT` und `NLS_DATE_LANGUAGE` der jeweiligen Session ab. Explizites `DATE '1980-12-17'` oder `TO_DATE(...)` läuft überall gleich (`SMITH`).

### `L062` — `TO_CHAR` mit Dates & `fm` Fill Mode
- **Lernziel**: Du formatierst Datumsangaben lesbar und entfernst überflüssige Leerzeichen mit `fm`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L062`](https://chatelao.github.io/sql-schulung/#curriculum/L062) · [SQL Ref: TO_CHAR (datetime)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_CHAR-datetime.html)
- **Beispiel (Copy-Paste ausführbar — ohne `fm`: `'17 December  1980'`, mit `fm`: `'17 December 1980'`)**:
  ```sql
  SELECT ename
       , TO_CHAR(hiredate, 'fmDD Month YYYY') AS hired
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze das Fill-Mode-Präfix `fm` in das Formatmodell ein, damit überflüssige Leerzeichen und führende Nullen entfernt werden:
  ```sql
  SELECT TO_CHAR(SYSDATE, 'XXXDay, DD. Month YYYY') AS formatted_today
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_CHAR(SYSDATE, 'fmDay, DD. Month YYYY') AS formatted_today
      FROM dual
    ;
    ```
    `fm` (Fill Mode) entfernt führende Nullen bei Zahlen (`DD` → `5` statt `05`) und überflüssige Leerzeichen nach Monats-/Wochentagsnamen.

### `L063a` — Zahlen formatieren mit `TO_CHAR(number, fmt)`
- **Lernziel**: Du formatierst Währungsbeträge und Dezimalstellen mit `TO_CHAR` und kennst den Überlauf `#######`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L063`](https://chatelao.github.io/sql-schulung/#curriculum/L063) · [SQL Ref: TO_CHAR (number)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_CHAR-number.html)
- **Beispiel (Copy-Paste ausführbar — liefert z. B. `'$1,600.00'`)**:
  ```sql
  SELECT ename
       , TO_CHAR(sal, '$99,999.00') AS sal_fmt
    FROM scott.emp
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    Ist die Zahl größer als die Maske (`TO_CHAR(12500, '$9,999')`), gibt Oracle **`#######`** aus!

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Formatiere `sal` aus `scott.emp` mit Tausendertrennzeichen und zwei Nachkommastellen:
  ```sql
  SELECT ename
       , XXX(sal, '99,990.00') AS sal_fmt
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , TO_CHAR(sal, '99,990.00') AS sal_fmt
      FROM scott.emp
    ;
    ```
    `0` erzwingt führende/nachgestellte Nullen (`800.00`), `9` unterdrückt führende Nullen.

### `L063b` — Formatierte Strings in Zahlen wandeln (`TO_NUMBER`)
- **Lernziel**: Du wandelst formatierte Währungs- oder Zahlenstrings mithilfe einer Formatmaske über `TO_NUMBER` zurück in rechenbare Zahlen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L063`](https://chatelao.github.io/sql-schulung/#curriculum/L063) · [SQL Ref: TO_NUMBER](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_NUMBER.html)
- **Beispiel (Copy-Paste ausführbar — liefert `1600`)**:
  ```sql
  SELECT TO_NUMBER('$1,600.00', '$99,999.00') AS num_val
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Wandle `'$2,500.50'` mit der passenden Maske in eine echte Zahl um und addiere `100`:
  ```sql
  SELECT XXX('$2,500.50', '$99,999.00') + 100 AS total_num
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_NUMBER('$2,500.50', '$99,999.00') + 100 AS total_num
      FROM dual
    ;
    ```
    Liefert `2600.5`.

### `L064` — `TO_DATE`, `RR` vs. `YY` & `fx` Exact Match
- **Lernziel**: Du wendest die `RR`-Jahrhundertregel und den `fx`-Modifier fehlerfrei an. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L064`](https://chatelao.github.io/sql-schulung/#curriculum/L064) · [SQL Ref: TO_DATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_DATE.html)

| Aktuelles Jahr | Angegebenes 2-stelliges Jahr | `YY` Ergebnis | `RR` Ergebnis |
| :---: | :---: | :---: | :---: |
| `2026` (`00–49`) | `15` (`00–49`) | `2015` | `2015` |
| `2026` (`00–49`) | `85` (`50–99`) | **`2085`** | **`1985`** |

- **Beispiel (Copy-Paste ausführbar — zeigt `1995` vs. `2095`!)**:
  ```sql
  SELECT TO_CHAR(TO_DATE('15-JAN-95', 'DD-MON-RR', 'NLS_DATE_LANGUAGE=ENGLISH'), 'YYYY-MM-DD') AS with_rr
       , TO_CHAR(TO_DATE('15-JAN-95', 'DD-MON-YY', 'NLS_DATE_LANGUAGE=ENGLISH'), 'YYYY-MM-DD') AS with_yy
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Wandle `'2026-12-06'` exakt mit dem `fx`-Modifier um (`fxYYYY-MM-DD`):
  ```sql
  SELECT TO_DATE('2026-12-06', 'XXX') AS exact_date
    FROM dual
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_DATE('2026-12-06', 'fxYYYY-MM-DD') AS exact_date
      FROM dual
    ;
    ```
    `RR` liefert für `'95'` im Jahr 2026 **1995**, während `YY` **2095** liefert! Mit `fx` erzwingst du exakte Formatübereinstimmung.

---

## Null-Handling & Conditional Expressions (`L065a`–`L068`)

### `L065a` — `NULL` ersetzen mit `NVL` (inkl. Datentyp-Falle!)
- **Lernziel**: Du ersetzt `NULL`-Werte typsicher mit `NVL(expr1, expr2)` und vermeidest `ORA-01722`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L065`](https://chatelao.github.io/sql-schulung/#curriculum/L065) · [SQL Ref: NVL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html)
- **Beispiel 1 (Numerisch — Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , sal + NVL(comm, 0) AS total_pay
    FROM scott.emp
  ;
  ```
- **Beispiel 2 (Text-Ersatz — `TO_CHAR(comm)` verhindert `ORA-01722`!)**:
  ```sql
  SELECT ename
       , NVL(TO_CHAR(comm), 'No Comm') AS comm_label
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Repariere den Fehler `NVL(comm, 'keine')` (`ORA-01722: invalid number`), indem du `comm` vorab mit `TO_CHAR` umwandelst:
  ```sql
  SELECT ename
       , NVL(XXX(comm), 'keine') AS comm_text
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , NVL(TO_CHAR(comm), 'keine') AS comm_text
      FROM scott.emp
    ;
    ```
    Das erste Argument (`comm`) ist `NUMBER`; ohne `TO_CHAR` versucht Oracle `'keine'` in eine Zahl umzuwandeln (`ORA-01722`).

### `L065b` — `NULL` vs. Nicht-`NULL` verzweigen mit `NVL2`
- **Lernziel**: Du unterscheidest Werte und `NULL` mit der 3-Argument-Funktion `NVL2(expr1, wenn_nicht_null, wenn_null)`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L065`](https://chatelao.github.io/sql-schulung/#curriculum/L065) · [SQL Ref: NVL2](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL2.html)
- **Beispiel (Copy-Paste ausführbar — im Gegensatz zu `NVL` muss Arg 1 *nicht* denselben Typ wie Arg 2 & 3 haben!)**:
  ```sql
  SELECT ename
       , NVL2(comm, 'Has Comm', 'No Comm') AS comm_status
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Berechne mit `NVL2` auf `scott.emp` das Gesamtpaket (`sal + comm`, falls `comm` vorhanden ist, sonst nur `sal`):
  ```sql
  SELECT ename
       , XXX(comm, sal + comm, sal) AS einkommen
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , NVL2(comm, sal + comm, sal) AS einkommen
      FROM scott.emp
    ;
    ```
    `NVL2(comm, sal + comm, sal)` liefert bei `SMITH` `800`, bei `ALLEN` `1900` und bei `TURNER` `1500`.

### `L066a` — Gleichheit in `NULL` verwandeln mit `NULLIF`
- **Lernziel**: Du nutzt `NULLIF(expr1, expr2)`, um identische Werte gezielt auf `NULL` zu setzen (z. B. Schutz vor Division durch Null). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L066`](https://chatelao.github.io/sql-schulung/#curriculum/L066) · [SQL Ref: NULLIF](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NULLIF.html)
- **Beispiel (Copy-Paste ausführbar — liefert `NULL` bei Gleichheit, sonst `expr1`)**:
  ```sql
  SELECT NULLIF(100, 100) AS equal_to_null
       , NULLIF(100, 200) AS diff_keeps_first
    FROM dual
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Prüfe in `hr.employees`, ob `LENGTH(first_name)` und `LENGTH(last_name)` gleich lang sind (`NULL`, wenn gleich, sonst Länge des Vornamens):
  ```sql
  SELECT first_name
       , last_name
       , XXX(LENGTH(first_name), LENGTH(last_name)) AS len_check
    FROM hr.employees
   FETCH FIRST 10 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT first_name
         , last_name
         , NULLIF(LENGTH(first_name), LENGTH(last_name)) AS len_check
      FROM hr.employees
     FETCH FIRST 10 ROWS ONLY
    ;
    ```

### `L066b` — Ersten Nicht-`NULL`-Wert finden mit `COALESCE`
- **Lernziel**: Du nutzt `COALESCE(e1, e2, ..., en)` als ANSI-Short-Circuit-Kette. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L066`](https://chatelao.github.io/sql-schulung/#curriculum/L066) · [SQL Ref: COALESCE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COALESCE.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , COALESCE(comm, sal, 0) AS first_non_null
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Liefere in `hr.employees` als Bonus-Basis den ersten Nicht-`NULL`-Wert aus `commission_pct * salary`, `salary` oder `0`:
  ```sql
  SELECT last_name
       , XXX(commission_pct * salary, salary, 0) AS fallback_val
    FROM hr.employees
   FETCH FIRST 10 ROWS ONLY
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT last_name
         , COALESCE(commission_pct * salary, salary, 0) AS fallback_val
      FROM hr.employees
     FETCH FIRST 10 ROWS ONLY
    ;
    ```
    `COALESCE` wertet von links nach rechts per Short-Circuit aus (alle Argumente müssen typkompatibel sein).

### `L067` — `CASE` Expressions (Simple vs. Searched)
- **Lernziel**: Du formulierst bedingte Logik mit ANSI-`CASE` lesbar und typsicher. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L067`](https://chatelao.github.io/sql-schulung/#curriculum/L067) · [SQL Ref: CASE Expressions](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CASE-Expressions.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , job
       , sal
       , CASE job WHEN 'ANALYST' THEN sal * 1.10 WHEN 'SALESMAN' THEN sal * 1.05 ELSE sal END AS revised_sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Klassifiziere Gehälter in `scott.emp` als `'Hoch'` (`>= 3000`), `'Mittel'` (`>= 1500`) oder `'Basis'`:
  ```sql
  SELECT ename
       , CASE XXX sal >= 3000 XXX 'Hoch' WHEN sal >= 1500 THEN 'Mittel' XXX 'Basis' END AS sal_tier
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , CASE WHEN sal >= 3000 THEN 'Hoch' WHEN sal >= 1500 THEN 'Mittel' ELSE 'Basis' END AS sal_tier
      FROM scott.emp
    ;
    ```
    Ohne `ELSE` liefert `CASE` bei fehlendem Match `NULL`.

### `L068` — `DECODE` & der `NULL = NULL`-Unterschied
- **Lernziel**: Du erkennst den Unterschied zwischen `DECODE` und `CASE` beim Prüfen auf `NULL`. *(Bloom: Analysieren)*
- **Studio-Link**: [Tracker `L068`](https://chatelao.github.io/sql-schulung/#curriculum/L068) · [SQL Ref: DECODE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DECODE.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  SELECT ename
       , DECODE(comm, NULL, 'None', 0, 'Zero', 'Paid') AS comm_type
    FROM scott.emp
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `DECODE` wertet `NULL` gleich `NULL` als **Treffer**! Ein einfaches `CASE comm WHEN NULL THEN ...` greift dagegen **niemals** (nur `CASE WHEN comm IS NULL THEN ...` funktioniert).

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Vergleiche `DECODE` und Simple `CASE`: Ersetze `XXX` durch `DECODE`, damit für `comm = NULL` tatsächlich `'Leer'` zurückgegeben wird:
  ```sql
  SELECT ename
       , XXX(comm, NULL, 'Leer', 'Vorhanden') AS decode_check
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , DECODE(comm, NULL, 'Leer', 'Vorhanden') AS decode_check
      FROM scott.emp
    ;
    ```
    `DECODE` behandelt zwei `NULL`-Werte als **gleich** und liefert `'Leer'`! Simple `CASE comm WHEN NULL ...` prüft `comm = NULL` (ergibt `UNKNOWN`) und springt ins `ELSE` (`'Vorhanden'`).

---

### Visuelle Orientierung: 1-based Indexing, Zwiebelprinzip & Konvertierung

```mermaid
flowchart LR
    I1["Pos 1: 'O'"] --- I2["Pos 2: 'R'"] --- I3["Pos 3: 'A'"] --- I4["Pos 4: 'C'"] --- I5["Pos 5: 'L'"] --- I6["Pos 6: 'E'"]
```
*Alt-Text: 1-basierte Zeichenindizes in Oracle SQL am Beispiel 'ORACLE': Position 1 ist O, Position 6 ist E.*

```mermaid
flowchart LR
    In["1. Innen: INSTR(email, '@')"] --> Mid["2. Mitte: SUBSTR(email, Pos + 1)"]
    Mid --> Out["3. Aussen: UPPER(...)"]
```
*Alt-Text: Auswertung verschachtelter Funktionen von innen nach aussen (Zwiebelprinzip).*

```mermaid
flowchart TD
    V["Wert"] -->|TO_CHAR| C["VARCHAR2 (Formatmodell z. B. 'YYYY-MM-DD')"]
    S["String"] -->|TO_DATE / TO_NUMBER| N["DATE / NUMBER"]
    C -->|NVL / CASE| E["Typkompatible Rückgabe sicherstellen!"]
```
*Alt-Text: Explizite Konvertierung mit TO_CHAR, TO_DATE, TO_NUMBER und Typkompatibilität bei NVL/CASE.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** Welche Query wirft `ORA-01722` und warum? (A) `NVL(TO_CHAR(comm), 'N/A')` (B) `NVL(comm, 'N/A')`. *(Lösung: B — `comm` ist `NUMBER`, `'N/A'` lässt sich nicht implizit in eine Zahl wandeln.)*
- **Basis:** `UPPER(ename)`, `LENGTH(ename)` und `SUBSTR(ename, 1, 3)` auf `scott.emp`.
- **Plus:** Berechne das Eintrittsjahr mit `EXTRACT(YEAR FROM hiredate)` und formatiere `sal` mit `TO_CHAR(..., '99,990.00')`.
- **Challenge (Advanced-Ausblick):** Extrahiere E-Mail-Domains per `REGEXP_SUBSTR` ([Modul 2](../advanced/modul-02-regex.md)).

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (String-Zwiebel):** Extrahiert aus `hr.employees.email` bzw. `scott.emp.ename` per verschachteltem `SUBSTR`/`INSTR` Initialen und Domain-Teile. Der Navigator liest die Funktionsaufrufe **von innen nach aussen** laut vor.
2. **Paaraufgabe B (Datums- und `CASE`-Check):** Berechnet die Betriebszugehörigkeit in vollen Jahren (`MONTHS_BETWEEN`) und ordnet via `CASE` Stufen (`Junior`, `Senior`, `Veteran`) zu — inkl. `NVL` für `commission_pct`.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Wähle eine unsaubere Text- oder Datumsspalte aus deinen Firmendaten (z. B. Produktcodes, Kostenstellen, Datumsstrings) und schreibe eine Bereinigungs-Query mit `TRIM`, `UPPER`, `SUBSTR`/`INSTR` oder `TO_DATE` + `CASE`.
