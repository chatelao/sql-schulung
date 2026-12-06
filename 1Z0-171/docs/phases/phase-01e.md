# Phase 1e: 🔍 Detektei SCOTT & HR — 20 Fälle in Daten (`L001`–`L020`)

<div class="p1-variant-theme p1-theme-e" aria-hidden="true"></div>

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/" class="is-active">1e 🔍 Detektei</a>
</div>

Willkommen in unserer kleinen **Daten-Detektei SCOTT & HR**! Als Chef-Ermittler begrüße ich dich herzlich an deinem neuen Schreibtisch. Gute SQL-Profis sind im Herzen neugierige Detektive: Sie schauen genau auf die Beweisstücke, lassen sich von `NULL` nicht hinters Licht führen und wissen immer, wo ein `ORA-`-Hinweis hindeutet.

In **4 Fallakten mit 20 knackigen Fällen** lösen wir zusammen erst ein *Muster-Indiz (Lernbeispiel)* und übergeben dir direkt danach einen *leicht abgewandelten Anschlussfall*. Am Ende jeder Akte hängt ein **Spick-Poster** für deinen Schreibtisch!

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` → `HR` · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1e" data-mode="cases" data-total="20">
  <div class="p1-hud-top">
    <div class="p1-hud-title">🔍 Fallakten-Pinnwand (Phase 1)</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 20 Fälle gelöst</span>
      <span class="p1-hud-rank" data-p1-rank>Praktikant:in ☕</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="20" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">📁 Akte I: Aufnahme</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">📁 Akte II: Spuren im Schema</span>
    <span class="p1-badge" data-requires="L009,L010,L011,L012">📁 Akte III: Tatort Oracle</span>
    <span class="p1-badge" data-requires="L013,L014,L015,L016,L017,L018,L019,L020">📁 Akte IV: Verhör & Abschluss</span>
  </div>
  <div class="p1-hud-footer">
    <span class="p1-feedback" data-p1-feedback aria-live="polite">Stemple jede gelöste Akte ab — dein Ermittlungsstand bleibt lokal gespeichert.</span>
    <button type="button" class="p1-reset-btn" data-p1-reset>Pinnwand leeren</button>
  </div>
</div>

---

## 📁 Akte I: Die Aufnahme & ehrliche Spurenlage (`L001`–`L002`)

### `L001` — Fall #01: Die Start-Aufnahme (`CP-0`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 45 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L001">Studio <code>L001</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0">Checkpoint <code>CP-0</code> ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #01</strong> — Unverfälschte Bestandsaufnahme vor der ersten Ermittlung</span>
  <span class="p1-stamp">Akte I</span>
</div>

**Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**: Ein guter Ermittler fälscht niemals das Ausgangsprotokoll. Lies zuerst 10 Minuten den [Selbststudium-Leitfaden](../getting-started/self-study-guide.md) und schau dir an, wie in `CP-0` zu jeder Antwort auch die eigene Sicherheit (`1/5` bis `5/5`) notiert wird.

!!! tip "Ermittler-Kodex"
    Schlage während `CP-0` **nichts** nach! Raten ist ausdrücklich erwünscht (erwarteter Startwert: `10–25 %`), damit jeder echte Lernzuwachs bis `CP-5` sichtbar wird.

**📝 Dein Anschlussfall**: Öffne **[`CP-0` im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)**, löse alle 22 Fragen + 3 SQL Tasks ohne Nachschlagen (25–30 Min.), bewerte ehrlich dein Vertrauen je Domain und reiche ein.

??? tip "🔍 Lupe / Ermittlungshinweis"
    Bei `CP-0` gibt es keine „schlechte“ Startzahl — je ehrlicher du rätst, desto klarer zeigt dein Detektiv-Radar später den Fortschritt an.

??? success "Musterlösung & Erklärung"
    Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit deine Fortschrittskurve sauber messbar bleibt.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L001" data-label-todo="📁 Fall #01 zu den Akten" data-label-done="✅ Fall #01 gelöst">📁 Fall #01 zu den Akten</button>
</div>

### `L002` — Fall #02: Das Rätsel der blinden Flecken

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 15 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L002">Studio <code>L002</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0"><code>CP-0</code> Reflexion ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #02</strong> — Auswertung von Bauchgefühl (Confidence) vs. Fakten (Score)</span>
  <span class="p1-stamp">Akte I</span>
</div>

**Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**: Wenn in einem Fall `Confidence = 4/5`, aber `Score = 0 %` steht, hast du ein besonders spannendes Indiz entdeckt: einen **falschen Reflex** (z. B. `WHERE comm = NULL`), den wir ganz gezielt entlarven können.

**📝 Dein Anschlussfall**:
1. Fülle die 4 Reflexionsfragen unter `CP-0` aus und exportiere deinen Snapshot (`.json`).
2. Markiere die **2 Domains** mit dem größten Abstand zwischen Confidence und Score und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) dein Wochenpensum (`6`, `10` oder `40` Lektionen).

??? tip "🔍 Lupe / Ermittlungshinweis"
    Sichere die `.json`-Datei wie ein erstes Beweisstück in deinem Kursordner — nach Phase 2 (`CP-1`) vergleichen wir sie direkt!

??? success "Musterlösung & Erklärung"
    Typische Einsteiger-Lücke: `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log bleibt im Studio sicher gespeichert.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L002" data-label-todo="📁 Fall #02 zu den Akten" data-label-done="✅ Fall #02 gelöst">📁 Fall #02 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte I — Dein Ermittlungs-Start</div>
  <strong>1.</strong> <code>CP-0</code> ist ein ehrliches Vorher-Foto (<code>10–25 %</code> völlig normal, niemals spicken!).<br>
  <strong>2.</strong> Hohe Sicherheit + falscher Score = goldwertes Lernziel (blinder Fleck).<br>
  <strong>3.</strong> Konstantes Wochenpensum (<code>6</code> oder <code>10</code> Lektionen) schlägt jeden Einmal-Sprint.
