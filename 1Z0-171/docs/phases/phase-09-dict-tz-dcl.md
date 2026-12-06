# Phase 9: Data Dictionary, Time Zones & Controlling User Access (`L163`–`L178`)

**Exam Domains**: Domain 10 (*Data Dictionary & Time Zones*, 5 %) + Domain 11 (*Controlling User Access*, 5 %)  
**Interactive Studio**: [Phase 9 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-9) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-9) · [Flashcards D10](https://chatelao.github.io/sql-schulung/#flashcards/D10) · [Flashcards D11](https://chatelao.github.io/sql-schulung/#flashcards/D11)

---

## Oracle Data Dictionary (`L163`–`L166`)

### `L163` — `USER_*`, `ALL_*`, `DBA_*` und `DICTIONARY` (`DICT`)
- **Lernziel**: Du wählst für jede Metadaten-Abfrage das passende Data-Dictionary-Präfix. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L163`](https://chatelao.github.io/sql-schulung/#curriculum/L163)

| Präfix | Bereich (Scope) | Wer darf abfragen? |
| :--- | :--- | :--- |
| `USER_*` | Objekte im **Besitz** des aktuellen Users (ohne `OWNER`-Spalte!) | Jeder User |
| `ALL_*` | Eigene Objekte **plus** für den aktuellen User freigegebene Objekte (mit `OWNER`) | Jeder User |
| `DBA_*` | **Alle** Objekte in der gesamten Datenbank | DBA / `SELECT_CATALOG_ROLE` |

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um im Data Dictionary nach allen Views zu suchen, die das Wort `'CONSTRAINT'` im Namen enthalten:
```sql
SELECT table_name
  FROM XXX
 WHERE table_name LIKE '%CONSTRAINT%'
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT table_name
      FROM dictionary
     WHERE table_name LIKE '%CONSTRAINT%'
    ;
    ```
    `DICT` ist das Public Synonym für `DICTIONARY`.

### `L164` — Tables, Columns & Objects inspizieren
- **Lernziel**: Du prüfst bestehende Tabellen, Spalten und Objektstatus per SQL. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L164`](https://chatelao.github.io/sql-schulung/#curriculum/L164)
- **Beispiel (Eigene Objekte)**:
  ```sql
  SELECT object_name
       , object_type
       , status
    FROM user_objects
  ;
  ```
- **Beispiel (Spalten von `MY_EMP`)**:
  ```sql
  SELECT table_name
       , column_name
       , data_type
       , nullable
    FROM user_tab_columns
   WHERE table_name = 'MY_EMP'
  ;
  ```
- **Hinweis**: Tabellennamen stehen im Data Dictionary standardmäßig in **GROSSBUCHSTABEN** (`'MY_EMP'`, nicht `'my_emp'`).

- **Selbstlern-Aufgabe:** Worin unterscheiden sich `USER_TABLES` und `ALL_TABLES`?

??? success "Musterlösung & Erklärung"
    `USER_TABLES` zeigt nur Tabellen, die **dir selbst** gehören (`OWNER = USER`). `ALL_TABLES` zeigt zusätzlich fremde Tabellen, auf die du Leserechte hast (z. B. `SCOTT.EMP`).

### `L165` — Constraints, Views, Sequences & Indexes inspizieren
- **Lernziel**: Du liest Constraint-Typen und Metadaten aus `USER_CONSTRAINTS`, `USER_VIEWS`, `USER_SEQUENCES` und `USER_IND_COLUMNS`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L165`](https://chatelao.github.io/sql-schulung/#curriculum/L165)
- **Beispiel**:
  ```sql
  SELECT constraint_name
       , constraint_type
       , search_condition
       , delete_rule
    FROM user_constraints
   WHERE table_name = 'LAB_TASKS'
  ;
  ```
- **Constraint-Typen**: `P` (Primary Key), `R` (Referential / FK), `U` (Unique), `C` (Check **oder** `NOT NULL`!).

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um den Typ (`P`, `R`, `U`, `C`) aller Constraints deiner Tabelle `MY_EMP` zu prüfen:
```sql
SELECT constraint_name
     , constraint_type
  FROM XXX
 WHERE table_name = 'MY_EMP'
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT constraint_name
         , constraint_type
      FROM user_constraints
     WHERE table_name = 'MY_EMP'
    ;
    ```
    Wichtig: Objektnamen stehen im Dictionary immer in **GROSSBUCHSTABEN**!

### `L166` — Metadaten-Kommentare hinzufügen (`COMMENT ON`)
- **Lernziel**: Du dokumentierst Tabellen und Spalten direkt in der Datenbank. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L166`](https://chatelao.github.io/sql-schulung/#curriculum/L166) · [SQL Ref: COMMENT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/COMMENT.html)
- **Beispiel (Kommentar setzen)**:
  ```sql
  COMMENT ON TABLE my_emp IS 'Writable copy of classic SCOTT.EMP for training';
  ```
- **Beispiel (Kommentar auslesen)**:
  ```sql
  SELECT comments
    FROM user_tab_comments
   WHERE table_name = 'MY_EMP'
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um einen Tabellenkommentar für `my_emp` zu hinterlegen:
```sql
XXX TABLE my_emp IS 'Uebungstabelle fuer DML-Labs';
```

??? success "Musterlösung & Erklärung"
    1. Kommentar setzen:
    ```sql
    COMMENT ON TABLE my_emp IS 'Uebungstabelle fuer DML-Labs';
    ```
    2. Gegenprüfung im Data Dictionary:
    ```sql
    SELECT comments
      FROM user_tab_comments
     WHERE table_name = 'MY_EMP'
    ;
    ```

---

## Time Zones & Interval Data Types (`L167`–`L172`)

### `L167` — `TIMESTAMP`, `TIMESTAMP WITH TIME ZONE`, `TIMESTAMP WITH LOCAL TIME ZONE`
- **Lernziel**: Du unterscheidest Oracles drei Timestamp-Varianten sicher. *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L167`](https://chatelao.github.io/sql-schulung/#curriculum/L167) · [SQL Ref: Data Types](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Data-Types.html)
- `TIMESTAMP(p)`: Genauigkeit der Sekundenbruchteile (`0`–`9`, Standard `6`).
- `TIMESTAMP WITH TIME ZONE`: speichert exakt die Zeitzonenregion oder den Offset (`+02:00`, `Europe/Berlin`).
- `TIMESTAMP WITH LOCAL TIME ZONE`: normalisiert beim Speichern auf **`DBTIMEZONE`** und rechnet bei der Abfrage dynamisch in **`SESSIONTIMEZONE`** um!
- **Beispiel**:
  ```sql
  CREATE TABLE events_tz (
      event_id   NUMBER(6)
    , ts_plain   TIMESTAMP(3)
    , ts_tz      TIMESTAMP WITH TIME ZONE
    , ts_local   TIMESTAMP WITH LOCAL TIME ZONE
  );
  ```

- **Selbstlern-Aufgabe:** Welcher Unterschied besteht zwischen `TIMESTAMP WITH TIME ZONE` und `TIMESTAMP WITH LOCAL TIME ZONE`?

??? success "Musterlösung & Erklärung"
    `WITH TIME ZONE` speichert die übergebene Zeitzone mit ab. `WITH LOCAL TIME ZONE` normalisiert auf die DB-Zeitzone und zeigt beim `SELECT` immer die Zeitzone der abfragenden Session.

### `L168a` — `CURRENT_DATE` (Session-Datum vs. `SYSDATE`)
- **Lernziel**: Du gibst Datum und Uhrzeit als `DATE` in der aktuellen `SESSIONTIMEZONE` zurück. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L168`](https://chatelao.github.io/sql-schulung/#curriculum/L168) · [SQL Ref: CURRENT_DATE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CURRENT_DATE.html)

| Function | Rückgabetyp | Verwendete Time Zone |
| :--- | :--- | :--- |
| `SYSDATE` | `DATE` | Host-OS-Uhr des Datenbankservers |
| `CURRENT_DATE` | `DATE` | `SESSIONTIMEZONE` |
| `SYSTIMESTAMP` | `TIMESTAMP WITH TIME ZONE` | Host-OS-Uhr des Datenbankservers |
| `CURRENT_TIMESTAMP` | `TIMESTAMP WITH TIME ZONE` | `SESSIONTIMEZONE` |
| `LOCALTIMESTAMP` | `TIMESTAMP` (ohne TZ!) | `SESSIONTIMEZONE` |

- **Beispiel**:
  ```sql
  SELECT CURRENT_DATE
       , SYSDATE
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Warum unterscheiden sich `SYSDATE` und `CURRENT_DATE` manchmal um mehrere Stunden?

??? success "Musterlösung & Erklärung"
    `SYSDATE` liefert Datum/Uhrzeit des **Datenbank-Servers**; `CURRENT_DATE` liefert Datum/Uhrzeit als `DATE` in der **`SESSIONTIMEZONE`** des Clients.

### `L168b` — `CURRENT_TIMESTAMP`
- **Lernziel**: Du liest die Session-Zeit inklusive Sekundenbruchteilen und Zeitzone als `TIMESTAMP WITH TIME ZONE`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L168`](https://chatelao.github.io/sql-schulung/#curriculum/L168) · [SQL Ref: CURRENT_TIMESTAMP](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/CURRENT_TIMESTAMP.html)
- **Beispiel**:
  ```sql
  SELECT CURRENT_TIMESTAMP
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um die aktuelle Zeit der Client-Session inklusive Zeitzonen-Offset und Sekundenbruchteilen auszugeben:
```sql
SELECT XXX
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT CURRENT_TIMESTAMP
      FROM dual
    ;
    ```

### `L168c` — `LOCALTIMESTAMP`
- **Lernziel**: Du erhältst die Session-Zeit als `TIMESTAMP` ohne Zeitzonen-Anhang. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L168`](https://chatelao.github.io/sql-schulung/#curriculum/L168) · [SQL Ref: LOCALTIMESTAMP](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/LOCALTIMESTAMP.html)
- **Beispiel**:
  ```sql
  SELECT LOCALTIMESTAMP
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um das aktuelle Session-Datum als `TIMESTAMP` **ohne** Zeitzonen-Information abzurufen:
```sql
SELECT XXX
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT LOCALTIMESTAMP
      FROM dual
    ;
    ```
    Im Gegensatz zu `CURRENT_TIMESTAMP` (`TIMESTAMP WITH TIME ZONE`) liefert `LOCALTIMESTAMP` den Datentyp `TIMESTAMP`.

### `L169a` — `DBTIMEZONE`
- **Lernziel**: Du prüfst die konfigurierte Zeitzone der Datenbank (relevant für `TIMESTAMP WITH LOCAL TIME ZONE`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L169`](https://chatelao.github.io/sql-schulung/#curriculum/L169) · [SQL Ref: DBTIMEZONE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/DBTIMEZONE.html)
- **Beispiel**:
  ```sql
  SELECT DBTIMEZONE
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um die Zeitzone der Datenbank auszugeben:
```sql
SELECT XXX
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT DBTIMEZONE
      FROM dual
    ;
    ```

### `L169b` — `SESSIONTIMEZONE` & `ALTER SESSION SET TIME_ZONE`
- **Lernziel**: Du liest und änderst die Zeitzone deiner aktuellen Client-Session. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L169`](https://chatelao.github.io/sql-schulung/#curriculum/L169) · [SQL Ref: SESSIONTIMEZONE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SESSIONTIMEZONE.html)
- **Beispiel (Session-Zeitzone ändern)**:
  ```sql
  ALTER SESSION SET TIME_ZONE = '+02:00';
  ```
- **Beispiel (Session-Zeitzone prüfen)**:
  ```sql
  SELECT SESSIONTIMEZONE
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um deine Session-Zeitzone auf `'Europe/Zurich'` umzustellen (danach kannst du `SELECT CURRENT_TIMESTAMP FROM dual;` ausführen):
```sql
ALTER SESSION SET XXX = 'Europe/Zurich';
```

??? success "Musterlösung & Erklärung"
    1. Session-Zeitzone setzen:
    ```sql
    ALTER SESSION SET TIME_ZONE = 'Europe/Zurich';
    ```
    2. Gegenprüfung:
    ```sql
    SELECT CURRENT_TIMESTAMP
      FROM dual
    ;
    ```

### `L169c` — `TZ_OFFSET`
- **Lernziel**: Du ermittelst den aktuellen UTC-Offset einer Zeitzonenregion per Name. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L169`](https://chatelao.github.io/sql-schulung/#curriculum/L169) · [SQL Ref: TZ_OFFSET](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TZ_OFFSET.html)
- **Beispiel**:
  ```sql
  SELECT TZ_OFFSET('America/New_York') AS ny_offset
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um den Offset der Zeitzone `'Europe/Berlin'` (oder einer Region deiner Wahl) zu ermitteln:
```sql
SELECT TZ_OFFSET('XXX') AS offset_wert
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TZ_OFFSET('Europe/Berlin') AS offset_wert
      FROM dual
    ;
    ```

### `L169d` — `FROM_TZ`
- **Lernziel**: Du versiehst einen `TIMESTAMP` ohne Zeitzone explizit mit einer Zeitzone (`TIMESTAMP WITH TIME ZONE`). *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L169`](https://chatelao.github.io/sql-schulung/#curriculum/L169) · [SQL Ref: FROM_TZ](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/FROM_TZ.html)
- **Beispiel**:
  ```sql
  SELECT FROM_TZ(TIMESTAMP '2026-11-19 09:00:00', 'UTC') AS ts_utc
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um den `TIMESTAMP '2026-11-19 09:00:00'` mit der Zeitzone `'Europe/Berlin'` zu versehen:
```sql
SELECT XXX(TIMESTAMP '2026-11-19 09:00:00', 'Europe/Berlin') AS ts_berlin
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT FROM_TZ(TIMESTAMP '2026-11-19 09:00:00', 'Europe/Berlin') AS ts_berlin
      FROM dual
    ;
    ```

### `L170a` — `INTERVAL YEAR TO MONTH`
- **Lernziel**: Du addierst und subtrahierst Jahres- und Monatsabstände exakt per Intervall-Literal. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L170`](https://chatelao.github.io/sql-schulung/#curriculum/L170)
- **Beispiel**:
  ```sql
  SELECT DATE '2026-01-15' + INTERVAL '1-6' YEAR TO MONTH AS plus_18m
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um genau **1 Jahr und 6 Monate** zu `SYSDATE` zu addieren:
```sql
SELECT SYSDATE + INTERVAL '1-6' XXX
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SYSDATE + INTERVAL '1-6' YEAR TO MONTH
      FROM dual
    ;
    ```

### `L170b` — `INTERVAL DAY TO SECOND`
- **Lernziel**: Du addierst und subtrahierst exakte Tage, Stunden, Minuten und Sekunden per Intervall-Literal. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L170`](https://chatelao.github.io/sql-schulung/#curriculum/L170)
- **Beispiel**:
  ```sql
  SELECT SYSTIMESTAMP + INTERVAL '3 04:30:00' DAY TO SECOND AS plus_3d_4h30m
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um genau **2 Tage und 5 Stunden** zu `SYSTIMESTAMP` zu addieren:
```sql
SELECT SYSTIMESTAMP + INTERVAL '2 05:00:00' XXX
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT SYSTIMESTAMP + INTERVAL '2 05:00:00' DAY TO SECOND
      FROM dual
    ;
    ```

### `L171a` — `EXTRACT`
- **Lernziel**: Du extrahierst einzelne Datums- und Zeitkomponenten (`YEAR`, `MONTH`, `DAY`, `HOUR` ...) per ANSI-Syntax. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L171`](https://chatelao.github.io/sql-schulung/#curriculum/L171) · [SQL Ref: EXTRACT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/EXTRACT-datetime.html)
- **Beispiel**:
  ```sql
  SELECT ename
       , EXTRACT(YEAR FROM hiredate)  AS yr
       , EXTRACT(MONTH FROM hiredate) AS mo
    FROM scott.emp
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um nur das Jahr aus `SYSDATE` per ANSI-Funktion zu extrahieren:
```sql
SELECT XXX(YEAR FROM SYSDATE)
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT EXTRACT(YEAR FROM SYSDATE)
      FROM dual
    ;
    ```
    Für `HOUR`/`MINUTE`/`SECOND` benötigt `EXTRACT` einen `TIMESTAMP` (nicht `DATE`).

### `L171b` — `TO_TIMESTAMP`
- **Lernziel**: Du wandelst einen formatierten Datum/Zeit-String in einen `TIMESTAMP`-Wert um. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L171`](https://chatelao.github.io/sql-schulung/#curriculum/L171) · [SQL Ref: TO_TIMESTAMP](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_TIMESTAMP.html)
- **Beispiel**:
  ```sql
  SELECT TO_TIMESTAMP('2026-11-19 14:30:05.250', 'YYYY-MM-DD HH24:MI:SS.FF3') AS ts_wert
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um `'19.11.2026 09:15:00'` in einen `TIMESTAMP` umzuwandeln:
```sql
SELECT XXX('19.11.2026 09:15:00', 'DD.MM.YYYY HH24:MI:SS') AS ergebnis
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TO_TIMESTAMP('19.11.2026 09:15:00', 'DD.MM.YYYY HH24:MI:SS') AS ergebnis
      FROM dual
    ;
    ```

### `L171c` — `TO_YMINTERVAL`
- **Lernziel**: Du konvertierst eine Zeichenkette (`'YY-MM'`) in ein `INTERVAL YEAR TO MONTH`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L171`](https://chatelao.github.io/sql-schulung/#curriculum/L171) · [SQL Ref: TO_YMINTERVAL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_YMINTERVAL.html)
- **Beispiel**:
  ```sql
  SELECT DATE '2026-01-15' + TO_YMINTERVAL('02-03') AS plus_2y_3m
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um auf `DATE '2026-01-15'` dynamisch 1 Jahr und 6 Monate aufzuschlagen:
```sql
SELECT DATE '2026-01-15' + XXX('01-06') AS ziel_datum
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT DATE '2026-01-15' + TO_YMINTERVAL('01-06') AS ziel_datum
      FROM dual
    ;
    ```
    Ergebnis: `2027-07-15`.

### `L171d` — `TO_DSINTERVAL`
- **Lernziel**: Du konvertierst eine Zeichenkette (`'D HH:MI:SS'`) in ein `INTERVAL DAY TO SECOND`. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L171`](https://chatelao.github.io/sql-schulung/#curriculum/L171) · [SQL Ref: TO_DSINTERVAL](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/TO_DSINTERVAL.html)
- **Beispiel**:
  ```sql
  SELECT SYSTIMESTAMP + TO_DSINTERVAL('0 04:30:00') AS plus_4h30m
    FROM dual
  ;
  ```

- **Selbstlern-Aufgabe:** Ersetze `XXX`, um zu `TIMESTAMP '2026-11-19 08:00:00'` per Funktion **3 Tage und 2 Stunden** zu addieren:
```sql
SELECT TIMESTAMP '2026-11-19 08:00:00' + XXX('3 02:00:00') AS ende
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT TIMESTAMP '2026-11-19 08:00:00' + TO_DSINTERVAL('3 02:00:00') AS ende
      FROM dual
    ;
    ```

### `L172` — Global Flight Schedule Time-Zone Lab
- **Lernziel**: Du berechnest internationale Abflug- und Ankunftszeiten über Zeitzonen hinweg. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L172`](https://chatelao.github.io/sql-schulung/#curriculum/L172)
- **Selbstlern-Aufgabe**: Ein Flug startet am `2026-11-19 10:00:00` in `'Europe/Berlin'` und dauert `9 Stunden 15 Minuten` (`TO_DSINTERVAL('0 09:15:00')`). Berechne die Ankunftszeit in `'America/New_York'` mittels `FROM_TZ`, `+ TO_DSINTERVAL(...)` und `AT TIME ZONE`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT (FROM_TZ(TIMESTAMP '2026-11-19 10:00:00', 'Europe/Berlin') + TO_DSINTERVAL('0 09:15:00')) AT TIME ZONE 'America/New_York' AS arrival_ny
      FROM dual
    ;
    ```
    Ergebnis: `2026-11-19 13:15:00 AMERICA/NEW_YORK` (6 Stunden Zeitdifferenz!).

---

## Controlling User Access — DCL (`L173`–`L178`)

### `L173` — System Privileges vs. Object Privileges
- **Lernziel**: Du unterscheidest Datenbank-Fähigkeiten (`CREATE SESSION`, `CREATE TABLE`) von Objekt-Rechten (`SELECT`, `UPDATE (sal)`). *(Bloom: Verstehen)*
- **Studio-Link**: [Tracker `L173`](https://chatelao.github.io/sql-schulung/#curriculum/L173) · [SQL Ref: GRANT](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/GRANT.html)

- **Selbstlern-Aufgabe:** Ordne zu: Ist `CREATE VIEW` ein System- oder ein Objektprivileg? Und `SELECT ON scott.emp`?

??? success "Musterlösung & Erklärung"
    - `CREATE VIEW` → **Systemprivileg** (Fähigkeit, ein Objekt zu erstellen)
    - `SELECT ON scott.emp` → **Objektprivileg** (Zugriff auf ein bestimmtes Objekt)

### `L174` — Users anlegen, Passwörter ändern & Roles
- **Lernziel**: Du erstellst User und Roles und weist Rechte gebündelt zu. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L174`](https://chatelao.github.io/sql-schulung/#curriculum/L174)
- **Beispiele** *(erfordern DBA-/Admin-Rechte; ersetze Usernamen/Passwörter nach Bedarf — `XXX` bei Übungs-Usern)*:
  1. User anlegen:
  ```sql
  CREATE USER alice IDENTIFIED BY "Secret123!";
  ```
  2. Role anlegen:
  ```sql
  CREATE ROLE hr_reader;
  ```
  3. Login-Recht der Role geben:
  ```sql
  GRANT CREATE SESSION TO hr_reader;
  ```
  4. Role dem User zuweisen:
  ```sql
  GRANT hr_reader TO alice;
  ```
  5. Passwort ändern:
  ```sql
  ALTER USER alice IDENTIFIED BY "NewSecret456!";
  ```

- **Selbstlern-Aufgabe:** Was fehlt nach `CREATE USER u1 IDENTIFIED BY secret;` noch, damit `u1` sich einloggen kann?

??? success "Musterlösung & Erklärung"
    Das Systemprivileg **`GRANT CREATE SESSION TO u1;`** (oder eine Role wie `CONNECT`, die `CREATE SESSION` enthält).

### `L175` — `WITH GRANT OPTION` vs. `WITH ADMIN OPTION`
- **Lernziel**: Du vergibst weitergebbare Rechte mit der jeweils richtigen Klausel. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L175`](https://chatelao.github.io/sql-schulung/#curriculum/L175)
- **Beispiel (Objektprivileg)**:
  ```sql
  GRANT SELECT ON my_emp TO alice WITH GRANT OPTION;
  ```
- **Beispiel (Systemprivileg / Role)**:
  ```sql
  GRANT CREATE TABLE TO alice WITH ADMIN OPTION;
  ```

- **Selbstlern-Aufgabe:** Welche Option gehört zu Systemprivilegien und welche zu Objektprivilegien?

??? success "Musterlösung & Erklärung"
    - Systemprivilegien: **`WITH ADMIN OPTION`**
    - Objektprivilegien: **`WITH GRANT OPTION`**

### `L176` — Die kritische `REVOKE`-Kaskadenregel (Prüfungsliebling!)
- **Lernziel**: Du sagst bei mehrstufigen Rechteketten sofort voraus, wer sein Recht behält und wer es verliert. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L176`](https://chatelao.github.io/sql-schulung/#curriculum/L176) · [SQL Ref: REVOKE](https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/REVOKE.html)

!!! warning "1Z0-171 Exam Trap (Kaskadenregel)"
    - **Object Privilege (`WITH GRANT OPTION`)**: Bei `SYS → Alice → Bob` **KASKADIERT** `REVOKE SELECT ON ... FROM alice` und entzieht das Recht automatisch auch **Bob**!
    - **System Privilege (`WITH ADMIN OPTION`)**: Bei `SYS → Alice → Bob` **KASKADIERT** `REVOKE CREATE TABLE FROM alice` **NICHT** – **Bob behält `CREATE TABLE`**!

- **Selbstlern-Aufgabe:** User A gibt `SELECT ON t` `WITH GRANT OPTION` an B; B gibt `SELECT ON t` an C. Was passiert nach `REVOKE SELECT ON t FROM B`?

??? success "Musterlösung & Erklärung"
    **Kaskade:** Sowohl **B als auch C** verlieren `SELECT ON t` sofort! (Bei einem Systemprivileg mit `WITH ADMIN OPTION` würde C sein Recht hingegen behalten.)

### `L177`–`L178` — Multi-User Privilege Cascade Lab (3-User-Drehbuch)
- **Lernziel**: Du testest die Kaskadenregel praktisch in zwei Varianten (PDB / OCI Always Free) oder vollziehst das Drehbuch im Kopf nach. *(Bloom: Anwenden)*
- **Studio-Link**: [Tracker `L177`](https://chatelao.github.io/sql-schulung/#curriculum/L177) · [Tracker `L178`](https://chatelao.github.io/sql-schulung/#curriculum/L178)

| Schritt | Ausgeführt als | SQL-Befehl | Erwartetes Ergebnis |
| :---: | :---: | :--- | :--- |
| **1** | `ADMIN` / `SYS` | `GRANT CREATE TABLE TO alice WITH ADMIN OPTION;` | `alice` darf Tabellen erstellen & Recht weitergeben |
| **2** | `alice` | `GRANT CREATE TABLE TO bob;` | `bob` darf Tabellen erstellen |
| **3** | `ADMIN` / `SYS` | `REVOKE CREATE TABLE FROM alice;` | `alice` verliert es, **`bob` behält es!** |
| **4** | `ADMIN` / `SYS` | `GRANT SELECT ON scott.emp TO alice WITH GRANT OPTION;` | `alice` darf `scott.emp` abfragen & weitergeben |
| **5** | `alice` | `GRANT SELECT ON scott.emp TO bob;` | `bob` darf `scott.emp` abfragen |
| **6** | `ADMIN` / `SYS` | `REVOKE SELECT ON scott.emp FROM alice;` | **Sowohl `alice` als auch `bob` verlieren `SELECT`!** |

- **Selbstlern-Aufgabe:** Spiele das 3-User-DCL-Drehbuch in `docs/labs/phase-09-dict-tz-dcl.sql` durch (oder mit `student_0X_peer`) und prüfe `USER_TAB_PRIVS`.

??? success "Musterlösung & Erklärung"
    Nach dem `REVOKE` bei Objektprivilegien verschwindet der Eintrag von User C ebenfalls aus den Privileg-Views.

---

### Visuelle Orientierung: Data Dictionary, Zeitzonen & DCL-Kaskaden

```mermaid
flowchart TD
    DBA["DBA_* (gesamte Datenbank, DBA-Rechte nötig)"] --> ALL["ALL_* (eigene + fremde mit Berechtigung)"]
    ALL --> USR["USER_* (nur eigene Objekte)"]
```
*Alt-Text: Schichtenmodell des Oracle Data Dictionary von USER_* über ALL_* bis DBA_*.*

```mermaid
flowchart LR
    TS["TIMESTAMP (ohne Zone)"] --> TSTZ["TIMESTAMP WITH TIME ZONE (speichert Zone explizit)"]
    TS --> TSLTZ["TIMESTAMP WITH LOCAL TIME ZONE (normalisiert auf DB-Zone, zeigt Session-Zone)"]
```
*Alt-Text: Unterschied zwischen TIMESTAMP, TIMESTAMP WITH TIME ZONE und TIMESTAMP WITH LOCAL TIME ZONE.*

```mermaid
flowchart LR
    A["SYS / Besitzer"] -->|GRANT SELECT WITH GRANT OPTION| B["User B"]
    B -->|GRANT SELECT| C["User C"]
    A -.->|REVOKE SELECT FROM B| K["User C verliert SELECT ebenfalls (Kaskade)!"]
```
*Alt-Text: Kaskadierendes REVOKE bei Objektprivilegien mit WITH GRANT OPTION (im Gegensatz zu Systemprivilegien).*

---

## Gemischtes Training & Differenzierung (Basis / Plus / Challenge)

- **Analyse-Aufgabe (Bloom: Analysieren):** A gibt `SELECT ON t` `WITH GRANT OPTION` an B, B an C. A führt `REVOKE SELECT ON t FROM B` aus. Wer behält das Recht? *(Lösung: Niemand — Objektprivilegien kaskadieren beim `REVOKE` und entziehen C das Recht mit.)*
- **Basis:** Suche eigene Tabellen und Constraints in `USER_TABLES` / `USER_CONSTRAINTS`.
- **Plus:** Vergleiche `SYSDATE` mit `CURRENT_TIMESTAMP` nach `ALTER SESSION SET TIME_ZONE = 'America/New_York'`.
- **Challenge:** Protokolliere den DCL-Kaskaden-Test mit `student_0X_peer`.

## Hybrid-Paaraufgaben (3 gemischte Paare: Remote + Vor Ort)

1. **Paaraufgabe A (Data-Dictionary-Schnitzeljagd):** Findet ausschliesslich über `USER_TABLES`, `USER_TAB_COLUMNS` und `USER_CONSTRAINTS` heraus, welche Fremdschlüssel auf eure Testtabellen zeigen.
2. **Paaraufgabe B (DCL-Kaskade mit `student_0X_peer`):** Ein Partner loggt sich als `student_0X` ein, der andere als `student_0X_peer`. Testet `GRANT SELECT ... WITH GRANT OPTION` und beobachtet das Verhalten nach `REVOKE`.

## Praxis-Transfer in deinen Arbeitsalltag (Firmenbezug)

- **Aufgabe:** Analysiere ein globales Zeitzonen-Szenario aus deiner Firma (z. B. UTC-Server vs. Lokalzeit Zürich/Berlin) mit `TIMESTAMP WITH TIME ZONE` vs. `WITH LOCAL TIME ZONE` und prüfe über `ALL_TAB_COLUMNS` die Datentypen eurer Produktiv-Tabellen.
