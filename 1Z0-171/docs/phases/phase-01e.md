# Phase 1e: 🔍 Detektei SCOTT & HR — 25 Fälle in Daten (`L001`–`L020b`)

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

Willkommen in unserer **Daten-Detektei SCOTT & HR**! Als Chef-Ermittler begrüße ich dich herzlich an deinem neuen Schreibtisch. In **4 Fallakten mit 25 präzisen Einzelfällen** nehmen wir immer **genau eine einzige SQL-Funktion oder einen Befehl pro Fall** unter die Lupe.

Jedes SQL-Beweisstück lässt sich **sofort 1:1 per Copy-Paste in Oracle ausführen** (immer genau ein Statement pro Box). Wo du einen Anschlussfall selbst anpassen sollst, zeigt dir **`XXX`** sofort die exakte Eingriffsstelle.

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` → `HR` · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1e" data-mode="cases" data-total="25">
  <div class="p1-hud-top">
    <div class="p1-hud-title">🔍 Fallakten-Pinnwand (Phase 1)</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 25 Fälle gelöst</span>
      <span class="p1-hud-rank" data-p1-rank>Praktikant:in ☕</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">📁 Akte I: Aufnahme</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">📁 Akte II: Spuren im Schema</span>
    <span class="p1-badge" data-requires="L009,L010a,L010b,L011,L012">📁 Akte III: Tatort Oracle</span>
    <span class="p1-badge" data-requires="L013,L014,L015,L016a,L016b,L017a,L017b,L018a,L018b,L019,L020a,L020b">📁 Akte IV: Verhör &amp; Abschluss</span>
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

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT deptno
     , dname
     , loc
  FROM scott.dept
;
```
Der **Primary Key (PK)** `DEPTNO` (`10, 20, 30, 40`) ist der unverwechselbare Fingerabdruck: ==niemals doppelt, niemals `NULL`==.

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

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , deptno
  FROM scott.emp
;
```
Die Spalte `EMP.DEPTNO` ist ein **Foreign Key (FK)** auf `DEPT.DEPTNO`. Dank **Referential Integrity** lehnt Oracle jeden Falschverweis (z. B. `deptno = 99`) sofort ab.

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

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT dname
     , loc
  FROM scott.dept
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Übersetze `SCOTT.EMP` in einen Fahndungsbefehl, der Name (`ename`) und Abteilungsnummer (`deptno`) aller 14 Personen liefert:
```sql
SELECT XXX
     , XXX
  FROM scott.XXX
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

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
- **Variante A**: Verbinde VS Code / SQL Developer oder `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` ([Variante A Setup](../getting-started/variant-a-inhouse.md)).
- **Variante B**: Klicke auf **[Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)**.
```sql
SELECT COUNT(*)
  FROM scott.dept
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Prüfe analog `scott.emp` (ersetze `XXX` durch `emp`) — wie viele Datensätze liefert der Smoke-Test?
```sql
SELECT COUNT(*)
  FROM scott.XXX
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Meldet Oracle `ORA-00942`, prüfe das `scott.`-Präfix oder den `GRANT SELECT`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*)
      FROM scott.emp
    ;
    ```
    Erwartete Ausgabe: **`14`**. Das Ermittlungsarchiv ist vollständig erreichbar!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-label-todo="📁 Fall #09 zu den Akten" data-label-done="✅ Fall #09 gelöst">📁 Fall #09 zu den Akten</button>
</div>

### `L010a` — Fall #10: Bauplan-Röntgen (`DESCRIBE`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #10</strong> — Spalten &amp; Datentypen vermessen</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du inspizierst Spaltennamen und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
DESCRIBE scott.dept;
```
**Befund**: 3 Spalten (`DEPTNO`, `DNAME`, `LOC`).

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Vermiss die Aktenstruktur von `scott.emp` (ersetze `XXX` durch `emp`) — wie viele Spalten enthält sie?
```sql
DESCRIBE scott.XXX;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    `DESCRIBE` listet alle Spalten untereinander auf — genau so zählst du die Spaltenzahl im Handumdrehen!

??? success "Musterlösung & Erklärung"
    ```sql
    DESCRIBE scott.emp;
    ```
    **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010a" data-label-todo="📁 Fall #10 zu den Akten" data-label-done="✅ Fall #10 gelöst">📁 Fall #10 zu den Akten</button>
</div>

### `L010b` — Fall #11: Vollständige Aktensicht (`SELECT *`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #11</strong> — Sämtliche Datensätze einer Tabelle sichten</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du fragst sämtliche Zeilen und Spalten einer kleinen Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT *
  FROM scott.dept
;
```
**Befund**: 4 Zeilen (`10 ACCOUNTING` bis `40 OPERATIONS`).

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Frage sämtliche Zeilen von `scott.emp` ab (ersetze `XXX` durch `emp`) — wie viele Zeilen erscheinen?
```sql
SELECT *
  FROM scott.XXX
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Schau auf die Zeilenanzahl in deinem Abfrage-Ergebnis!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM scott.emp
    ;
    ```
    Liefert genau **`14` Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010b" data-label-todo="📁 Fall #11 zu den Akten" data-label-done="✅ Fall #11 gelöst">📁 Fall #11 zu den Akten</button>