</div>

---

## 📁 Akte II: Spuren im Datenmodell (`L003`–`L008`)

### `L003` — Fall #03: Der verschwundene Standort `DALLAS`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L003">Studio <code>L003</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #03</strong> — Tatort Excel-Liste: Warum sich Daten plötzlich widersprechen</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel)**: In einer breiten Excel-Liste steht `'DALLAS'` fünfmal neben `RESEARCH`. Zieht Abteilung 20 nach `'AUSTIN'` um und eine Zeile wird übersehen, hat dieselbe Abteilung plötzlich zwei Städte (**Update-Anomalie**). Im RDBMS steht `'DALLAS'` exakt **1×** in `SCOTT.DEPT` (**Single Source of Truth**).

| Tatort Excel (alles gemischt) | Sichere Asservatenkammer (`DEPT` + `EMP`) |
| :--- | :--- |
| `'DALLAS'` wird 5× dupliziert | `'DALLAS'` liegt **1×** in `SCOTT.DEPT` (`deptno = 20`) |
| Zwei Kopien weichen voneinander ab | **Single Source of Truth** für alle Abfragen |

**📝 Dein Anschlussfall**: In der alten Excel-Liste wird zusätzlich der letzte Mitarbeiter der Abteilung `OPERATIONS` entlassen und seine Zeile gelöscht. Welche **2 Datenverluste bzw. Fehler** entstehen dort im Gegensatz zu `SCOTT.DEPT`?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Prüfe, was bei einer flachen Liste mit `DEPTNO 40` und `BOSTON` passiert, wenn kein Mitarbeiter mehr in dieser Abteilung existiert.

