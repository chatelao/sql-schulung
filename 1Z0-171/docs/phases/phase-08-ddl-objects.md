# Phase 8: DDL, Constraints, Views, Sequences, Indexes & Synonyms (`L139`–`L162`)

**Exam Domains**: Domain 8 (*DDL for Tables & Relationships*, 15 %) + Domain 9 (*Indexes, Synonyms & Sequences*, 5 %)  
**Interactive Studio**: [Phase 8 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-8) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-8) · [Flashcards D8](https://chatelao.github.io/sql-schulung/#flashcards/D8) · [Flashcards D9](https://chatelao.github.io/sql-schulung/#flashcards/D9)

---

## Data Types, `CREATE TABLE`, `CTAS` & `ALTER TABLE` (`L139`–`L144`)

### `L139` — Object Naming Rules & zentrale Oracle Data Types
- **Lernziel**: Du wählst passende Datentypen (`VARCHAR2`, `CHAR`, `NUMBER(p,s)`, `DATE`, `CLOB`, `BLOB`, 26ai/23ai `BOOLEAN`) und kennst Namensregeln. *(Bloom: Erinnern)*
- **Studio-Link**: [Tracker `L139`](https://chatelao.github.io/sql-schulung/#curriculum/L139) · [SQL Ref: Data Types](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Data-Types.html)
- **Exam Trap**: Bei `NUMBER(5, -2)` rundet eine negative Scale `-2` auf den nächsten **Hunderter**: `1256` wird als **`1300`** gespeichert!
- **Beispiel**:
  ```sql
  SELECT CAST(1256 AS NUMBER(5, -2)) AS gerundet
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Welche zwei Aussagen über Oracle-Objektnamen und `VARCHAR2` vs. `CHAR` sind richtig?

??? success "Musterlösung & Erklärung"
    1. Standard-Bezeichner beginnen mit einem Buchstaben und sind (ab 12.2+) bis **128 Bytes** lang.
    2. `VARCHAR2(20)` speichert variable Länge, `CHAR(20)` füllt immer rechts mit Leerzeichen auf 20 auf.

### `L140` — `CREATE TABLE` & `DEFAULT` Values
- **Lernziel**: Du erstellst eigene Tabellen mit Spaltendefinitionen und Standardwerten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L140`](https://chatelao.github.io/sql-schulung/#curriculum/L140)
- **Beispiel**:
  ```sql
  CREATE TABLE projects (
      proj_id    NUMBER(6)
    , proj_name  VARCHAR2(50) NOT NULL
    , start_date DATE DEFAULT SYSDATE
    , is_active  BOOLEAN DEFAULT TRUE
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um für `erstellt_am` den Standardwert `SYSDATE` festzulegen:
```sql
CREATE TABLE projekte (
    id          NUMBER(6)
  , name        VARCHAR2(50)
  , erstellt_am DATE XXX SYSDATE
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE projekte (
        id          NUMBER(6)
      , name        VARCHAR2(50)
      , erstellt_am DATE DEFAULT SYSDATE
    );
    ```

### `L141` — `CREATE TABLE ... AS SELECT` (`CTAS`) Falle
- **Lernziel**: Du weißt exakt, welche Metadaten `CTAS` übernimmt und welche verloren gehen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L141`](https://chatelao.github.io/sql-schulung/#curriculum/L141)
- **Beispiel**:
  ```sql
  CREATE TABLE emp_copy
      AS
  SELECT empno
       , ename
       , sal
    FROM scott.emp
  ;
  ```

!!! warning "1Z0-171 Exam Trap"
    `CTAS` kopiert Spaltennamen, Datentypen, Zeilen und **nur explizite `NOT NULL`-Constraints**. Es kopiert **keine** `PRIMARY KEY`-, `FOREIGN KEY`-, `UNIQUE`-, `CHECK`- oder `DEFAULT`-Definitionen!

- **Selbstlern-Aufgabe:** Welche Constraints übernimmt `CREATE TABLE emp_copy AS SELECT * FROM hr.employees;` **nicht**?

??? success "Musterlösung & Erklärung"
    `CTAS` übernimmt **nur `NOT NULL`**-Constraints (und Datentypen), aber **keine** `PRIMARY KEY`, `FOREIGN KEY`, `UNIQUE` oder `CHECK` Constraints!

### `L142a` — `ALTER TABLE ... ADD`
- **Lernziel**: Du fügst einer bestehenden Tabelle nachträglich eine neue Spalte hinzu. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L142`](https://chatelao.github.io/sql-schulung/#curriculum/L142) · [SQL Ref: ALTER TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ALTER-TABLE.html)
- **Beispiel**:
  ```sql
  ALTER TABLE projects ADD (
      budget NUMBER(10, 2)
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um der Tabelle `projekte` die Spalte `budget NUMBER(10, 2)` hinzuzufügen:
```sql
ALTER TABLE projekte XXX (
    budget NUMBER(10, 2)
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    ALTER TABLE projekte ADD (
        budget NUMBER(10, 2)
    );
    ```

### `L142b` — `ALTER TABLE ... MODIFY`
- **Lernziel**: Du änderst Datentyp, Länge oder `DEFAULT`-Wert einer bestehenden Spalte. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L142`](https://chatelao.github.io/sql-schulung/#curriculum/L142) · [SQL Ref: ALTER TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ALTER-TABLE.html)
- **Regel**: Die Länge einer `VARCHAR2`-Spalte lässt sich nur verkleinern, wenn die Tabelle leer ist oder alle vorhandenen Werte in die neue Größe passen.
- **Beispiel**:
  ```sql
  ALTER TABLE projects MODIFY (
      proj_name VARCHAR2(100)
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um in `projekte` die Spalte `name` auf `VARCHAR2(100)` zu vergrößern:
```sql
ALTER TABLE projekte XXX (
    name VARCHAR2(100)
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    ALTER TABLE projekte MODIFY (
        name VARCHAR2(100)
    );
    ```

### `L142c` — `ALTER TABLE ... RENAME COLUMN`
- **Lernziel**: Du benennst eine bestehende Tabellenspalte sauber um. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L142`](https://chatelao.github.io/sql-schulung/#curriculum/L142) · [SQL Ref: ALTER TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ALTER-TABLE.html)
- **Beispiel**:
  ```sql
  ALTER TABLE projects RENAME COLUMN budget TO max_budget;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um in `projekte` die Spalte `budget` in `max_budget` umzubenennen:
```sql
ALTER TABLE projekte XXX COLUMN budget TO max_budget;
```

??? success "Musterlösung & Erklärung"
    ```sql
    ALTER TABLE projekte RENAME COLUMN budget TO max_budget;
    ```

### `L142d` — `ALTER TABLE ... DROP COLUMN`
- **Lernziel**: Du entfernst nicht mehr benötigte Spalten dauerhaft aus einer Tabelle. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L142`](https://chatelao.github.io/sql-schulung/#curriculum/L142) · [SQL Ref: ALTER TABLE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/ALTER-TABLE.html)
- **Beispiel**:
  ```sql
  ALTER TABLE projects DROP COLUMN max_budget;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um die Spalte `max_budget` aus `projekte` zu löschen:
```sql
ALTER TABLE projekte XXX COLUMN max_budget;
```

??? success "Musterlösung & Erklärung"
    ```sql
    ALTER TABLE projekte DROP COLUMN max_budget;
    ```

### `L143a` — `ALTER TABLE ... SET UNUSED`
- **Lernziel**: Du blendest große Spalten logisch sofort aus, ohne die Produktivtabelle lange zu sperren. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L143`](https://chatelao.github.io/sql-schulung/#curriculum/L143)
- **Beispiel**:
  ```sql
  ALTER TABLE projects SET UNUSED (start_date);
  ```

- **Selbstlern-Aufgabe:** Warum nutzt man auf grossen Produktivtabellen `ALTER TABLE ... SET UNUSED (col)` statt sofort `DROP COLUMN`?

??? success "Musterlösung & Erklärung"
    `SET UNUSED` markiert die Spalte logisch sofort als entfernt (ohne teure I/O-Sperre). Einmal als `UNUSED` markiert, kann sie jedoch nicht wiederhergestellt werden.

### `L143b` — `ALTER TABLE ... DROP UNUSED COLUMNS`
- **Lernziel**: Du gibst den Speicherplatz von zuvor als `UNUSED` markierten Spalten im Wartungsfenster frei. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L143`](https://chatelao.github.io/sql-schulung/#curriculum/L143)
- **Beispiel**:
  ```sql
  ALTER TABLE projects DROP UNUSED COLUMNS;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um alle als unbenutzt markierten Spalten in `projekte` physisch zu entfernen:
```sql
ALTER TABLE projekte XXX UNUSED COLUMNS;
```

??? success "Musterlösung & Erklärung"
    ```sql
    ALTER TABLE projekte DROP UNUSED COLUMNS;
    ```
    Das physische Löschen lässt sich dank `DROP UNUSED COLUMNS` gezielt ins Wartungsfenster verschieben.

### `L144a` — `TRUNCATE TABLE` (vs. `DELETE`)
- **Lernziel**: Du leerst Tabellen extrem schnell per DDL (`TRUNCATE TABLE`) und kennst den Auto-Commit-Unterschied zu `DELETE`. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L144`](https://chatelao.github.io/sql-schulung/#curriculum/L144)
- **Beispiel**:
  ```sql
  TRUNCATE TABLE emp_copy;
  ```

| Befehl | Typ | Rollback möglich? | Tabellenstruktur bleibt? |
| :--- | :---: | :---: | :---: |
| `DELETE FROM t;` | DML | **Ja** | **Ja** |
| `TRUNCATE TABLE t;` | DDL | Nein (Auto-Commit) | **Ja** (setzt HWM zurück) |
| `DROP TABLE t PURGE;` | DDL | Nein (umgeht Recycle Bin) | Nein |

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um `emp_copy` sofort per DDL zu leeren, und vergleiche das Rollback-Verhalten mit `DELETE FROM emp_copy`:
```sql
XXX TABLE emp_copy;
```

??? success "Musterlösung & Erklärung"
    ```sql
    TRUNCATE TABLE emp_copy;
    ```
    `DELETE` ist DML und per `ROLLBACK` rückgängig machbar. `TRUNCATE` ist DDL, leert die Tabelle sofort und löst einen **Auto-Commit** aus (kein `ROLLBACK`).

### `L144b` — `DROP TABLE ... PURGE`
- **Lernziel**: Du entfernst Tabellen samt Struktur endgültig ohne den Umweg über die Recycle Bin. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L144`](https://chatelao.github.io/sql-schulung/#curriculum/L144)
- **Beispiel**:
  ```sql
  DROP TABLE emp_copy PURGE;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um die Tabelle `projekte` endgültig ohne Recycle Bin zu löschen:
```sql
DROP TABLE projekte XXX;
```

??? success "Musterlösung & Erklärung"
    ```sql
    DROP TABLE projekte PURGE;
    ```
    Ohne `PURGE` landet eine gelöschte Tabelle zunächst in der Recycle Bin (`USER_RECYCLEBIN`); mit `PURGE` wird der Platz sofort endgültig freigegeben.

---

## Constraints Deep Dive (`L145a`–`L150`)

### `L145a` — `NOT NULL` Constraint
- **Lernziel**: Du erzwingst Pflichtfelder auf Spaltenebene mit `NOT NULL`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L145`](https://chatelao.github.io/sql-schulung/#curriculum/L145)
- **Beispiel**:
  ```sql
  CREATE TABLE kunden_nn (
      kunden_id NUMBER(6)
    , firma     VARCHAR2(60) CONSTRAINT nn_kunden_firma NOT NULL
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um `titel` in der Tabelle `kurse_nn` zum Pflichtfeld zu machen:
```sql
CREATE TABLE kurse_nn (
    kurs_id NUMBER(6)
  , titel   VARCHAR2(80) XXX
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE kurse_nn (
        kurs_id NUMBER(6)
      , titel   VARCHAR2(80) NOT NULL
    );
    ```

### `L145b` — `UNIQUE` Constraint
- **Lernziel**: Du verhinderst doppelte Werte in Nicht-PK-Spalten und kennst die Oracle-`NULL`-Regel bei `UNIQUE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L145`](https://chatelao.github.io/sql-schulung/#curriculum/L145)
- **Exam Trap**: `UNIQUE` legt einen Unique Index an und erlaubt **mehrere `NULL`-Werte** (da in Oracle `NULL != NULL`).
- **Beispiel**:
  ```sql
  CREATE TABLE kunden_uq (
      kunden_id NUMBER(6)
    , email     VARCHAR2(100) CONSTRAINT uq_kunden_email UNIQUE
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um `code` eindeutig zu machen, und überlege: Wie viele `NULL`-Werte darf eine `UNIQUE`-Spalte in Oracle enthalten?
```sql
CREATE TABLE gutscheine (
    id   NUMBER(6)
  , code VARCHAR2(20) CONSTRAINT uq_gutschein_code XXX
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE gutscheine (
        id   NUMBER(6)
      , code VARCHAR2(20) CONSTRAINT uq_gutschein_code UNIQUE
    );
    ```
    **Beliebig viele `NULL`-Werte!** In Oracle gilt `NULL != NULL` bei `UNIQUE`-Indizes (im Gegensatz zum `PRIMARY KEY`, der `NOT NULL` erzwingt).

### `L145c` — `PRIMARY KEY` Constraint
- **Lernziel**: Du definierst eindeutige Primärschlüssel (`NOT NULL + UNIQUE`) pro Tabelle. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L145`](https://chatelao.github.io/sql-schulung/#curriculum/L145)
- **Regel**: Jede Tabelle kann **höchstens einen** `PRIMARY KEY` besitzen.
- **Beispiel**:
  ```sql
  CREATE TABLE kunden_pk (
      kunden_id NUMBER(6) CONSTRAINT pk_kunden PRIMARY KEY
    , firma     VARCHAR2(60) NOT NULL
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um `abteilung_id` als Primärschlüssel zu definieren:
```sql
CREATE TABLE abteilungen_pk (
    abteilung_id NUMBER(4) CONSTRAINT pk_abteilungen XXX
  , bezeichnung  VARCHAR2(50) NOT NULL
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE abteilungen_pk (
        abteilung_id NUMBER(4) CONSTRAINT pk_abteilungen PRIMARY KEY
      , bezeichnung  VARCHAR2(50) NOT NULL
    );
    ```

### `L146` — `FOREIGN KEY` (`ON DELETE CASCADE` vs. `ON DELETE SET NULL`)
- **Lernziel**: Du modellierst referenzielle Integrität und Löschweitergabe. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L146`](https://chatelao.github.io/sql-schulung/#curriculum/L146)
- **Beispiel**:
  ```sql
  CREATE TABLE auftraege (
      auftrag_id NUMBER(6) CONSTRAINT pk_auftraege PRIMARY KEY
    , kunden_id  NUMBER(6) CONSTRAINT fk_auftr_kunde
                           REFERENCES kunden_pk(kunden_id) ON DELETE CASCADE
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze beide `XXX`, um einen Foreign Key auf `kunden_pk(kunden_id)` anzulegen, der beim Löschen des Kunden das Feld auf `NULL` setzt:
```sql
CREATE TABLE kontakte_fk (
    kontakt_id NUMBER(6) CONSTRAINT pk_kontakte PRIMARY KEY
  , kunden_id  NUMBER(6)
  , CONSTRAINT fk_kontakt_kunde FOREIGN KEY (kunden_id) REFERENCES kunden_pk(kunden_id) XXX DELETE XXX
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE kontakte_fk (
        kontakt_id NUMBER(6) CONSTRAINT pk_kontakte PRIMARY KEY
      , kunden_id  NUMBER(6)
      , CONSTRAINT fk_kontakt_kunde FOREIGN KEY (kunden_id) REFERENCES kunden_pk(kunden_id) ON DELETE SET NULL
    );
    ```

### `L147` — Inline- vs. Out-of-Line-Constraint-Syntax
- **Lernziel**: Du kennst die Syntaxgrenzen beider Varianten. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L147`](https://chatelao.github.io/sql-schulung/#curriculum/L147)
- **Regel**: `NOT NULL` kann **nur** inline definiert werden (oder per `ALTER TABLE ... MODIFY`); Multi-Column Constraints (`PRIMARY KEY (a, b)`) müssen out-of-line stehen.
- **Beispiel**:
  ```sql
  CREATE TABLE order_items (
      order_id NUMBER(6)
    , line_id  NUMBER(3)
    , qty      NUMBER(5) NOT NULL
    , CONSTRAINT pk_order_items PRIMARY KEY (order_id, line_id)
  );
  ```

- **Selbstlern-Aufgabe:** Wann **musst** du ein Constraint Out-of-Line (auf Tabellenebene) definieren statt Inline?

??? success "Musterlösung & Erklärung"
    Immer bei **zusammengesetzten Constraints** über mehrere Spalten (z. B. `PRIMARY KEY (order_id, line_id)` oder `CHECK (end_date >= start_date)`).

### `L148` — `CHECK` Constraints & verbotene Ausdrücke
- **Lernziel**: Du vermeidest `ORA-02436` bei Geschäftsregeln. *(Bloom: Erinnern)*
- **Studio-Link**: [Tracker `L148`](https://chatelao.github.io/sql-schulung/#curriculum/L148)
- **Exam Trap**: `CHECK` Constraints **dürfen nicht** auf `SYSDATE`, `USER`, `CURRVAL`/`NEXTVAL` oder Subqueries verweisen (`ORA-02436`).
- **Beispiel**:
  ```sql
  CREATE TABLE produkte_chk (
      prod_id NUMBER(6) CONSTRAINT pk_prod_chk PRIMARY KEY
    , preis   NUMBER(8, 2) CONSTRAINT chk_prod_preis CHECK (preis > 0)
  );
  ```

- **Selbstlern-Aufgabe:** Warum scheitert `CHECK (hiredate <= SYSDATE)` beim `CREATE TABLE`?

??? success "Musterlösung & Erklärung"
    `ORA-02436`: Funktionen wie `SYSDATE`, `USER` oder Subqueries sind in `CHECK`-Constraints verboten, weil ihr Ergebnis nicht deterministisch von der Zeile allein abhängt.

### `L149` — `ENABLE`, `DISABLE`, `NOVALIDATE` & `DEFERRABLE`
- **Lernziel**: Du steuerst, wann Constraints geprüft werden (sofort vs. beim `COMMIT`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L149`](https://chatelao.github.io/sql-schulung/#curriculum/L149)
- **Beispiel**:
  ```sql
  CREATE TABLE budgets (
      id     NUMBER CONSTRAINT pk_budgets PRIMARY KEY DEFERRABLE INITIALLY DEFERRED
    , amount NUMBER CHECK (amount >= 0)
  );
  ```
  Doppelte IDs werden durch `INITIALLY DEFERRED` erst beim `COMMIT` geprüft (nicht sofort beim `INSERT`)!

- **Selbstlern-Aufgabe:** Was bewirkt `ALTER TABLE my_emp ENABLE NOVALIDATE CONSTRAINT chk_sal;`?

??? success "Musterlösung & Erklärung"
    Bestehende (ggf. fehlerhafte) Altdaten werden **nicht** geprüft, aber alle **neuen** `INSERT`/`UPDATE`-Operationen müssen das Constraint erfüllen.

### `L150` — `DROP TABLE ... CASCADE CONSTRAINTS` & Schema-Build-Lab
- **Lernziel**: Du baust verknüpfte Tabellen inklusive Constraints auf und räumst Parent Tables sauber ab. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L150`](https://chatelao.github.io/sql-schulung/#curriculum/L150)
- **Selbstlern-Aufgabe**: Erstelle `lab_depts (deptno PK, dname NOT NULL UNIQUE)` und `lab_staff (empno PK, deptno FK ON DELETE SET NULL, sal CHECK (sal > 0))`. Füge 1 Dept + 1 Staff ein, lösche das Dept und prüfe, dass `lab_staff.deptno` zu `NULL` wird. Räume mit `DROP TABLE lab_depts CASCADE CONSTRAINTS PURGE;` auf.

??? success "Musterlösung & Erklärung"
    1. Elterntabelle erstellen:
    ```sql
    CREATE TABLE lab_depts (
        deptno NUMBER(2) CONSTRAINT pk_ld PRIMARY KEY
      , dname  VARCHAR2(20) NOT NULL CONSTRAINT uq_ld_name UNIQUE
    );
    ```
    2. Kindtabelle mit Foreign Key (`ON DELETE SET NULL`) und `CHECK` erstellen:
    ```sql
    CREATE TABLE lab_staff (
        empno  NUMBER(4) CONSTRAINT pk_ls PRIMARY KEY
      , deptno NUMBER(2) CONSTRAINT fk_ls_dept REFERENCES lab_depts(deptno) ON DELETE SET NULL
      , sal    NUMBER(7, 2) CONSTRAINT chk_ls_sal CHECK (sal > 0)
    );
    ```
    3. Test-Abteilung anlegen:
    ```sql
    INSERT INTO lab_depts VALUES (10, 'IT');
    ```
    4. Mitarbeiter anlegen:
    ```sql
    INSERT INTO lab_staff VALUES (1001, 10, 3500);
    ```
    5. Abteilung löschen (`deptno` im Kind wird automatisch `NULL`):
    ```sql
    DELETE FROM lab_depts WHERE deptno = 10;
    ```
    6. Ergebnis prüfen:
    ```sql
    SELECT empno
         , deptno
         , sal
      FROM lab_staff
    ;
    ```
    7. Kindtabelle aufräumen:
    ```sql
    DROP TABLE lab_staff PURGE;
    ```
    8. Elterntabelle inklusive etwaiger verbleibender Constraints aufräumen:
    ```sql
    DROP TABLE lab_depts CASCADE CONSTRAINTS PURGE;
    ```

---

## Global Temporary Tables & External Tables (`L151`–`L153`)

### `L151` — Global Temporary Tables (`GTT`)
- **Lernziel**: Du unterscheidest transaktions- vs. session-gebundene temporäre Daten. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L151`](https://chatelao.github.io/sql-schulung/#curriculum/L151)
- **Beispiel**:
  ```sql
  CREATE GLOBAL TEMPORARY TABLE cart_items (
      item_id NUMBER
    , qty     NUMBER
  ) ON COMMIT PRESERVE ROWS;
  ```
  Der Standard ohne Angabe ist `ON COMMIT DELETE ROWS`.

- **Selbstlern-Aufgabe:** Worin unterscheidet sich `ON COMMIT DELETE ROWS` von `ON COMMIT PRESERVE ROWS` bei einer Global Temporary Table?

??? success "Musterlösung & Erklärung"
    `DELETE ROWS` (Standard) leert die Session-Daten bei jedem `COMMIT`; `PRESERVE ROWS` behält sie für die gesamte Session bis zum Logout.

### `L152` — Private Temporary Tables (`ORA$PTT_`)
- **Lernziel**: Du kennst In-Memory-Tabellen, deren **Definition** selbst nach Transaktion/Session verschwindet (`ON COMMIT DROP DEFINITION` vs. `ON COMMIT PRESERVE DEFINITION`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L152`](https://chatelao.github.io/sql-schulung/#curriculum/L152)
- **Beispiel**:
  ```sql
  CREATE PRIVATE TEMPORARY TABLE ora$ptt_tmp (
      id   NUMBER(6)
    , info VARCHAR2(40)
  ) ON COMMIT DROP DEFINITION;
  ```

- **Selbstlern-Aufgabe:** Welche feste Namenskonvention gilt für Private Temporary Tables in Oracle (seit 18c/23ai/26ai)?

??? success "Musterlösung & Erklärung"
    Der Tabellenname **muss** mit `ORA$PTT_` beginnen (z. B. `CREATE PRIVATE TEMPORARY TABLE ora$ptt_tmp (...)`).

### `L153` — External Tables (`ORGANIZATION EXTERNAL`)
- **Lernziel**: Du liest die DDL-Syntax für `ORACLE_LOADER` sicher und kennst ihre Einschränkungen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L153`](https://chatelao.github.io/sql-schulung/#curriculum/L153)
- **Beispiel** *(DDL-Referenz; erfordert auf DB-Seite ein angelegtes `DIRECTORY data_dir`)*:
  ```sql
  CREATE TABLE ext_emps (empno NUMBER(4), ename VARCHAR2(10))
  ORGANIZATION EXTERNAL (
    TYPE ORACLE_LOADER
    DEFAULT DIRECTORY data_dir
    ACCESS PARAMETERS (RECORDS DELIMITED BY NEWLINE FIELDS TERMINATED BY ',')
    LOCATION ('emps.csv')
  );
  ```
- **Regel**: Read-only über `ORACLE_LOADER` (unterstützt `SELECT`, **kein** `INSERT`/`UPDATE`/`DELETE` und **keine** Indexes). *(Variante B: reine Syntax- & Exam-Fragen-Übung, da Cloud-Sandboxes keinen OS-Dateizugriff bieten.)*

- **Selbstlern-Aufgabe:** Können Daten in einer External Table (`ORGANIZATION EXTERNAL`) per `INSERT` oder `UPDATE` geändert werden?

??? success "Musterlösung & Erklärung"
    **Nein** (standardmässig Read-Only über `SELECT`; DML auf External Tables ist nicht unterstützt).

---

## Views (`L154`–`L157`)

### `L154` — `CREATE OR REPLACE [FORCE] VIEW`
- **Lernziel**: Du legst wiederverwendbare gespeicherte Abfragen an (auch mit `FORCE`, falls die Basistabelle noch fehlt). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L154`](https://chatelao.github.io/sql-schulung/#curriculum/L154)
- **Beispiel**:
  ```sql
  CREATE OR REPLACE VIEW v_dept20
      AS
  SELECT empno
       , ename
       , sal
    FROM scott.emp
   WHERE deptno = 20
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um die View `v_dept10` zu erstellen bzw. zu überschreiben, sodass sie nur Mitarbeitende aus `deptno = 10` zeigt:
```sql
CREATE XXX VIEW v_dept10
    AS
SELECT empno
     , ename
     , sal
  FROM scott.emp
 WHERE deptno = 10
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE OR REPLACE VIEW v_dept10
        AS
    SELECT empno
         , ename
         , sal
      FROM scott.emp
     WHERE deptno = 10
    ;
    ```

### `L155` — Simple vs. Complex Views & DML-Regeln
- **Lernziel**: Du erkennst sofort, wann DML über eine View verboten ist (`DISTINCT`, `GROUP BY`, Group Functions, `SET` Operators, `ROWNUM` oder Joins ohne Key-Preserved-Regel). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L155`](https://chatelao.github.io/sql-schulung/#curriculum/L155)
- **Beispiel** *(Complex View mit `GROUP BY` — kein DML erlaubt)*:
  ```sql
  CREATE OR REPLACE VIEW v_dept_sal
      AS
  SELECT deptno
       , AVG(sal) AS avg_sal
    FROM scott.emp
   GROUP BY deptno
  ;
  ```

- **Selbstlern-Aufgabe:** Warum erlaubt eine View mit `GROUP BY` oder `DISTINCT` kein `UPDATE` oder `DELETE`?

??? success "Musterlösung & Erklärung"
    Oracle kann eine aggregierte oder deduplizierte View-Zeile nicht eindeutig einer einzelnen Basis-Tabellenzeile zuordnen (`ORA-01732`).

### `L156a` — Views schützen mit `WITH CHECK OPTION`
- **Lernziel**: Du verhinderst über eine View Änderungen, deren Zeilen danach aus der View-`WHERE`-Bedingung fallen würden. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L156`](https://chatelao.github.io/sql-schulung/#curriculum/L156)
- **Beispiel** *(setzt `my_emp` aus Phase 7 voraus)*:
  ```sql
  CREATE OR REPLACE VIEW dept20_emps
      AS
  SELECT empno
       , ename
       , sal
       , deptno
    FROM my_emp
   WHERE deptno = 20
  WITH CHECK OPTION CONSTRAINT chk_dept20
  ;
  ```
  Ein `INSERT INTO dept20_emps VALUES (9001, 'TEST', 2000, 30);` schlägt sofort mit **`ORA-01402`** fehl!

- **Selbstlern-Aufgabe:** Ersetze `XXX`, damit keine Zeile über `v_dept10_chk` eingefügt oder in eine andere Abteilung verschoben werden kann:
```sql
CREATE OR REPLACE VIEW v_dept10_chk
    AS
SELECT empno
     , ename
     , sal
     , deptno
  FROM my_emp
 WHERE deptno = 10
XXX CHECK OPTION
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE OR REPLACE VIEW v_dept10_chk
        AS
    SELECT empno
         , ename
         , sal
         , deptno
      FROM my_emp
     WHERE deptno = 10
    WITH CHECK OPTION
    ;
    ```
    `WITH CHECK OPTION` verhindert `INSERT` oder `UPDATE` durch die View, die die `WHERE`-Bedingung (`deptno = 10`) verletzen würden (`ORA-01402`).

### `L156b` — Views schützen mit `WITH READ ONLY`
- **Lernziel**: Du sperrst eine View komplett für jede DML-Änderung (`INSERT`, `UPDATE`, `DELETE`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L156`](https://chatelao.github.io/sql-schulung/#curriculum/L156)
- **Beispiel**:
  ```sql
  CREATE OR REPLACE VIEW v_emp_ro
      AS
  SELECT empno
       , ename
       , sal
    FROM my_emp
  WITH READ ONLY
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um sämtliche DML-Operationen auf `v_dept30_ro` vollständig zu verbieten:
```sql
CREATE OR REPLACE VIEW v_dept30_ro
    AS
SELECT empno
     , ename
     , sal
  FROM my_emp
 WHERE deptno = 30
WITH XXX ONLY
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE OR REPLACE VIEW v_dept30_ro
        AS
    SELECT empno
         , ename
         , sal
      FROM my_emp
     WHERE deptno = 30
    WITH READ ONLY
    ;
    ```
    Jeder Schreibversuch über eine Read-Only-View liefert `ORA-42399: cannot perform a DML operation on a read-only view`.

### `L157` — View Management & `DROP VIEW` Lab
- **Lernziel**: Du testest `WITH READ ONLY` und entfernst Views wieder sauber per `DROP VIEW`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L157`](https://chatelao.github.io/sql-schulung/#curriculum/L157)
- **Selbstlern-Aufgabe**: Lege `v_ro_emp` mit `WITH READ ONLY` auf `my_emp` an, teste `SELECT COUNT(*) FROM v_ro_emp;` und lösche die View anschließend mit `DROP VIEW v_ro_emp;`. *(Optionaler Error-Test: `DELETE FROM v_ro_emp;` liefert `ORA-42399`.)*

??? success "Musterlösung & Erklärung"
    1. Read-Only-View anlegen:
    ```sql
    CREATE OR REPLACE VIEW v_ro_emp
        AS
    SELECT empno
         , ename
         , sal
      FROM my_emp
    WITH READ ONLY
    ;
    ```
    2. View abfragen:
    ```sql
    SELECT COUNT(*)
      FROM v_ro_emp
    ;
    ```
    3. View wieder löschen:
    ```sql
    DROP VIEW v_ro_emp;
    ```

---

## Sequences, Indexes & Synonyms (`L158a`–`L160`)

### `L158a` — `CREATE SEQUENCE` (`NEXTVAL` & `CURRVAL`)
- **Lernziel**: Du erzeugst eindeutige IDs mit Sequences und kennst die Session-Regel für `NEXTVAL` vor `CURRVAL`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L158`](https://chatelao.github.io/sql-schulung/#curriculum/L158)
- **Beispiel**:
  1. Sequence anlegen:
  ```sql
  CREATE SEQUENCE emp_seq START WITH 8000 INCREMENT BY 10 NOCACHE;
  ```
  2. Ersten Wert abrufen (`8000` — **muss vor `CURRVAL`** in der Session laufen!):
  ```sql
  SELECT emp_seq.NEXTVAL
    FROM dual
  ;
  ```
  3. Aktuellen Wert nochmals lesen (`8000` — ohne vorheriges `NEXTVAL` folgt `ORA-08002`!):
  ```sql
  SELECT emp_seq.CURRVAL
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Warum entstehen bei einer `SEQUENCE` manchmal Lücken (z. B. `1, 2, 21`)?

??? success "Musterlösung & Erklärung"
    1. Nach einem `ROLLBACK` wird ein bereits bezogener `NEXTVAL` **nicht** zurückgerollt.
    2. Bei Cache-Verlust (Shutdown/Aging) gehen gecachte Sequenzwerte verloren.

### `L158b` — `IDENTITY` Columns (`GENERATED AS IDENTITY`)
- **Lernziel**: Du definierst Auto-Increment-Primärschlüssel direkt an der Tabellenspalte statt über eine separate Sequence. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L158`](https://chatelao.github.io/sql-schulung/#curriculum/L158)
- **Regel**: `GENERATED ALWAYS AS IDENTITY` verbietet eigene IDs im `INSERT` (`ORA-32795`), während `GENERATED BY DEFAULT ON NULL AS IDENTITY` eigene Werte zulässt und nur bei fehlendem/`NULL`-Wert generiert.
- **Beispiel**:
  ```sql
  CREATE TABLE tickets_id (
      ticket_id NUMBER GENERATED BY DEFAULT ON NULL AS IDENTITY CONSTRAINT pk_tickets PRIMARY KEY
    , titel     VARCHAR2(80) NOT NULL
  );
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, sodass eigene IDs beim `INSERT` verboten sind und Oracle immer automatisch hochzählt:
```sql
CREATE TABLE belege_id (
    beleg_id NUMBER GENERATED XXX AS IDENTITY CONSTRAINT pk_belege PRIMARY KEY
  , betrag   NUMBER(8, 2)
);
```

??? success "Musterlösung & Erklärung"
    ```sql
    CREATE TABLE belege_id (
        beleg_id NUMBER GENERATED ALWAYS AS IDENTITY CONSTRAINT pk_belege PRIMARY KEY
      , betrag   NUMBER(8, 2)
    );
    ```

### `L159` — Indexes (B-Tree, Unique, Composite, Function-Based, Invisible)
- **Lernziel**: Du weißt, wann Oracle Indexes automatisch anlegt und wann du sie manuell erstellst. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L159`](https://chatelao.github.io/sql-schulung/#curriculum/L159)
- **Regel**: Oracle erstellt Unique Indexes **automatisch** für `PRIMARY KEY` und `UNIQUE` Constraints (nicht für `FOREIGN KEY`!).
- **Beispiel**:
  ```sql
  CREATE INDEX idx_upper_ename ON my_emp(UPPER(ename)) INVISIBLE;
  ```

- **Selbstlern-Aufgabe:** Welche Auswirkung hat `CREATE INDEX idx_emp_upper ON my_emp(UPPER(ename));`?

??? success "Musterlösung & Erklärung"
    Es ist ein **Function-Based Index**, der Queries mit `WHERE UPPER(ename) = 'SMITH'` beschleunigt (während ein normaler Index auf `ename` durch `UPPER(...)` umgangen würde).

### `L160` — Private & Public Synonyms
- **Lernziel**: Du verkürzt lange Objektnamen mit Synonymen und weißt, dass Synonyme keine Rechte ersetzen. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L160`](https://chatelao.github.io/sql-schulung/#curriculum/L160)
- **Beispiel (Private Synonym)**:
  ```sql
  CREATE SYNONYM e FOR scott.emp;
  ```
- **Beispiel (Public Synonym — benötigt Systemprivileg `CREATE PUBLIC SYNONYM`)**:
  ```sql
  CREATE PUBLIC SYNONYM dept FOR scott.dept;
  ```

- **Selbstlern-Aufgabe:** Worin unterscheidet sich ein `PRIVATE SYNONYM` von einem `PUBLIC SYNONYM`?

??? success "Musterlösung & Erklärung"
    Ein `PRIVATE SYNONYM` gehört nur dem eigenen Schema (`CREATE SYNONYM`); ein `PUBLIC SYNONYM` gilt datenbankweit für alle User (erfordert das Systemprivileg `CREATE PUBLIC SYNONYM`).

---

## Checkpoint #4 (`L161`–`L162`)

### `L161` — Identical Checkpoint #4 (Assessment)
- **Lernziel**: Du prüfst deine DDL-, Constraint-, View- und Sequence-Sicherheit. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L161`](https://chatelao.github.io/sql-schulung/#curriculum/L161) · [Checkpoint `CP-4` starten ↗](https://chatelao.github.io/sql-schulung/#checkpoints/CP-4)
- **Erwartetes Niveau**: **75–85 %** gesamt.

- **Selbstlern-Aufgabe:** Absolviere [CP-4 im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-4) (22 Fragen + Part B + Part C).

??? success "Musterlösung & Erklärung"
    Ziel nach Phase 8: **75–85 %** Gesamtscore über alle 11 Domains.

### `L162` — Fortschrittsvergleich & Reflexion (`CP-4` vs. `CP-0..3`)
- **Lernziel**: Du prüfst dein Verlaufsdiagramm auf GitHub Pages und planst den Endspurt (Phase 9 & 10). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L162`](https://chatelao.github.io/sql-schulung/#curriculum/L162) · [`CP-4` Reflexion](https://chatelao.github.io/sql-schulung/#checkpoints/CP-4)

- **Selbstlern-Aufgabe:** Prüfe nach `CP-4` insbesondere deine Ergebnisse in den DDL-/DML-Domains (7–9) und bearbeite Part B (Schema Task).

??? success "Musterlösung & Erklärung"
    Achte bei Part B auf die korrekte `ON DELETE SET NULL`-Syntax und benannte Constraints.

---

### Visuelle Orientierung: Constraints, Löschregeln & Schema-Objekte

```mermaid
flowchart TD
    C["Oracle Constraints"] --> PK["PRIMARY KEY (NOT NULL + UNIQUE)"]
    C --> UK["UNIQUE (mehrere NULLs erlaubt!)"]
    C --> FK["FOREIGN KEY (referenzielle Integrität)"]
    C --> CK["CHECK (Bedingung pro Zeile)"]
    C --> NN["NOT NULL (nur Inline / MODIFY)"]
```
*Alt-Text: Übersicht der fünf Constraint-Typen in Oracle SQL.*

```mermaid
flowchart LR
    Del["DELETE Elternzeile"] -->|NO ACTION / Standard| Err["ORA-02292 Fehler wenn Kinder existieren"]
    Del -->|ON DELETE CASCADE| Cas["Kindzeilen werden mitgelöscht"]
    Del -->|ON DELETE SET NULL| SetN["FK in Kindzeilen wird NULL"]
```
*Alt-Text: Verhalten der drei Foreign-Key-Löschregeln beim Entfernen einer Elternzeile.*

```mermaid
flowchart LR
    Tab["TABLE (Daten)"] --> View["VIEW (gespeicherte Query)"]
    Tab --> Idx["INDEX (schneller Zugriff, langsameres DML)"]
    Seq["SEQUENCE (eindeutige Nummern, Lücken bei ROLLBACK möglich)"] -.-> Tab
```
*Alt-Text: Zusammenspiel von Tabelle, View, Index und Sequence im Schema.*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** Nach `CREATE TABLE e_copy AS SELECT * FROM hr.employees;` lässt sich eine doppelte `employee_id` einfügen. Warum? *(Lösung: `CTAS` kopiert keine `PRIMARY KEY`/`UNIQUE`-Constraints, sondern nur `NOT NULL`.)*
- **Basis:** `CREATE TABLE` mit `PRIMARY KEY` und `CHECK`.
- **Plus:** `VIEW` mit `WITH CHECK OPTION` + `SEQUENCE` + Function-Based Index.
- **Challenge:** Teste `ON DELETE SET NULL` vs. `ON DELETE CASCADE` an zwei verknüpften Tabellen.

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (Schema-Design):** Entwerft gemeinsam zwei verknüpfte Tabellen (`projekte` + `zuweisungen`) mit `PRIMARY KEY`, `FOREIGN KEY (ON DELETE SET NULL)`, `CHECK` und `DEFAULT` und testet bewusst Constraint-Verletzungen.
2. **Paaraufgabe B (View & Sequence):** Erstellt eine `VIEW` mit `WITH CHECK OPTION` und eine `SEQUENCE`; prüft gemeinsam, was nach einem `ROLLBACK` mit `NEXTVAL` passiert.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Definiere für eine deiner typischen Arbeits-Abfragen eine wiederverwendbare `VIEW` (saubere Spaltennamen, `NULL`-Absicherung) und prüfe, welche Spalten für häufige `WHERE`-Filter indiziert werden sollten.
