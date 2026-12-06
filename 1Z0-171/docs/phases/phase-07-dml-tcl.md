# Phase 7: Data Manipulation (DML) & Transactions (`L123`–`L138`)

**Exam Domain**: Domain 7 (*Managing Tables with DML*, 5 %)  
**Verwendete Schemas**: Persönliche beschreibbare Kopien von `SCOTT` (`my_dept`, `my_emp`)  
**Interactive Studio**: [Phase 7 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-7) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-7) · [Flashcards D7](https://chatelao.github.io/sql-schulung/#flashcards/D7)

---

## `INSERT`, `UPDATE`, `DELETE` Grundlagen (`L123`–`L126`)

### `L123` — Deine beschreibbare Sandbox einrichten (`my_emp` & `my_dept`)
- **Lernziel**: Du legst eigene schreibbare Tabellenkopien an, um DML gefahrlos zu üben. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L123`](https://chatelao.github.io/sql-schulung/#curriculum/L123) · [SQL Ref: CREATE TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CREATE-TABLE.html)
- **Setup Schritt 1 (`my_dept` anlegen — Copy-Paste ausführbar)**:
  ```sql
  CREATE TABLE my_dept AS
  SELECT *
    FROM scott.dept
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Erstelle analog deine schreibbare Sandbox-Kopie `my_emp` von `scott.emp`:
  ```sql
  CREATE TABLE my_emp XXX
  SELECT *
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE my_emp AS
    SELECT *
      FROM scott.emp
    ;
    ```
    Achtung: `CTAS` (`CREATE TABLE ... AS SELECT`) führt ein implizites `COMMIT` aus!

### `L124` — `INSERT INTO ... VALUES` (Explizites & implizites `NULL`, `DEFAULT`)
- **Lernziel**: Du fügst neue Zeilen mit expliziten Spaltenlisten und `NULL`/`DEFAULT`-Werten ein. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L124`](https://chatelao.github.io/sql-schulung/#curriculum/L124) · [SQL Ref: INSERT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html)
- **Beispiel 1 (Alle Spalten explizit)**:
  ```sql
  INSERT INTO my_dept (deptno, dname, loc)
  VALUES (50, 'ENGINEERING', 'BERLIN')
  ;
  ```
- **Beispiel 2 (Ohne `loc` → `loc` wird implizit `NULL`)**:
  ```sql
  INSERT INTO my_dept (deptno, dname)
  VALUES (60, 'DESIGN')
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Füge einen neuen Mitarbeiter (`empno = 9001`, `ename = 'MUSTER'`, `sal = 2500`, `deptno = 10`) in `my_emp` ein:
  ```sql
  INSERT INTO my_emp (empno, ename, sal, deptno)
  XXX (9001, 'MUSTER', 2500, 10)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    INSERT INTO my_emp (empno, ename, sal, deptno)
    VALUES (9001, 'MUSTER', 2500, 10)
    ;
    ```
    Nicht genannte Spalten erhalten `NULL` (oder ihren `DEFAULT`-Wert).

### `L125` — `UPDATE` Statements & `WHERE`-Sicherheitsgewohnheiten
- **Lernziel**: Du änderst Datensätze gezielt und prüfst den Filter vorab mit `SELECT`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L125`](https://chatelao.github.io/sql-schulung/#curriculum/L125) · [SQL Ref: UPDATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/UPDATE.html)
- **Praxisregel**: Teste die `WHERE`-Bedingung immer zuerst mit `SELECT`, bevor du `UPDATE` ausführst! Ohne `WHERE` werden **alle** Zeilen geändert.
- **Beispiel (Schritt 1: Zielzeilen vorab prüfen)**:
  ```sql
  SELECT empno
       , ename
       , sal
    FROM my_emp
   WHERE deptno = 20
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Erhöhe das Gehalt in `my_emp` ausschließlich für `deptno = 20` um `10 %` (Multiplikator `1.10`):
  ```sql
  UPDATE my_emp
     SET sal = sal * XXX
   WHERE deptno = XXX
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    UPDATE my_emp
       SET sal = sal * 1.10
     WHERE deptno = 20
    ;
    ```
    Schutzregel: Immer zuerst mit `SELECT` testen, erst danach `UPDATE` ausführen (und im Notfall `ROLLBACK;`).

### `L126` — `DELETE` vs. Referential Integrity Errors (`ORA-02292`)
- **Lernziel**: Du löschst Zeilen sicher und verstehst `ORA-02292` bei Foreign-Key-Beziehungen. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L126`](https://chatelao.github.io/sql-schulung/#curriculum/L126) · [SQL Ref: DELETE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DELETE.html)
- **Exam Trap**: Das Löschen einer Parent Row in `DEPT` (z. B. `deptno = 10`), solange noch Child Rows in `EMP` existieren, wirft `ORA-02292: integrity constraint violated - child record found`. *(Hinweis: `my_dept`/`my_emp` aus `CTAS` haben noch keinen FK; in Phase 8 baust du diesen explizit ein.)*
- **Beispiel (Copy-Paste ausführbar — Testzeile `9001` aus `L124` wieder löschen)**:
  ```sql
  DELETE FROM my_emp
   WHERE empno = 9001
  ;
  ```
- **Selbstlern-Aufgabe**: Warum scheitert `DELETE FROM scott.dept WHERE deptno = 10;` mit `ORA-02292`, wenn ein Foreign Key aus `scott.emp` existiert?

??? success "Musterlösung & Erklärung"
    `ORA-02292` (*integrity constraint violated - child record found*): Solange noch Mitarbeitende auf `deptno = 10` verweisen, verhindert Oracle ohne `ON DELETE CASCADE`/`SET NULL` das Löschen.

---

## Subquery-gestütztes & Correlated DML (`L127`–`L128b`)

### `L127` — `INSERT INTO ... SELECT`
- **Lernziel**: Du überträgst Zeilen aus einer Abfrage direkt in eine Zieltabelle. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L127`](https://chatelao.github.io/sql-schulung/#curriculum/L127)
- **Beispiel (Copy-Paste ausführbar — lädt Abteilung `60` aus `hr.employees` in `my_emp`)**:
  ```sql
  INSERT INTO my_emp (empno, ename, job, sal, deptno)
  SELECT employee_id
       , UPPER(SUBSTR(last_name, 1, 10))
       , 'STAFF'
       , salary
       , 50
    FROM hr.employees
   WHERE department_id = 60
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Lege zuerst `high_earners` an und kopiere dann alle Zeilen aus `scott.emp` mit `sal >= 3000`:
  ```sql
  CREATE TABLE high_earners (
      empno NUMBER(4)
    , ename VARCHAR2(10)
    , sal   NUMBER(7,2)
  );
  ```
  ```sql
  INSERT INTO high_earners (empno, ename, sal)
  XXX empno
       , ename
       , sal
    FROM scott.emp
   WHERE sal >= 3000
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    INSERT INTO high_earners (empno, ename, sal)
    SELECT empno
         , ename
         , sal
      FROM scott.emp
     WHERE sal >= 3000
    ;
    ```
    Bei `INSERT INTO ... SELECT` wird **kein** `VALUES` geschrieben!

### `L128a` — Correlated `UPDATE`
- **Lernziel**: Du aktualisierst Zeilen in einer Tabelle dynamisch anhand von Werten derselben oder einer zweiten Tabelle. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L128`](https://chatelao.github.io/sql-schulung/#curriculum/L128) · [SQL Ref: UPDATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/UPDATE.html)
- **Beispiel (Copy-Paste ausführbar — setzt `CLERK`-Gehalt in `my_emp` auf das Abteilungsmaximum)**:
  ```sql
  UPDATE my_emp e
     SET sal = (SELECT MAX(sal) FROM my_emp m WHERE m.deptno = e.deptno)
   WHERE job = 'CLERK'
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze in `my_emp` das Gehalt von `SMITH` auf das Durchschnittsgehalt der `DEPT 10`:
  ```sql
  UPDATE my_emp
     SET sal = (SELECT XXX FROM scott.emp WHERE deptno = 10)
   WHERE ename = 'SMITH'
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    UPDATE my_emp
       SET sal = (SELECT AVG(sal) FROM scott.emp WHERE deptno = 10)
     WHERE ename = 'SMITH'
    ;
    ```
    Immer prüfen, dass die Subquery höchstens 1 Zeile liefert (`ORA-01427` sonst).

### `L128b` — Correlated `DELETE`
- **Lernziel**: Du löschst Zeilen gezielt über eine korrelierte `NOT EXISTS`- oder `EXISTS`-Bedingung. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L128`](https://chatelao.github.io/sql-schulung/#curriculum/L128) · [SQL Ref: DELETE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DELETE.html)
- **Beispiel (Copy-Paste ausführbar — entfernt leere Abteilungen aus `my_dept`)**:
  ```sql
  DELETE FROM my_dept d
   WHERE NOT EXISTS (SELECT 1 FROM my_emp e WHERE e.deptno = d.deptno)
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Lösche aus `my_emp` alle Zeilen, deren `empno` inzwischen nicht mehr in `scott.emp` existiert (z. B. zuvor ergänzte HR-Zeilen):
  ```sql
  DELETE FROM my_emp m
   WHERE XXX (SELECT 1 FROM scott.emp s WHERE s.empno = m.empno)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    DELETE FROM my_emp m
     WHERE NOT EXISTS (SELECT 1 FROM scott.emp s WHERE s.empno = m.empno)
    ;
    ```
    Korreliertes `NOT EXISTS` räumt gefahrlos alle fremden Testzeilen auf und lässt `scott.emp` völlig unberührt.

---

## Multi-Table `INSERT` & `MERGE` (`L129`–`L132`)

### `L129` — Unconditional `INSERT ALL`
- **Lernziel**: Du schreibst eine Quellzeile gleichzeitig in mehrere Zieltabellen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L129`](https://chatelao.github.io/sql-schulung/#curriculum/L129) · [SQL Ref: INSERT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html)
- **Vorbereitung (Zieltabellen anlegen — jeweils per Copy-Paste ausführbar)**:
  ```sql
  CREATE TABLE emp_audit (
      empno      NUMBER(4)
    , audit_date DATE
  );
  ```
- **Beispiel (Fügt je 5 Zeilen in `high_earners` UND `emp_audit` ein = 10 rows inserted)**:
  ```sql
  INSERT ALL
    INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
    INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
   WHERE sal >= 2500
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze beim zweiten `INTO`-Zweig das Schlüsselwort `INTO`, sodass alle Angestellten der `deptno = 10` in beide Tabellen geschrieben werden:
  ```sql
  INSERT ALL
    INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
    XXX emp_audit     (empno, audit_date) VALUES (empno, SYSDATE)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
   WHERE deptno = 10
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    INSERT ALL
      INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
      INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
    SELECT empno
         , ename
         , sal
      FROM scott.emp
     WHERE deptno = 10
    ;
    ```

### `L130a` — Conditional `INSERT ALL`
- **Lernziel**: Du verteilst Zeilen mit bedingtem `INSERT ALL`, sodass eine Zeile alle passenden Zieltabellen zugleich erreicht. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L130`](https://chatelao.github.io/sql-schulung/#curriculum/L130) · [SQL Ref: INSERT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html)
- **Regel**: `INSERT ALL` prüft **jede `WHEN`**-Klausel unabhängig — eine Zeile mit `sal = 5000` erfüllt sowohl `sal >= 3000` als auch `sal >= 1000` und landet in *beiden* Tabellen!
- **Beispiel (Copy-Paste ausführbar auf `high_earners` & `emp_audit`)**:
  ```sql
  INSERT ALL
    WHEN sal >= 3000 THEN INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
    WHEN sal >= 2000 THEN INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe**: Warum werden im Beispiel oben für `KING` (`sal = 5000`) Einträge in **beiden** Tabellen (`high_earners` und `emp_audit`) erzeugt?

??? success "Musterlösung & Erklärung"
    `INSERT ALL` wertet **alle** `WHEN`-Bedingungen unabhängig aus und bricht nach dem ersten Treffer *nicht* ab (`5000 >= 3000` und `5000 >= 2000` sind beide wahr).

### `L130b` — Conditional `INSERT FIRST`
- **Lernziel**: Du trennst Datenströme exklusiv mit `INSERT FIRST` (Stopp beim ersten passenden `WHEN`). *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L130`](https://chatelao.github.io/sql-schulung/#curriculum/L130) · [SQL Ref: INSERT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/INSERT.html)
- **Regel**: `INSERT FIRST` stoppt beim **ersten zutreffenden `WHEN`** (optional mit `ELSE`).
- **Beispiel (Copy-Paste ausführbar — Personen mit `sal >= 3000` gehen *nur* in `high_earners`, übrige `>= 2000` *nur* in `emp_audit`)**:
  ```sql
  INSERT FIRST
    WHEN sal >= 3000 THEN INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
    WHEN sal >= 2000 THEN INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
  ;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Ergänze das Schlüsselwort für den Ersttreffer-Stopp bei einem exklusiven `WHEN`/`ELSE`-Insert (nach Anlage der Tabellen `tier_top` und `tier_rest` in `L132`):
  ```sql
  INSERT XXX
    WHEN sal >= 3000 THEN INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
    ELSE                  INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    INSERT FIRST
      WHEN sal >= 3000 THEN INTO high_earners (empno, ename, sal) VALUES (empno, ename, sal)
      ELSE                  INTO emp_audit    (empno, audit_date) VALUES (empno, SYSDATE)
    SELECT empno
         , ename
         , sal
      FROM scott.emp
    ;
    ```
    `INSERT FIRST` füllt jede Quellzeile höchstens in **eine** Zieltabelle (3 Top-Verdiener in `high_earners`, die übrigen 11 in `emp_audit`).

### `L131` — Das `MERGE` Statement (Upsert)
- **Lernziel**: Du kombinierst `UPDATE`, `DELETE` und `INSERT` atomar in einem `MERGE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L131`](https://chatelao.github.io/sql-schulung/#curriculum/L131) · [SQL Ref: MERGE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/MERGE.html)
- **Beispiel (Copy-Paste ausführbar)**:
  ```sql
  MERGE INTO my_emp tgt
  USING scott.emp src ON (tgt.empno = src.empno)
   WHEN MATCHED THEN
        UPDATE SET tgt.sal = src.sal, tgt.comm = src.comm
        DELETE WHERE tgt.job = 'CLERK'
   WHEN NOT MATCHED THEN
        INSERT (empno, ename, job, sal, deptno)
        VALUES (src.empno, src.ename, src.job, src.sal, src.deptno)
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `DELETE WHERE` innerhalb eines `MERGE` löscht ausschließlich Zeilen, die in genau diesem `MERGE` **gematcht und aktualisiert** wurden (ausgewertet anhand ihrer *neuen* Werte nach dem `UPDATE`).

- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Vervollständige das `MERGE`-Statement (Update bei Match, sonst Insert):
  ```sql
  MERGE INTO my_emp t
  USING scott.emp s ON (t.empno = s.empno)
   WHEN XXX THEN UPDATE SET t.sal = s.sal
   WHEN XXX THEN INSERT (empno, ename, sal) VALUES (s.empno, s.ename, s.sal)
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    MERGE INTO my_emp t
    USING scott.emp s ON (t.empno = s.empno)
     WHEN MATCHED THEN UPDATE SET t.sal = s.sal
     WHEN NOT MATCHED THEN INSERT (empno, ename, sal) VALUES (s.empno, s.ename, s.sal)
    ;
    ```
    Achtung: `ON`-Spalten (`t.empno`) dürfen im `UPDATE SET` nicht verändert werden!

### `L132` — `MERGE` & Multi-Table Insert Lab
- **Lernziel**: Du wendest `INSERT FIRST` und `MERGE` selbstständig an. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L132`](https://chatelao.github.io/sql-schulung/#curriculum/L132)
- **Vorbereitung Schritt 1 (`tier_top` anlegen)**:
  ```sql
  CREATE TABLE tier_top (
      empno NUMBER(4)
    , ename VARCHAR2(10)
    , sal   NUMBER(7,2)
  );
  ```
- **Vorbereitung Schritt 2 (`tier_rest` anlegen)**:
  ```sql
  CREATE TABLE tier_rest (
      empno NUMBER(4)
    , ename VARCHAR2(10)
    , sal   NUMBER(7,2)
  );
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Verteile `SCOTT.EMP` per `INSERT FIRST`: `sal >= 3000` in `tier_top`, den Rest in `tier_rest` (erwartet: 3 in `tier_top`, 11 in `tier_rest`):
  ```sql
  INSERT FIRST
    WHEN sal >= XXX THEN INTO tier_top  VALUES (empno, ename, sal)
    ELSE                 INTO tier_rest VALUES (empno, ename, sal)
  SELECT empno
       , ename
       , sal
    FROM scott.emp
  ;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    INSERT FIRST
      WHEN sal >= 3000 THEN INTO tier_top  VALUES (empno, ename, sal)
      ELSE                  INTO tier_rest VALUES (empno, ename, sal)
    SELECT empno
         , ename
         , sal
      FROM scott.emp
    ;
    ```

---

## Transactions, Implicit Commits & Locking (`L133a`–`L138`)

### `L133a` — Änderungen dauerhaft festschreiben mit `COMMIT`
- **Lernziel**: Du schreibst offene DML-Transaktionen gezielt mit `COMMIT` dauerhaft fest. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L133`](https://chatelao.github.io/sql-schulung/#curriculum/L133) · [SQL Ref: COMMIT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COMMIT.html)
- **Beispiel Schritt 1 (Änderung in `my_emp` durchführen)**:
  ```sql
  UPDATE my_emp
     SET sal = 900
   WHERE empno = 7369
  ;
  ```
- **Beispiel Schritt 2 (Änderung für alle Sessions sichtbar speichern)**:
  ```sql
  COMMIT;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Welcher TCL-Befehl beendet die aktuelle Transaktion und schreibt alle offenen Änderungen endgültig in die Datenbank?
  ```sql
  XXX;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    COMMIT;
    ```
    Nach `COMMIT` gibt es keinen `ROLLBACK` mehr für diese Änderungen, und alle gesetzten Row Locks werden freigegeben.

### `L133b` — Komplette Transaktion verwerfen mit `ROLLBACK`
- **Lernziel**: Du machst sämtliche ungesicherten DML-Änderungen der aktuellen Transaktion vollständig mit `ROLLBACK` rückgängig. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L133`](https://chatelao.github.io/sql-schulung/#curriculum/L133) · [SQL Ref: ROLLBACK](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ROLLBACK.html)
- **Beispiel Schritt 1 (Test-Löschung in `my_emp`)**:
  ```sql
  DELETE FROM my_emp
   WHERE deptno = 30
  ;
  ```
- **Beispiel Schritt 2 (Löschung komplett rückgängig machen)**:
  ```sql
  ROLLBACK;
  ```
- **Selbstlern-Aufgabe (Ersetze `XXX`)**: Setze den Befehl ein, der alle offenen DML-Befehle seit dem letzten `COMMIT` verwirft:
  ```sql
  XXX;
  ```

??? success "Musterlösung & Erklärung"
    ```sql
    ROLLBACK;
    ```
    Alle ungesicherten `INSERT`, `UPDATE`, `DELETE` und `MERGE` werden verworfen und Locks freigegeben.

### `L133c` — Teiländerungen zurückrollen mit `SAVEPOINT` & `ROLLBACK TO`
- **Lernziel**: Du setzt Zwischenspeicherpunkte (`SAVEPOINT`) und rollst nur einen Teil einer Transaktion mit `ROLLBACK TO SAVEPOINT` zurück. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L133`](https://chatelao.github.io/sql-schulung/#curriculum/L133) · [SQL Ref: SAVEPOINT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SAVEPOINT.html)
- **Beispiel Schritt 1 (`UPDATE` ausführen)**:
  ```sql
  UPDATE my_emp
     SET sal = 9999
   WHERE empno = 7369
  ;
  ```
- **Beispiel Schritt 2 (`SAVEPOINT` setzen)**:
  ```sql
  SAVEPOINT sp_raise;
  ```
- **Beispiel Schritt 3 (`DELETE` testen & anschließend nur dieses `DELETE` zurücknehmen)**:
  ```sql
  DELETE FROM my_emp
   WHERE deptno = 30
  ;
  ```
- **Beispiel Schritt 4 (Zurückspulen auf `sp_raise` — das `UPDATE` bleibt uncommittet erhalten!)**:
  ```sql
  ROLLBACK TO SAVEPOINT sp_raise;
  ```
- **Selbstlern-Aufgabe**: Was ist der Zustand deiner Transaktion direkt nach `ROLLBACK TO SAVEPOINT sp_raise;` (vor einem `COMMIT`)?

??? success "Musterlösung & Erklärung"
    Das `DELETE` ist rückgängig gemacht, das `UPDATE` vor `sp_raise` bleibt **uncommitted** bestehen! Die Transaktion läuft also weiter bis `COMMIT` oder vollständigem `ROLLBACK`.

### `L134` — Implicit `COMMIT` & `ROLLBACK` Triggers
- **Lernziel**: Du weißt exakt, wann Oracle eine Transaktion automatisch festschreibt oder zurückrollt. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L134`](https://chatelao.github.io/sql-schulung/#curriculum/L134) · [SQL Ref: ROLLBACK](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ROLLBACK.html)
- **Auto-`COMMIT`**: Jedes DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`), jedes DCL (`GRANT`, `REVOKE`), reguläres `EXIT` aus `sqlplus`.
- **Auto-`ROLLBACK`**: Verbindungsabbruch, Session-Absturz, explizites `ROLLBACK`.
- **Beispiel (Copy-Paste — prüfe vor einem DDL immer offene Änderungen!)**:
  ```sql
  CREATE TABLE tx_demo_marker (
      id NUMBER
  );
  ```
  Dieses `CREATE TABLE` löst sowohl **vor** als auch **nach** der Ausführung ein implizites `COMMIT` aus!