</div>

### `L011` — Fall #12: Die zwei rätselhaften `ORA-`-Tatorte

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #12</strong> — Tatort-Spurensicherung bei <code>ORA-00942</code> und <code>ORA-00904</code></span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung 1 (`ORA-00942` provozieren)**:
```sql
SELECT *
  FROM scott.empp
;
```

**🔎 Muster-Ermittlung 2 (`ORA-00904` provozieren)**:
```sql
SELECT enmae
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Repariere beide Fehler für `scott.dept`, sodass alle Abteilungsnamen ausgegeben werden:
```sql
SELECT XXX
  FROM scott.XXX
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Die Tabelle heißt `dept`, die Spalte für den Namen heißt `dname`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT dname
      FROM scott.dept
    ;
    ```
    1. `ORA-00942: table or view does not exist` → Tabellenname oder Schema-Prefix falsch.
    2. `ORA-00904: "ENMAE": invalid identifier` → Spaltenname falsch geschrieben.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L011" data-label-todo="📁 Fall #12 zu den Akten" data-label-done="✅ Fall #12 gelöst">📁 Fall #12 zu den Akten</button>
</div>

### `L012` — Fall #13: Das große `HR`-Revier betreten

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio <code>L012</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #13</strong> — Große Tabellen mit <code>FETCH FIRST</code> im Zaum halten</span>
  <span class="p1-stamp">Akte III</span>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT employee_id
     , first_name
     , last_name
     , salary
  FROM hr.employees
 FETCH FIRST 5 ROWS ONLY
;
```
**Befund**: 5 Zeilen (`100 Steven King 24000` bis `104 Bruce Ernst 6000`).

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Wie viele Abteilungen gehören zu `HR.DEPARTMENTS`? Ersetze `XXX` durch `departments`:
```sql
SELECT *
  FROM hr.XXX
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Frage alle Spalten aus `hr.departments` ab und lies die Gesamtzeilenzahl ab.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM hr.departments
    ;
    ```
    Liefert exakt **27 Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-label-todo="📁 Fall #13 zu den Akten" data-label-done="✅ Fall #13 gelöst">📁 Fall #13 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte III — Erste Queries &amp; Fehlercodes</div>
  <code>DESCRIBE schema.tabelle;</code> → Bauplan zeigen · <code>SELECT *</code> → alle Spalten &amp; Zeilen · <code>FETCH FIRST 5 ROWS ONLY</code> → Zeilen begrenzen.<br>
  <code>ORA-00942</code> → Tabelle/View unbekannt (Schema-Präfix prüfen!) · <code>ORA-00904</code> → Spaltenname falsch geschrieben.
</div>

---

## 📁 Akte IV: Verhör der Zahlen, `NULL`-Geister & Berichte (`L013`–`L020b`)

### `L013` — Fall #14: Selektive Beweisaufnahme (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio <code>L013</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #14</strong> — Nur relevante Spalten aus der Tabelle holen</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT empno
     , ename
     , job
     , sal
  FROM scott.emp