??? success "Musterlösung & Erklärung"
    1. **Lösch-Anomalie**: Mit dem letzten Mitarbeiter gehen auch `40`, `OPERATIONS` und `BOSTON` verloren. In `SCOTT.DEPT` bleibt `DEPT 40` dagegen vollständig erhalten!
    2. **Redundanz / Inkonsistenz**: Bei mehreren Personen kann der Stadtname leicht unterschiedlich getippt werden (`Dallas` vs. `DALLAS`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L003" data-label-todo="📁 Fall #03 zu den Akten" data-label-done="✅ Fall #03 gelöst">📁 Fall #03 zu den Akten</button>
</div>

### `L004` — Fall #04: Die falsche Identität (`Primary Key`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L004">Studio <code>L004</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #04</strong> — Fingerabdruck jeder Tabellenzeile</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel)**: In der **Table** `SCOTT.DEPT` bildet jede **Row** eine Abteilung und jede **Column** ein Merkmal (`DEPTNO`, `DNAME`, `LOC`). Der **Primary Key (PK)** `DEPTNO` (`10, 20, 30, 40`) ist der unverwechselbare Fingerabdruck: ==niemals doppelt, niemals `NULL`==.

**📝 Dein Anschlussfall**: Schau ins Beweisstück [`SCOTT/TIGER`](../schemas/scott-tiger.md#emp-14-rows): Alle 14 Namen (`ENAME`) sind dort aktuell einmalig. Warum darf der Personalchef `ENAME` trotzdem **nicht** zum Primary Key machen?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Was passiert nächste Woche, wenn ein weiterer Bewerber namens `SMITH` eingestellt wird?

??? success "Musterlösung & Erklärung"
    Zwei Mitarbeitende können denselben Nachnamen haben (z. B. ein zweiter `SMITH`). Ein Primary Key muss fachlich und technisch dauerhaft eindeutig sein — darum trägt `SCOTT.EMP` die künstliche Nummer `EMPNO` (`7369`..`7934`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L004" data-label-todo="📁 Fall #04 zu den Akten" data-label-done="✅ Fall #04 gelöst">📁 Fall #04 zu den Akten</button>
</div>

### `L005` — Fall #05: Wer ist `SMITH`s geheimer Chef? (`Foreign Key`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L005">Studio <code>L005</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #05</strong> — Verweise prüfen &amp; Geister-Abteilungen abweisen</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*

**🔎 Muster-Ermittlung (Lernbeispiel)**: Die Spalte `EMP.DEPTNO` ist ein **Foreign Key (FK)** auf `DEPT.DEPTNO`. Dank **Referential Integrity** lehnt Oracle jeden Falschverweis (z. B. `deptno = 99`) sofort ab, solange Abteilung `99` in `DEPT` nicht existiert.

**📝 Dein Anschlussfall**: In der Akte [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows) existiert eine zweite Foreign-Key-Spalte, die nicht auf `DEPT`, sondern zurück in *dieselbe* Tabelle `EMP` (`EMPNO`) verweist. Welche Spalte ist es, und wer ist damit der Chef von `SMITH`?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Notiere bei `SMITH` (`7369`) den Wert in `MGR` und suche diese Nummer in der Spalte `EMPNO`!

??? success "Musterlösung & Erklärung"
    `MGR` (Manager-ID) verweist auf `EMPNO` des Vorgesetzten: `SMITH` hat `MGR = 7902` → das ist **`FORD`**! Nur `KING` hat `MGR = NULL`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L005" data-label-todo="📁 Fall #05 zu den Akten" data-label-done="✅ Fall #05 gelöst">📁 Fall #05 zu den Akten</button>
</div>

### `L006` — Fall #06: Spur der Krähenfüße (`ERD`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L006">Studio <code>L006</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #06</strong> — Lagepläne im Crow's-Foot-Stil entziffern</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*

```mermaid
erDiagram
    DEPT ||--o{ EMP : "hat Mitarbeiter"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen DEPT (||) und EMP (o{).*

**🔎 Muster-Ermittlung (Lernbeispiel)**: Aus diesem Lageplan liest du exakt ab: Links `||` bei `DEPT` = **genau ein** Department; rechts `o{` bei `EMP` = **null, ein oder viele** Employees (weshalb `DEPT 40` auch leer sein darf!).

**📝 Dein Anschlussfall**: Im [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) steht die Spur `LOCATIONS ||--o{ DEPARTMENTS`. Was bedeutet das fachlich für Standorte und Abteilungen?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Lies von links (`LOCATIONS`) nach rechts (`o{ DEPARTMENTS`): Wie viele Abteilungen passen an einen Standort?

??? success "Musterlösung & Erklärung"
    An einem Standort (`LOCATION`) können **0, 1 oder viele** Abteilungen (`DEPARTMENTS`) sitzen; jede Abteilung gehört genau zu einem Standort.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L006" data-label-todo="📁 Fall #06 zu den Akten" data-label-done="✅ Fall #06 gelöst">📁 Fall #06 zu den Akten</button>
</div>

### `L007` — Fall #07: Vom Lageplan zum Fahndungsbefehl (`SELECT`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L007">Studio <code>L007</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #07</strong> — Direkte 1Z0-171-Übersetzung von ERD zu SQL</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*

!!! warning "1Z0-171 Exam Trap"
    Verwechsle **Entity** und **Attribute** nicht mit einzelnen Zeilen: Eine **Row** ist eine *Instanz* einer Entity, keine Tabellenspalte!

**🔎 Muster-Ermittlung (Lernbeispiel)**: **Entity** (`DEPT`) → Table (`FROM scott.dept`); **Attribute** (`dname`, `loc`) → Columns (`SELECT dname, loc`); **Relationship** → Join (`ON ...`).
```sql
SELECT dname
     , loc
  FROM scott.dept
;
```

**📝 Dein Anschlussfall (Lückentext)**: Übersetze `SCOTT.EMP` in einen Fahndungsbefehl, der Name (`ename`) und Abteilungsnummer (`deptno`) aller 14 Personen liefert:
```sql
SELECT ___
     , ___
  FROM scott.___
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Zwei Attribute nach `SELECT`, eine Entity nach `FROM scott.`!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    `EMP` enthält den Foreign Key `DEPTNO`, der auf `DEPT.DEPTNO` zeigt (`14 Zeilen`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L007" data-label-todo="📁 Fall #07 zu den Akten" data-label-done="✅ Fall #07 gelöst">📁 Fall #07 zu den Akten</button>
</div>

### `L008` — Fall #08: Der unwiderrufliche `TRUNCATE`-Vorfall

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Grundlagen</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L008">Studio <code>L008</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #08</strong> — Warum sich manche Befehle nie wieder zurückspulen lassen</span>
  <span class="p1-stamp">Akte II</span>
</div>

**Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE (Auto-Commit!)"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) inklusive Auto-Commit-Hinweis.*

**🔎 Muster-Ermittlung (Lernbeispiel)**:

| Familie | Name | Befehle | Auto-Commit? |
| :--- | :--- | :--- | :---: |
| **DML** | Data Manipulation | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Nein |
| **DDL** | Data Definition | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | **Ja** |
| **DCL** | Data Control | `GRANT`, `REVOKE` | **Ja** |
| **TCL** | Transaction Control | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Steuert Transaktion |

**📝 Dein Anschlussfall**: Zu welcher Familie gehört `TRUNCATE TABLE`, und warum ist dieser Befehl am Tatort so gefährlich?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Achte auf das kleine Wort **Auto-Commit** in der Spalte rechts!

??? success "Musterlösung & Erklärung"
    `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!). Es löst ein **implizites `COMMIT`** aus und kann daher nicht mit `ROLLBACK` rückgängig gemacht werden.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L008" data-label-todo="📁 Fall #08 zu den Akten" data-label-done="✅ Fall #08 gelöst">📁 Fall #08 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte II — Architektur &amp; Sicherheitsregeln</div>
  <strong>PK</strong> = eindeutig + <code>NOT NULL</code> · <strong>FK</strong> = Verweis auf PK (Referential Integrity).<br>
  <strong>ERD → SQL</strong>: Entity = Table · Attribute = Column · Row = Instanz (keine Spalte!).<br>
  <strong>Auto-Commit-Alarm</strong>: Alle <code>DDL</code>-Befehle (inkl. <code>TRUNCATE</code>!) und <code>DCL</code>-Befehle speichern sofort!
</div>

---

## 📁 Akte III: Tatort Datenbank & Fehler-Indizien (`L009`–`L012`)

### `L009` — Fall #09: Zugang zum Archiv herstellen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Variante A / FreeSQL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L009">Studio <code>L009</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1">FreeSQL Phase 1 ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #09</strong> — Erster Smoke-Test in Variante A oder FreeSQL</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
- **Variante A**: Verbinde VS Code / SQL Developer oder `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` ([Variante A Setup](../getting-started/variant-a-inhouse.md)).
- **Variante B**: Klicke auf **[Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)**.

**📝 Dein Anschlussfall**: Führe den Smoke-Test `SELECT COUNT(*) FROM scott.emp;` aus und prüfe das Ergebnis!

??? tip "🔍 Lupe / Ermittlungshinweis"
    Meldet Oracle `ORA-00942`, prüfe das `scott.`-Präfix oder den `GRANT SELECT`.

??? success "Musterlösung & Erklärung"
    Erwartete Ausgabe: **`14`**. Das Ermittlungsarchiv ist vollständig erreichbar!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-label-todo="📁 Fall #09 zu den Akten" data-label-done="✅ Fall #09 gelöst">📁 Fall #09 zu den Akten</button>
</div>

### `L010` — Fall #10: Inventur mit `DESCRIBE` & `SELECT *`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #10</strong> — Aktenstruktur &amp; Inhalt zweier Tabellen vermessen</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du inspizierst Tabellenstrukturen mit `DESCRIBE` und fragst alle Zeilen mit `SELECT *` ab. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
DESCRIBE scott.dept;
SELECT * FROM scott.dept;
```
**Befund**: 3 Spalten (`DEPTNO`, `DNAME`, `LOC`) und 4 Zeilen (`10 ACCOUNTING` bis `40 OPERATIONS`).

**📝 Dein Anschlussfall**: Führe `DESCRIBE scott.emp;` und `SELECT * FROM scott.emp;` aus. Wie viele Zeilen und wie viele Spalten enthält `SCOTT.EMP`?

??? tip "🔍 Lupe / Ermittlungshinweis"
    `DESCRIBE` listet alle Spalten untereinander auf — genau so zählst du die Spaltenzahl im Handumdrehen!

??? success "Musterlösung & Erklärung"
    **`14` Zeilen** und **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010" data-label-todo="📁 Fall #10 zu den Akten" data-label-done="✅ Fall #10 gelöst">📁 Fall #10 zu den Akten</button>
</div>

### `L011` — Fall #11: Die zwei rätselhaften `ORA-`-Tatorte

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #11</strong> — Tatort-Spurensicherung bei <code>ORA-00942</code> und <code>ORA-00904</code></span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
- `SELECT * FROM scott.salgradee;` → `ORA-00942: table or view does not exist` (Tabelle oder Präfix falsch)
- `SELECT losall FROM scott.salgrade;` → `ORA-00904: "LOSALL": invalid identifier` (Spaltenname falsch)

**📝 Dein Anschlussfall (Fehler absichtlich provozieren!)**:
1. Führe `SELECT * FROM scott.empp;` aus und notiere den Fehlercode.
2. Führe `SELECT enmae FROM scott.emp;` aus und lies das markierte Wort im Fehlertext.

??? tip "🔍 Lupe / Ermittlungshinweis"
    Das in Anführungszeichen gedruckte Wort bei `ORA-00904` zeigt exakt auf deinen Tippfehler!

??? success "Musterlösung & Erklärung"
    1. `ORA-00942: table or view does not exist` → Tabellenname oder Schema-Prefix falsch.
    2. `ORA-00904: "ENMAE": invalid identifier` → Spaltenname falsch geschrieben.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L011" data-label-todo="📁 Fall #11 zu den Akten" data-label-done="✅ Fall #11 gelöst">📁 Fall #11 zu den Akten</button>
</div>

### `L012` — Fall #12: Das große `HR`-Revier betreten

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio <code>L012</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #12</strong> — Große Tabellen mit <code>FETCH FIRST</code> im Zaum halten</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT employee_id
     , first_name
     , last_name
     , salary
  FROM hr.employees
 FETCH FIRST 5 ROWS ONLY
;
```
**Befund**: 5 Zeilen (`100 Steven King 24000`, `101 Neena Kochhar 17000`, `102 Lex De Haan 17000`, `103 Alexander Hunold 9000`, `104 Bruce Ernst 6000`).

**📝 Dein Anschlussfall**: Wie viele Abteilungen gehören zu `HR.DEPARTMENTS`? Schreibe die passende `SELECT`-Abfrage!

??? tip "🔍 Lupe / Ermittlungshinweis"
    Frage alle Spalten oder `COUNT(*)` aus `hr.departments` ab.

??? success "Musterlösung & Erklärung"
    `SELECT * FROM hr.departments;` liefert exakt **27 Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-label-todo="📁 Fall #12 zu den Akten" data-label-done="✅ Fall #12 gelöst">📁 Fall #12 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte III — Erste Queries &amp; Fehlercodes</div>
  <code>DESCRIBE schema.tabelle;</code> → Spalten &amp; Datentypen zeigen · <code>FETCH FIRST 5 ROWS ONLY</code> → Zeilen begrenzen.<br>
  <code>ORA-00942</code> → Tabelle/View unbekannt (Schema-Präfix prüfen!) · <code>ORA-00904</code> → Spaltenname falsch geschrieben.
</div>

---

## 📁 Akte IV: Verhör der Zahlen, `NULL`-Geister & Berichte (`L013`–`L020`)

### `L013` — Fall #13: Selektive Beweisaufnahme (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio <code>L013</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #13</strong> — Nur relevante Spalten aus der Tabelle holen</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT empno
     , ename
     , job
     , sal
  FROM scott.emp
;
```
**Befund**: Alle **14 Zeilen**, aber fokussiert auf 4 statt 8 Spalten.

**📝 Dein Anschlussfall**: Extrahiere aus `HR.JOBS` gezielt nur die 3 Beweisspalten `job_id`, `job_title` und `max_salary`.

??? tip "🔍 Lupe / Ermittlungshinweis"
    Denke an den 6-Char-River-Stil: Spalte 1 hinter `SELECT`, weitere Spalten jeweils mit `, ` darunter.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job_id
         , job_title
         , max_salary
      FROM hr.jobs
    ;
    -- 19 Zeilen
    ```

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L013" data-label-todo="📁 Fall #13 zu den Akten" data-label-done="✅ Fall #13 gelöst">📁 Fall #13 zu den Akten</button>
</div>

### `L014` — Fall #14: Der Spesen-Rechner im `SELECT`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #14</strong> — Rechenformeln direkt in der Abfrage ohne Datenzugriff</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT ename
     , sal
     , sal * 12 AS annual_sal
     , sal * 12 + 500 AS with_bonus
  FROM scott.emp
;
```
**Befund** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

**📝 Dein Anschlussfall (Lückentext)**: Berechne für jede Person in `scott.emp` das Jahresgehalt (`sal * 12`) plus `500` Bonus als `jahrespaket`:
```sql
SELECT ename
     , sal * ___ + ___ AS jahrespaket
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Zuerst die 12 Monate, dann der Einmalbetrag 500!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 + 500 AS jahrespaket
      FROM scott.emp
    ;
    ```
    Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L014" data-label-todo="📁 Fall #14 zu den Akten" data-label-done="✅ Fall #14 gelöst">📁 Fall #14 zu den Akten</button>
</div>

### `L015` — Fall #15: Die fehlenden Klammern im Gehalts-Indiz

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #15</strong> — Warum Punkt vor Strich über 8.800 Dollar entscheidet</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT ename
     , sal + 100 * 12 AS ohne_klammern
     , (sal + 100) * 12 AS mit_klammern
  FROM scott.emp
;
```

**📝 Dein Anschlussfall**: Berechne für **`SMITH`** (`sal = 800`) das exakte Ergebnis beider Ausdrücke im Kopf, bevor du sie ausführst:
1. `sal + 200 * 12`
2. `(sal + 200) * 12`

??? tip "🔍 Lupe / Ermittlungshinweis"
    Multiplikation (`*`) wird immer vor Addition (`+`) ausgeführt, sofern keine Klammern stehen.

??? success "Musterlösung & Erklärung"
    1. `800 + 2400 = 3200` (Multiplikation bindet stärker!)
    2. `1000 * 12 = 12000` (Klammern erzwingen Addition zuerst).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L015" data-label-todo="📁 Fall #15 zu den Akten" data-label-done="✅ Fall #15 gelöst">📁 Fall #15 zu den Akten</button>
</div>

### `L016` — Fall #16: Der Fall der verschwundenen Gehälter (`NULL`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #16</strong> — Warum 10 Gehälter in <code>sal + comm</code> verschwinden</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

```mermaid
flowchart LR
    T["Tatverdacht: sal + comm"] -->|"comm IS NULL (10 Personen)"| Null["Ergebnis wird NULL"]
    T -->|"comm = 0 (TURNER)"| Zero["1500 + 0 = 1500"]
    T -->|"Rettung: NVL(comm, 0)"| Safe["sal + 0 = Grundgehalt bleibt!"]
```
*Alt-Text: Flussdiagramm zur Ermittlung von sal + comm bei NULL, 0 und Absicherung per NVL(comm, 0).*

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt `NULL`!

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT ename
     , sal
     , comm
     , sal + comm AS total_pay
  FROM scott.emp
;
```
**Befund**: `SMITH (800 + NULL -> NULL)`, `ALLEN (1600 + 300 -> 1900)`, `TURNER (1500 + 0 -> 1500)`.

**📝 Dein Anschlussfall (Lückentext)**: Rette die 10 verschwundenen Gehälter mit `NVL`, sodass jedes `NULL` in `comm` als `0` gerechnet wird:
```sql
SELECT ename
     , sal
     , comm
     , sal + ___(comm, 0) AS gesamt
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Welche Oracle-Funktion ersetzt einen `NULL`-Wert in genau einem Argument durch einen Ersatzwert `0`?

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

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016" data-label-todo="📁 Fall #16 zu den Akten" data-label-done="✅ Fall #16 gelöst">📁 Fall #16 zu den Akten</button>
</div>

### `L017` — Fall #17: Falsche Anführungszeichen am Tatort (`Aliases`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio <code>L017</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #17</strong> — Doppelte vs. einfache Anführungszeichen bei Spaltentiteln</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du benennst Ausgabespalten lesbar um und vermeidest Quoting-Fehler. *(Bloom: Analysieren)*

!!! warning "1Z0-171 Exam Trap"
    Aliases ohne Anführungszeichen werden automatisch `UPPERCASE`. Leerzeichen oder gemischte Groß-/Kleinschreibung erfordern `"Double Quotes"`, **niemals** `'Single Quotes'` (`ORA-00923`).

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT ename AS employee_name
     , sal * 12 "Annual Salary"
  FROM scott.emp
;
```

**📝 Dein Anschlussfall**: Welcher exakte Unterschied erscheint im Tabellenkopf zwischen `AS jahres_gehalt` und `AS "Jahres Gehalt"`?

??? tip "🔍 Lupe / Ermittlungshinweis"
    Achte auf Buchstabengröße und das Leerzeichen!

??? success "Musterlösung & Erklärung"
    `AS jahres_gehalt` wird im Ergebnis zu `JAHRES_GEHALT` (Großbuchstaben). Doppelte Anführungszeichen `"Jahres Gehalt"` erzwingen exakte Groß-/Kleinschreibung und erlauben Leerzeichen.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017" data-label-todo="📁 Fall #17 zu den Akten" data-label-done="✅ Fall #17 gelöst">📁 Fall #17 zu den Akten</button>
</div>

### `L018` — Fall #18: Das geheimnisvolle Apostroph (`||` & `q'[...]'`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #18</strong> — Textverkettung ohne Syntax-Stolpern &amp; das Rätsel von <code>|| NULL</code></span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen und gehst sicher mit Apostrophen im Text um. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT ename || ' works as a ' || job AS summary
  FROM scott.emp
;
SELECT q'[Department's Name: ]' || dname AS label
  FROM scott.dept
;
```

**📝 Dein Anschlussfall**: Was liefert `SELECT 'Hello ' || NULL || 'World' FROM dual;`? *(Tipp: Vergleiche direkt mit `L016`!)*

??? tip "🔍 Lupe / Ermittlungshinweis"
    Anders als `+` lässt sich `||` von einem `NULL` nicht stoppen!

??? success "Musterlösung & Erklärung"
    **`'Hello World'`**! Anders als Arithmetik (`+`) ignoriert der Verkettungsoperator `||` ein `NULL` und behandelt es wie einen leeren String.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018" data-label-todo="📁 Fall #18 zu den Akten" data-label-done="✅ Fall #18 gelöst">📁 Fall #18 zu den Akten</button>
</div>

### `L019` — Fall #19: Doppelgänger in der Liste (`DISTINCT`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio <code>L019</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #19</strong> — Duplikate sauber herausfiltern</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

!!! warning "1Z0-171 Exam Trap"
    `DISTINCT` gilt immer für die **Kombination aller Spalten** und darf nur **einmal direkt nach `SELECT`** stehen (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`).

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT DISTINCT deptno
  FROM scott.emp
;
-- 3 Zeilen (10, 20, 30)

SELECT DISTINCT deptno
     , job
  FROM scott.emp
;
-- 9 eindeutige Paare
```

**📝 Dein Anschlussfall (Lückentext)**: Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal sortiert aus:
```sql
SELECT ___ deptno
     , job
  FROM scott.emp
 ORDER BY deptno
     , job
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Das eine gesuchte Schlüsselwort steht direkt nach `SELECT`!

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

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L019" data-label-todo="📁 Fall #19 zu den Akten" data-label-done="✅ Fall #19 gelöst">📁 Fall #19 zu den Akten</button>
</div>

### `L020` — Fall #20: Das Ein-Zeilen-Geheimnis `DUAL` & Abschlussbericht

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #20</strong> — Abschlussbericht über alle 14 Personen</span>
  <span class="p1-stamp">Akte IV · Finale</span>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen und prüfst deinen Phase-1-Wissensstand. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel)**:
```sql
SELECT 24 * 60 AS mins_per_day
     , SYSDATE
  FROM dual
;
```
*(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt auch `SELECT 24 * 60;`, für `1Z0-171` bleibt `FROM dual` der Prüfungsstandard.

**📝 Dein Abschlussfall**: Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeitenden den sauberen Ermittlungs-Satz `SMITH (CLERK) earns 800 per month` in einer Spalte `"Employee Summary"` ausgibt.

??? tip "🔍 Lupe / Ermittlungshinweis"
    Nutze `||` zwischen Spalten und Textbausteinen sowie `"Double Quotes"` für den Alias mit Leerzeichen.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    Fallakte Phase 1 abgeschlossen! Wiederhole jetzt die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und starte in Phase 2.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020" data-label-todo="📁 Fall #20 zu den Akten" data-label-done="🕵️ Alle 20 Fälle gelöst!">📁 Fall #20 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte IV — Rechnen, <code>NULL</code>, Texte &amp; Duplikate</div>
  <strong>Punkt vor Strich</strong>: <code>*</code>, <code>/</code> vor <code>+</code>, <code>-</code> → im Zweifel immer <code>( )</code> setzen!<br>
  <strong><code>NULL</code>-Regel</strong>: Arithmetik (<code>+</code>) mit <code>NULL</code> = <code>NULL</code> (Lösung: <code>NVL(comm, 0)</code>) · Verkettung (<code>||</code>) ignoriert <code>NULL</code>.<br>
  <strong>Quoting &amp; Filter</strong>: Aliase mit Leerzeichen in <code>"..."</code> · Apostrophe in <code>q'[...]'</code> · <code>DISTINCT</code> einmal nach <code>SELECT</code> · Einmal-Rechnung aus <code>DUAL</code>.
</div>

---

## Überblick: Lageplan `SCOTT`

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

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/" class="is-active">1e 🔍 Detektei</a>
</div>