- **Selbstlern-Aufgabe:** Nenne zwei Ereignisse, die ein **implizites `COMMIT`** auslösen.

??? success "Musterlösung & Erklärung"
    1. Jedes **DDL**-Statement (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`).
    2. Normales Beenden von `sqlplus`/`sqlcl` mit `EXIT` (Absturz führt dagegen zu implizitem `ROLLBACK`).

### `L135` — Read Consistency (Readers Never Block Writers)
- **Lernziel**: Du verstehst Oracles Undo-basiertes Snapshot-Modell für parallele Sessions. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L135`](https://chatelao.github.io/sql-schulung/#curriculum/L135)
- **Beispiel (Session 2 liest parallel aus `my_emp` — Copy-Paste ausführbar)**:
  ```sql
  SELECT empno
       , ename
       , sal
    FROM my_emp
   WHERE empno = 7369
  ;
  ```
- **Selbstlern-Aufgabe:** Session 1 führt `UPDATE my_emp SET sal = 9999 WHERE empno = 7369;` ohne `COMMIT` aus. Was sieht Session 2 bei `SELECT sal`?

??? success "Musterlösung & Erklärung"
    Session 2 sieht weiterhin den **alten Wert** (`800` bzw. den letzten committeten Wert) — Oracle garantiert *Read Consistency* („Readers never block writers“).

### `L136` — Row-Level Locking & `SELECT ... FOR UPDATE`
- **Lernziel**: Du weißt, dass Oracle nur geänderte Zeilen sperrt, und nutzt `FOR UPDATE [NOWAIT | WAIT n | SKIP LOCKED]`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L136`](https://chatelao.github.io/sql-schulung/#curriculum/L136) · [SQL Ref: SELECT (FOR UPDATE)](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html)
- **Beispiel (Copy-Paste ausführbar — sperrt Zeilen von `DEPT 10` exklusiv bis `COMMIT`/`ROLLBACK`)**:
  ```sql
  SELECT empno
       , ename
       , sal
    FROM my_emp
   WHERE deptno = 10
     FOR UPDATE NOWAIT
  ;
  ```
- **Selbstlern-Aufgabe:** Was passiert, wenn Session 2 dieselbe Query mit `FOR UPDATE NOWAIT` absetzt, solange Session 1 noch kein `COMMIT`/`ROLLBACK` ausgeführt hat?

??? success "Musterlösung & Erklärung"
    Es bricht in Session 2 **sofort mit `ORA-00054: resource busy and acquire with NOWAIT specified`** ab, statt endlos auf die Freigabe des Row Locks zu warten.

### `L137`–`L138` — Two-Session Concurrency Lab (Schritt-für-Schritt-Anleitung)
- **Lernziel**: Du beobachtest Read Consistency und Row Locking live zwischen zwei Sessions. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L137`](https://chatelao.github.io/sql-schulung/#curriculum/L137) · [Tracker `L138`](https://chatelao.github.io/sql-schulung/#curriculum/L138)
- **Durchführung** (*Variante A*: `sqlcl` + VS Code; *Variante B*: 2 Tabs in **OCI Always Free Database Actions**):

| Schritt | Session 1 (Writer) | Session 2 (Reader / zweiter Writer) | Beobachtung |
| :---: | :--- | :--- | :--- |
| **1** | `UPDATE my_emp SET sal = 9999 WHERE empno = 7369;` *(ohne COMMIT!)* | — | Row `7369` ist für andere Writer gesperrt |
| **2** | — | `SELECT sal FROM my_emp WHERE empno = 7369;` | Sieht noch den alten Wert (Read Consistency!) |
| **3** | — | `UPDATE my_emp SET sal = 1111 WHERE empno = 7369;` | **Blockiert / wartet**, bis Session 1 entscheidet |
| **4** | `COMMIT;` | *(läuft sofort weiter)* | Erst nach `COMMIT` wird Session 2 entsperrt |

- **Selbstlern-Aufgabe:** Führe das Two-Session-Drehbuch in zwei Tabs (oder im Hybrid-Paar) durch und beobachte, wann der Lock in Session 2 freigegeben wird.

??? success "Musterlösung & Erklärung"
    Session 2 hängt genau so lange, bis Session 1 `COMMIT` oder `ROLLBACK` ausführt — erst dann wird das `UPDATE` in Session 2 ausgeführt.

---

### Visuelle Orientierung: Transaktionen, Savepoints & Zwei-Session-Locking

```mermaid
flowchart LR
    DML["DML (INSERT/UPDATE/DELETE)"] --> SP["SAVEPOINT sp1"]
    SP --> DML2["Weiteres DML"]
    DML2 -->|ROLLBACK TO sp1| SP
    DML2 -->|COMMIT oder DDL| END["Dauerhaft gespeichert!"]
    DML2 -->|ROLLBACK| R0["Komplett verworfen"]
```
*Alt-Text: Transaktions-Lebenszyklus mit SAVEPOINT, ROLLBACK TO SAVEPOINT, ROLLBACK und COMMIT inklusive implizitem DDL-Commit.*

```mermaid
sequenceDiagram
    participant S1 as Session 1
    participant DB as Oracle DB
    participant S2 as Session 2
    S1->>DB: UPDATE emp SET sal = 9999 WHERE empno = 7369
    S2->>DB: SELECT sal FROM emp WHERE empno = 7369
    DB-->>S2: alter Wert (Read Consistency!)
    S2->>DB: UPDATE emp SET sal = 1111 WHERE empno = 7369
    Note over S2,DB: Session 2 wartet auf Row Lock!
    S1->>DB: COMMIT
    Note over S2,DB: Lock frei, Session 2 führt Update aus
```
*Alt-Text: Sequenzdiagramm zum Zwei-Session-Verhalten mit Read Consistency und Row-Level-Locking.*

```mermaid
flowchart TD
    M["MERGE INTO ziel USING quelle ON (Match)"] -->|WHEN MATCHED| U["UPDATE (optional DELETE WHERE ...)"]
    M -->|WHEN NOT MATCHED| I["INSERT neue Zeile"]
```
*Alt-Text: Verzweigungslogik von MERGE INTO für Upsert-Operationen.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Bewerten):** Nach `INSERT ...; SAVEPOINT sp1; UPDATE ...; CREATE TABLE tmp(x NUMBER); ROLLBACK TO sp1;` — was passiert und warum? *(Lösung: `CREATE TABLE` löst ein implizites `COMMIT` aus; `ROLLBACK TO sp1` wirft `ORA-01086`, weil `sp1` nicht mehr existiert!)*
- **Basis:** `INSERT`, `UPDATE`, `DELETE` in `my_emp` mit `ROLLBACK`.
- **Plus:** `MERGE INTO my_emp` mit `WHEN MATCHED` und `WHEN NOT MATCHED`.
- **Challenge:** Teste `SELECT ... FOR UPDATE NOWAIT` zwischen zwei Sessions.

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (Zwei-Session-Locking live):** Beide Partner arbeiten mit demselben Test-Datensatz bzw. beobachten Session 1 (`UPDATE` ohne `COMMIT`) und Session 2 (`SELECT` vor/nach `COMMIT`, danach `UPDATE` auf dieselbe Zeile). Protokolliert Lese-Konsistenz und Lock-Verhalten.
2. **Paaraufgabe B (`SAVEPOINT` & impliziter `COMMIT`):** Führt `INSERT` → `SAVEPOINT sp1` → `UPDATE` → `ROLLBACK TO sp1` aus und testet anschliessend die Wirkung eines `CREATE TABLE`-Statements auf die offene Transaktion.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Entwirf für eine regelmässige Datenübernahme in deinem Umfeld einen `MERGE INTO`-Ablauf (Upsert) und definiere, wo `COMMIT`, `ROLLBACK` und Fehlerbehandlung greifen müssen.