;
```
**Befund**: Alle **14 Zeilen**, aber fokussiert auf 4 statt 8 Spalten.

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Extrahiere aus `HR.JOBS` gezielt nur die 3 Beweisspalten `job_id`, `job_title` und `max_salary`:
```sql
SELECT XXX
     , XXX
     , XXX
  FROM hr.jobs
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Setze `job_id`, `job_title`, `max_salary` im 6-Char-River-Stil ein.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job_id
         , job_title
         , max_salary
      FROM hr.jobs
    ;
    ```
    Liefert **19 Zeilen** mit exakt 3 Spalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L013" data-label-todo="📁 Fall #14 zu den Akten" data-label-done="✅ Fall #14 gelöst">📁 Fall #14 zu den Akten</button>
</div>

### `L014` — Fall #15: Der Spesen-Rechner im `SELECT`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #15</strong> — Rechenformeln direkt in der Abfrage ohne Datenzugriff</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , sal * 12 AS annual_sal
     , sal * 12 + 500 AS with_bonus
  FROM scott.emp
;
```
**Befund** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Berechne für jede Person in `scott.emp` das Jahresgehalt (`sal * 12`) plus `500` Bonus als `jahrespaket`:
```sql
SELECT ename
     , sal * XXX + XXX AS jahrespaket
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Zuerst `12` Monate, dann der Einmalbetrag `500`!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 + 500 AS jahrespaket
      FROM scott.emp
    ;
    ```
    Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L014" data-label-todo="📁 Fall #15 zu den Akten" data-label-done="✅ Fall #15 gelöst">📁 Fall #15 zu den Akten</button>
</div>

### `L015` — Fall #16: Die fehlenden Klammern im Gehalts-Indiz

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #16</strong> — Warum Punkt vor Strich über 8.800 Dollar entscheidet</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal + 100 * 12 AS ohne_klammern
     , (sal + 100) * 12 AS mit_klammern
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Berechne für **`SMITH`** (`sal = 800`) die Werte für `+ 200` im Kopf und ersetze dann beide `XXX` durch `200`:
```sql
SELECT ename
     , sal + XXX * 12 AS ohne_klammern
     , (sal + XXX) * 12 AS mit_klammern
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Multiplikation (`*`) wird immer vor Addition (`+`) ausgeführt, sofern keine Klammern stehen.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal + 200 * 12 AS ohne_klammern
         , (sal + 200) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```
    Bei `SMITH`: `3200` vs. `12000`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L015" data-label-todo="📁 Fall #16 zu den Akten" data-label-done="✅ Fall #16 gelöst">📁 Fall #16 zu den Akten</button>
</div>

### `L016a` — Fall #17: Der Fall der verschwundenen Gehälter (`NULL`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #17</strong> — Warum 10 Gehälter in <code>sal + comm</code> verschwinden</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

```mermaid
flowchart LR
    T["Tatverdacht: sal + comm"] -->|"comm IS NULL (10 Personen)"| Null["Ergebnis wird NULL"]
    T -->|"comm = 0 (TURNER)"| Zero["1500 + 0 = 1500"]
    T -->|"comm = 300 (ALLEN)"| Pos["1600 + 300 = 1900"]
```
*Alt-Text: Flussdiagramm zur Ermittlung von sal + comm bei NULL, 0 und positivem Wert.*

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt `NULL`!

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , comm
     , sal + comm AS total_pay
  FROM scott.emp
;
```
**Befund**: `SMITH (800 + NULL -> NULL)`, `ALLEN (1600 + 300 -> 1900)`, `TURNER (1500 + 0 -> 1500)`.

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Prüfe dieselbe `NULL`-Falle im `HR`-Revier (ersetze `XXX` durch `commission_pct`):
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

??? tip "🔍 Lupe / Ermittlungshinweis"
    Die Provisionsspalte in `hr.employees` heißt `commission_pct`.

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
    Da alle 10 gelieferten Mitarbeitenden `commission_pct = NULL` haben, ergibt der gesamte Ausdruck `NULL`!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016a" data-label-todo="📁 Fall #17 zu den Akten" data-label-done="✅ Fall #17 gelöst">📁 Fall #17 zu den Akten</button>
</div>

### `L016b` — Fall #18: Der Rettungsring `NVL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #18</strong> — Mit <code>NVL(comm, 0)</code> fehlende Werte sicher ersetzen</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du verwendest `NVL(spalte, ersatzwert)`, um fehlende Werte gezielt vor einer Berechnung durch `0` zu ersetzen. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , comm
     , NVL(comm, 0) AS comm_sicher
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Rette die 10 verschwundenen Gehälter mit `NVL`, sodass jedes `NULL` in `comm` als `0` gerechnet wird:
```sql
SELECT ename
     , sal
     , comm
     , sal + XXX(comm, 0) AS gesamt
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Setze `NVL` für `XXX` direkt vor `(comm, 0)` ein!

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
  <button type="button" class="p1-check-btn" data-lesson="L016b" data-label-todo="📁 Fall #18 zu den Akten" data-label-done="✅ Fall #18 gelöst">📁 Fall #18 zu den Akten</button>
</div>

### `L017a` — Fall #19: Einheitliche Spaltenschilder (`AS`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio <code>L017</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #19</strong> — Column Aliases mit <code>AS</code> &amp; automatische Großschreibung</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du benennst Ausgabespalten mit `AS` um und kennst die automatische Großschreibung unquotierter Aliase. *(Bloom: Analysieren)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename AS employee_name
     , sal * 12 AS annual_sal
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Benenne `ename` mit `mitarbeiter` und `sal * 12` mit `jahres_gehalt`:
```sql
SELECT ename AS XXX
     , sal * 12 AS XXX
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Einfache Bezeichner ohne Leerzeichen brauchen keine Anführungszeichen.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS mitarbeiter
         , sal * 12 AS jahres_gehalt
      FROM scott.emp
    ;
    ```
    Oracle gibt die Titel im Ergebnis als `MITARBEITER` und `JAHRES_GEHALT` aus.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017a" data-label-todo="📁 Fall #19 zu den Akten" data-label-done="✅ Fall #19 gelöst">📁 Fall #19 zu den Akten</button>
</div>

### `L017b` — Fall #20: Falsche Anführungszeichen am Tatort (`"Double Quotes"`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio <code>L017</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #20</strong> — Doppelte vs. einfache Anführungszeichen bei Spaltentiteln</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du verwendest `"Double Quotes"` für Aliase mit Leerzeichen oder exakter Groß-/Kleinschreibung. *(Bloom: Analysieren)*

!!! warning "1Z0-171 Exam Trap"
    Leerzeichen oder gemischte Groß-/Kleinschreibung erfordern `"Double Quotes"`, **niemals** `'Single Quotes'` (`ORA-00923`).

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename AS "Employee Name"
     , sal * 12 AS "Annual Salary"
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Gib `sal * 12` exakt den Titel `"Jahres Gehalt"` (mit Leerzeichen):
```sql
SELECT ename AS "Mitarbeiter"
     , sal * 12 AS "XXX"
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Die doppelten Anführungszeichen stehen bereits rund um `"XXX"`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS "Mitarbeiter"
         , sal * 12 AS "Jahres Gehalt"
      FROM scott.emp
    ;
    ```
    Leerzeichen und Groß-/Kleinschreibung bleiben exakt erhalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017b" data-label-todo="📁 Fall #20 zu den Akten" data-label-done="✅ Fall #20 gelöst">📁 Fall #20 zu den Akten</button>
</div>

### `L018a` — Fall #21: Text-Spuren zusammenkleben (`||`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #21</strong> — Textverkettung mit <code>||</code> &amp; das Rätsel von <code>|| NULL</code></span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename || ' works as a ' || job AS summary
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Setze `NULL` für `XXX` ein und vergleiche direkt mit `L016a`:
```sql
SELECT 'Hello ' || XXX || 'World' AS greeting
  FROM dual
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Anders als `+` lässt sich `||` von einem `NULL` nicht stoppen!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 'Hello ' || NULL || 'World' AS greeting
      FROM dual
    ;
    ```
    **`'Hello World'`**! Anders als Arithmetik (`+`) ignoriert `||` ein `NULL` und behandelt es wie einen leeren String.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018a" data-label-todo="📁 Fall #21 zu den Akten" data-label-done="✅ Fall #21 gelöst">📁 Fall #21 zu den Akten</button>
</div>

### `L018b` — Fall #22: Das geheimnisvolle Apostroph (`q'[...]'`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #22</strong> — Apostrophe sicher mit <code>q'[...]'</code> verpacken</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du verwendest den Alternative Quote Operator `q'[...]'`, um Apostrophe sicher in Textliteralen unterzubringen. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT q'[Department's Name: ]' || dname AS label
  FROM scott.dept
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Erzeuge mit `q'[...]'` für alle 14 Mitarbeitenden in `scott.emp` den Text `Employee's Name: SMITH` (ersetze `XXX` durch `ename`):
```sql
SELECT q'[Employee's Name: ]' || XXX AS emp_label
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Setze die Namensspalte `ename` für `XXX` ein.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT q'[Employee's Name: ]' || ename AS emp_label
      FROM scott.emp
    ;
    ```
    Erzeugt alle 14 Zeilen sauber mit echtem Apostroph!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018b" data-label-todo="📁 Fall #22 zu den Akten" data-label-done="✅ Fall #22 gelöst">📁 Fall #22 zu den Akten</button>
</div>

### `L019` — Fall #23: Doppelgänger in der Liste (`DISTINCT`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio <code>L019</code></a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #23</strong> — Duplikate sauber herausfiltern</span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

!!! warning "1Z0-171 Exam Trap"
    `DISTINCT` gilt immer für die **Kombination aller Spalten** und darf nur **einmal direkt nach `SELECT`** stehen (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`).

**🔎 Muster-Ermittlung 1 (1 Spalte → 3 Zeilen `10, 20, 30`)**:
```sql
SELECT DISTINCT deptno
  FROM scott.emp
;
```

**🔎 Muster-Ermittlung 2 (2 Spalten → 9 eindeutige Paare)**:
```sql
SELECT DISTINCT deptno
     , job
  FROM scott.emp
;
```

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal sortiert aus:
```sql
SELECT XXX deptno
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
  <button type="button" class="p1-check-btn" data-lesson="L019" data-label-todo="📁 Fall #23 zu den Akten" data-label-done="✅ Fall #23 gelöst">📁 Fall #23 zu den Akten</button>
</div>

### `L020a` — Fall #24: Das Ein-Zeilen-Geheimnis `DUAL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #24</strong> — Einmalige Berechnungen auf der Hilfstabelle <code>DUAL</code></span>
  <span class="p1-stamp">Akte IV</span>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen unabhängig von Benutzertabellen. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT 24 * 60 AS mins_per_day
  FROM dual
;
```
*(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt auch `SELECT 24 * 60;`, für `1Z0-171` bleibt `FROM dual` der Prüfungsstandard.

**📝 Dein Anschlussfall (Ersetze `XXX`)**: Berechne mit `DUAL`, wie viele Stunden eine Woche hat (`7 * 24`):
```sql
SELECT XXX * 24 AS stunden_pro_woche
  FROM dual
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Eine Woche zählt `7` Tage.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 7 * 24 AS stunden_pro_woche
      FROM dual
    ;
    ```
    Ergebnis: `168` in genau **1 Zeile**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020a" data-label-todo="📁 Fall #24 zu den Akten" data-label-done="✅ Fall #24 gelöst">📁 Fall #24 zu den Akten</button>
</div>

### `L020b` — Fall #25: `SYSDATE` & großer Abschlussbericht

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html">Oracle 26ai Ref ↗</a>
</div>

<div class="p1-case-banner">
  <span>🗂️ <strong>Fallakte #25</strong> — Aktuelles Datum per <code>SYSDATE</code> &amp; Abschlussbericht</span>
  <span class="p1-stamp">Akte IV · Finale</span>
</div>

**Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datenbankdatum ab und prüfst deinen Phase-1-Wissensstand. *(Bloom: Anwenden)*

**🔎 Muster-Ermittlung (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT SYSDATE AS heute
  FROM dual
;
```

**📝 Dein Abschlussfall (Ersetze `XXX`)**: Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeitenden den sauberen Ermittlungs-Satz `SMITH (CLERK) earns 800 per month` in einer Spalte `"Employee Summary"` ausgibt (ersetze beide `XXX` durch `job` und `sal`):
```sql
SELECT ename || ' (' || XXX || ') earns ' || XXX || ' per month' AS "Employee Summary"
  FROM scott.emp
;
```

??? tip "🔍 Lupe / Ermittlungshinweis"
    Zwischen `' ('` und `') earns '` steht `job`, danach folgt `sal`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    Fallakte Phase 1 abgeschlossen! Wiederhole jetzt die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und starte in Phase 2.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020b" data-label-todo="📁 Fall #25 zu den Akten" data-label-done="🕵️ Alle 25 Fälle gelöst!">📁 Fall #25 zu den Akten</button>
</div>

<div class="p1-poster">
  <div class="p1-poster-title">📌 Spick-Poster Akte IV — Rechnen, <code>NULL</code>, Texte &amp; Duplikate</div>
  <strong>Punkt vor Strich</strong>: <code>*</code>, <code>/</code> vor <code>+</code>, <code>-</code> → im Zweifel immer <code>( )</code> setzen!<br>
  <strong><code>NULL</code>-Regel</strong>: Arithmetik (<code>+</code>) mit <code>NULL</code> = <code>NULL</code> (Lösung: <code>NVL(comm, 0)</code>) · Verkettung (<code>||</code>) ignoriert <code>NULL</code>.<br>
  <strong>Quoting &amp; Filter</strong>: Aliase mit Leerzeichen in <code>"..."</code> · Apostrophe in <code>q'[...]'</code> · <code>DISTINCT</code> einmal nach <code>SELECT</code> · Einmal-Rechnung &amp; <code>SYSDATE</code> aus <code>DUAL</code>.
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
