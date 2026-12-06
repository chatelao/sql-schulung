# Phase 1d: 🧠 Predict–Run–Aha! — Coach-Dialog & Vorhersage-Labor (`L001`–`L020b`)

<div class="p1-variant-theme p1-theme-d" aria-hidden="true"></div>

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/" class="is-active">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>

Hallo, ich bin **Coach Alex** — dein sokratischer Lernpartner für Phase 1! In jeder dieser **25 Mini-Lektionen** schauen wir auf genau **eine einzige Funktion oder einen Befehl**, damit dein Kopf nie überläuft.

Alle SQL-Beispiele sind **sofort 1:1 per Copy-Paste in Oracle ausführbar** (immer genau ein Statement pro Block). Bei deiner eigenen Vorhersage-Übung zeigt dir **`XXX`** sofort, was du kurz vor dem Ausführen selbst einsetzen sollst. Egal ob *🎯 Volltreffer* oder *💡 Überrascht*: Beide zählen gleich viel!

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` → `HR` · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1d" data-mode="aha" data-total="25">
  <div class="p1-hud-top">
    <div class="p1-hud-title">🧠 Dein Predict–Run–Aha-Labor</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 25 Aha-Karten (🎯 0 · 💡 0)</span>
      <span class="p1-hud-rank" data-p1-rank>Bereit fürs Kopfkino 💭</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">🎯 Mutiger Start</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">🏗️ Architektur-Aha</span>
    <span class="p1-badge" data-requires="L009,L010a,L010b,L011,L012">🔬 Labor-Profi</span>
    <span class="p1-badge" data-requires="L016a,L016b">⚡ NULL-Erleuchtung</span>
    <span class="p1-badge" data-requires="count:25">🌟 25/25 Aha-Meister:in</span>
  </div>
  <div class="p1-hud-footer">
    <span class="p1-feedback" data-p1-feedback aria-live="polite">Erst tippen, dann aufklappen — und ehrlich markieren, ob du richtig lagst oder überrascht warst!</span>
    <button type="button" class="p1-reset-btn" data-p1-reset>Labor-Stand leeren</button>
  </div>
</div>

---

## Teil 1: Warmwerden & ehrlich Starten (`L001`–`L002`)

### `L001` — Kursstart & Identical Checkpoint #0 (Baseline-Test)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 45 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L001">Studio-Tracker <code>L001</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0">Checkpoint <code>CP-0</code> ↗</a>
</div>

**Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was passiert mit deiner Motivation bis zum Kursende, wenn du heute bei einem unbekannten Vortest `18 %` statt geschummelter `80 %` misst?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Alex, <code>CP-0</code> gleich am allerersten Tag — blamiere ich mich da nicht komplett, wenn ich fast nichts weiß?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Im Gegenteil! <code>CP-0</code> sieht nur dich und deinen Browser. Raten ist ausdrücklich erwünscht — je ehrlicher deine <code>10–25 %</code> heute sind, desto stolzer bist du bei <code>CP-3</code> und <code>CP-5</code> auf deinen echten Sprung!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe**:
1. Lies 10 Min. den [Selbststudium-Leitfaden](../getting-started/self-study-guide.md).
2. Beispiel-Eintrag in Teil C von `CP-0`: *„Ich erkenne `SELECT` vage wieder, rate aber bei den Details → Confidence `1/5`“*.

**🧪 Dein Experiment**: Öffne **[`CP-0` im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)**, schlage **nichts** nach, beantworte die 22 Fragen + 3 SQL Tasks (25–30 Min.) und trage deine ehrliche Sicherheit (`1–5`) in Part C ein.

??? success "Musterlösung & Erklärung"
    Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit echte Lernfortschritte sauber messbar bleiben.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Raten ohne Spicken aktiviert dein Gehirn für alles, was danach kommt — niemand startet perfekt!</div>

<div class="p1-predict-group" data-lesson="L001">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig eingeschätzt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L002` — Baseline-Reflexion & Zielsetzung

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 15 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L002">Studio-Tracker <code>L002</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0"><code>CP-0</code> Reflexion ↗</a>
</div>

**Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Welche Art von Fehler bremst Einsteiger am stärksten — ein Thema, bei dem du weißt *„Ich weiß es nicht“*, oder eines, bei dem du dich *fälschlich sicher* fühlst?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Moment — wenn ich <code>4/5</code> sicher ankreuze und trotzdem danebenliege, ist das dann ein blinder Fleck?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Goldrichtig erkannt! Genau diese Lücke zwischen Confidence und Score wollen wir heute finden und einmal kurz sichern.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe**:
- *Hohe Sicherheit, niedriger Score* → z. B. glauben viele, `WHERE comm = NULL` würde leere Provisionen finden (stimmt nicht — in Phase 2 lernst du `IS NULL`!).
- *Tempo-Wahl*: Lieber konstante `6` oder `10` Lektionen pro Woche als ein zu hohes Startziel.

**🧪 Dein Experiment**: Fülle direkt unter `CP-0` die 4 Reflexionsfragen aus, exportiere einen ersten Snapshot (`.json`), notiere deine **2 größten Confidence-vs.-Score-Abweichungen** und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) dein Tempo (`6`, `10` oder `40` Lektionen/Woche).

??? success "Musterlösung & Erklärung"
    Typische Einsteiger-Lücke: `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log bleibt im Studio als Baseline gespeichert.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Wer seine blinden Flecken kennt, lernt doppelt so gezielt und entspannt.</div>

<div class="p1-predict-group" data-lesson="L002">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

---

## Teil 2: Warum Datenbanken schlau trennen (`L003`–`L008`)

### `L003` — Warum Spreadsheets an Grenzen stoßen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L003">Studio-Tracker <code>L003</code></a>
</div>

**Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Warum speichert Oracle `'DALLAS'` nicht einfach 5-mal bei den fünf Forschenden in `EMP`, statt extra eine zweite Tabelle `DEPT` anzulegen?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „In Excel habe ich doch alles bequem auf einem Blatt — warum der Aufwand mit zwei Tabellen?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Stell dir vor, Abteilung 20 zieht nach Austin um: In Excel änderst du 5 Zeilen und vergisst eine (<strong>Update-Anomalie</strong>). In <code>SCOTT</code> änderst du exakt <em>eine</em> Zelle in <code>DEPT</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe**:

| Excel-Denke (1 breite Liste) | Relationale Datenbank (`DEPT` + `EMP`) |
| :--- | :--- |
| `'DALLAS'` wird 5× wiederholt | `'DALLAS'` steht **1×** in `SCOTT.DEPT` (`deptno = 20`) |
| Zwei Kopien einer Datei laufen auseinander | **Single Source of Truth** für alle Benutzer |
| Formeln & Daten sind vermischt | Daten liegen sauber getrennt von Abfragen (`SELECT`) |

**🧪 Dein Experiment**: Stell dir vor, du löschst in der einzigen Excel-Tabelle auch noch den letzten Mitarbeiter von Abteilung `OPERATIONS`. Welche **2 Probleme** entstehen sofort, vor denen `SCOTT.DEPT` dich schützt?

??? success "Musterlösung & Erklärung"
    1. **Lösch-Anomalie**: Mit dem letzten Mitarbeiter gehen auch die Abteilungsnummer `40`, der Name `OPERATIONS` und der Standort `BOSTON` verloren. In `SCOTT.DEPT` bleibt `DEPT 40` dagegen erhalten!
    2. **Redundanz / Inkonsistenz**: Bei mehreren Mitarbeitern wird der Standort mehrfach gespeichert (`Dallas` vs. `DALLAS`).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Jeder Fakt gehört genau an einen Ort — so widerspricht sich keine Information jemals selbst.</div>

<div class="p1-predict-group" data-lesson="L003">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L004` — Tables, Rows, Columns & Primary Keys

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L004">Studio-Tracker <code>L004</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Darf ein **Primary Key** bei einer einzigen Zeile mal kurz leer (`NULL`) bleiben, solange keine andere Zeile denselben Wert hat?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn noch keine andere Zeile <code>NULL</code> hat, wäre <code>NULL</code> dann nicht eindeutig?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Toller Gedanke — aber genau darum hat ein PK <strong>zwei</strong> feste Regeln: <mark>niemals doppelt UND niemals <code>NULL</code></mark>! Sonst könnte niemand sicher auf diese Zeile verweisen.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT deptno
     , dname
     , loc
  FROM scott.dept
;
```

**🧪 Dein Experiment**: Schau in [`SCOTT/TIGER`](../schemas/scott-tiger.md#emp-14-rows): Alle 14 Namen (`ENAME`) sind dort aktuell einzigartig! Warum darf `ENAME` trotzdem **kein** Primary Key werden?

??? success "Musterlösung & Erklärung"
    Zwei Mitarbeitende können denselben Nachnamen tragen (z. B. ein zweiter `SMITH`). Ein Primary Key muss fachlich und technisch dauerhaft eindeutig sein — daher nutzt man eine künstliche Nummer wie `EMPNO`.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Ein Primary Key schützt nicht nur gegen heutige Duplikate, sondern gegen alle zukünftigen!</div>

<div class="p1-predict-group" data-lesson="L004">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L005` — Tables mit Foreign Keys verknüpfen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L005">Studio-Tracker <code>L005</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*

**🤔 Kopfkino vorab**: Darf ein **Foreign Key** auf eine Zeile in *derselben* Tabelle zeigen statt auf eine zweite Tabelle?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Auf dieselbe Tabelle? Verweist eine Tabelle dann auf sich selbst?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Ganz genau! Ein Manager ist ja selbst auch ein Mitarbeiter — warum also für Chefs eine eigene Tabelle bauen?“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename
     , deptno
  FROM scott.emp
;
```

**🧪 Dein Experiment**: Schau in [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows): Welche zweite Spalte verweist ebenfalls als Foreign Key auf einen Mitarbeiter (`EMPNO`) — und wer hat dort den Wert `NULL`?

??? success "Musterlösung & Erklärung"
    `MGR` (Manager-ID) verweist auf `EMPNO` des Vorgesetzten (z. B. hat `SMITH` `MGR = 7902` → `FORD`). Nur `KING` hat als oberster Chef `MGR = NULL`.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Foreign Keys verhindern Geister-Verweise — sogar innerhalb derselben Tabelle!</div>

<div class="p1-predict-group" data-lesson="L005">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L006` — Entity-Relationship Diagrams (ERDs) lesen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L006">Studio-Tracker <code>L006</code></a>
</div>

**Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was bedeutet der kleine Kreis in `DEPT ||--o{ EMP` bei `EMP` — muss jede Abteilung mindestens einen Mitarbeiter haben, oder darf sie auch leer sein?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Der Dreizack heißt ‚viele‘, okay — aber wofür steht dieses kleine <code>o</code> davor?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Sieht aus wie eine Null — und bedeutet auch genau <strong>null</strong>! Ein Department darf also auch <code>0</code> Mitarbeitende haben (wie <code>DEPT 40</code>!).“</div>
</div>

```mermaid
erDiagram
    DEPT ||--o{ EMP : "hat Mitarbeiter"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen DEPT (||) und EMP (o{).*

**🔬 Lernbeispiel unter der Lupe**:
- `||` links bei `DEPT`: **genau ein** Department pro Employee.
- `o{` rechts bei `EMP`: **null, ein oder viele** Employees pro Department.

**🧪 Dein Experiment**: Im [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) steht `LOCATIONS ||--o{ DEPARTMENTS`. Übersetze diese Linie in einen klaren deutschen Satz!

??? success "Musterlösung & Erklärung"
    An einem Standort (`LOCATION`) können **0, 1 oder viele** Abteilungen (`DEPARTMENTS`) sitzen; jede Abteilung gehört genau zu einem Standort.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Der Krähenfuß <code>{</code> zeigt immer zur „Viele“-Seite — dort wohnt in den Tabellen auch der Foreign Key!</div>

<div class="p1-predict-group" data-lesson="L006">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L007` — ERDs auf `SELECT`-Queries abbilden

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L007">Studio-Tracker <code>L007</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Ist eine einzelne Mitarbeiterzeile (`SMITH`) im ERD eine **Entity**, ein **Attribute** oder etwas Drittes?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „In der Prüfungsfrage stand: ‚Eine Row entspricht einem Attribute‘ — klingt irgendwie logisch?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Vorsicht, beliebte <code>1Z0-171</code>-Falle! <strong>Attribute</strong> = Spalte (<code>ENAME</code>), <strong>Entity</strong> = Tabelle (<code>EMP</code>), und eine <strong>Row</strong> = eine <em>Instanz</em> der Entity!“</div>
</div>

!!! warning "1Z0-171 Exam Trap"
    Verwechsle **Entity** und **Attribute** nicht mit einzelnen Zeilen: Eine **Row** ist eine *Instanz* einer Entity, keine Tabellenspalte.

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT dname
     , loc
  FROM scott.dept
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Bilde jetzt `SCOTT.EMP` auf eine Query ab, die Name (`ename`) und Abteilungsnummer (`deptno`) ausgibt:
```sql
SELECT XXX
     , XXX
  FROM scott.XXX
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    `EMP` enthält den Foreign Key `DEPTNO`, der auf `DEPT.DEPTNO` zeigt (14 Zeilen).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Entity = Table, Attribute = Column, Row = konkrete Instanz!</div>

<div class="p1-predict-group" data-lesson="L007">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L008` — Die vier SQL Statement Families

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Grundlagen</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L008">Studio-Tracker <code>L008</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*

**🤔 Kopfkino vorab**: `DELETE FROM t;` und `TRUNCATE TABLE t;` leeren beide alle Zeilen einer Tabelle — gehören dann auch beide zur selben SQL-Familie?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Klar, beide löschen ja nur Daten — bestimmt beides DML, oder?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Überraschung! <code>DELETE</code> ist DML (mit <code>ROLLBACK</code> rettbar), aber <code>TRUNCATE</code> zählt zur <strong>DDL</strong> — und löst sofort ein <strong>Auto-Commit</strong> aus!“</div>
</div>

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE (Auto-Commit!)"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) inklusive Auto-Commit-Verhalten.*

**🔬 Lernbeispiel unter der Lupe**:

| Familie | Name | Kernbefehle | Auto-Commit? |
| :--- | :--- | :--- | :---: |
| **DML** | Data Manipulation Language | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Nein |
| **DDL** | Data Definition Language | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | **Ja** |
| **DCL** | Data Control Language | `GRANT`, `REVOKE` | **Ja** |
| **TCL** | Transaction Control Language | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Steuert Transaktion |

**🧪 Dein Experiment**: Warum ist `TRUNCATE TABLE` in der Praxis doppelt riskant, wenn du kurz zuvor noch ein ungespeichertes `UPDATE` getestet hast? *(Tippe erst im Kopf!)*

??? success "Musterlösung & Erklärung"
    `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!). Es löst ein **implizites `COMMIT`** vor und nach der Ausführung aus — damit kannst du weder das `TRUNCATE` noch das vorherige `UPDATE` mehr per `ROLLBACK` zurückholen!

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> DDL und DCL drücken in Oracle automatisch auf den Speicherknopf <code>COMMIT</code>!</div>

<div class="p1-predict-group" data-lesson="L008">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

---

## Teil 3: Erste echte Queries & entspanntes Debuggen (`L009`–`L012`)

### `L009` — Mit der Lab-Umgebung verbinden

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Variante A / FreeSQL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L009">Studio-Tracker <code>L009</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1">FreeSQL Phase 1 ↗</a>
</div>

**Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was passiert, wenn du nur `SELECT COUNT(*) FROM emp;` ohne `scott.` eingibst, während du als ein anderer User angemeldet bist?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Muss ich wirklich immer <code>scott.</code> vor den Tabellennamen tippen?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Ja — solange du nicht selbst als User <code>SCOTT</code> angemeldet bist! Mit <code>scott.emp</code> findet Oracle die Tabelle aus jedem User heraus.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
- **Variante A**: Verbinde VS Code / SQL Developer / `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` ([Variante A Setup](../getting-started/variant-a-inhouse.md)).
- **Variante B**: Öffne **[Phase 1 in FreeSQL ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)** im Browser.
```sql
SELECT COUNT(*)
  FROM scott.dept
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Tippe zuerst die Ausgabe für `scott.emp`, ersetze `XXX` durch `emp` und führe den Smoke-Test aus:
```sql
SELECT COUNT(*)
  FROM scott.XXX
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*)
      FROM scott.emp
    ;
    ```
    Erwartete Ausgabe: **`14`**. Erscheint `ORA-00942`, fehlt meist das `scott.`-Präfix oder der `GRANT SELECT`.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Schema-Präfix <code>schema.tabelle</code> sorgt überall für eindeutige Wege!</div>

<div class="p1-predict-group" data-lesson="L009">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L010a` — Den Tabellen-Bauplan inspizieren (`DESCRIBE`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du inspizierst Spaltennamen und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Was liefert `DESCRIBE`, wenn eine Tabelle **0 Zeilen** enthält — bleibt `DESCRIBE` dann auch leer?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn noch niemand eingetragen ist, zeigt <code>DESCRIBE</code> dann auch nichts?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Spannende Frage! <code>DESCRIBE</code> schaut nur auf den <em>Bauplan</em> (Spalten &amp; Datentypen), nicht auf den Inhalt — es funktioniert selbst bei 0 Zeilen!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
DESCRIBE scott.dept;
```
**Erwartete Ausgabe**: 3 Spalten im Bauplan (`DEPTNO`, `DNAME`, `LOC`).

**🧪 Dein Experiment (Ersetze `XXX`)**: Schätze zuerst, wie viele Spalten `SCOTT.EMP` hat, und ersetze `XXX` durch `emp`:
```sql
DESCRIBE scott.XXX;
```

??? success "Musterlösung & Erklärung"
    ```sql
    DESCRIBE scott.emp;
    ```
    **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>DESCRIBE</code> zeigt ausschließlich das Baugerüst (Metadaten), nie die Datenzeilen!</div>

<div class="p1-predict-group" data-lesson="L010a">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L010b` — Alle Zeilen und Spalten abrufen (`SELECT *`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du fragst sämtliche Zeilen und Spalten einer kleinen Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Was passiert bei `SELECT *`, wenn in einer Tabelle `NULL`-Werte vorkommen — werden diese Zeilen übersprungen?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Zeigt <code>SELECT *</code> bei <code>SCOTT.EMP</code> auch Leute, bei denen <code>COMM</code> leer ist?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Ja, alle! Das Sternchen <code>*</code> holt jede Zeile und jede Spalte — fehlende Werte erscheinen einfach als <code>(null)</code>.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT *
  FROM scott.dept
;
```
**Erwartete Ausgabe**: **4 Zeilen** (`10 ACCOUNTING` bis `40 OPERATIONS`).

**🧪 Dein Experiment (Ersetze `XXX`)**: Frage jetzt alle Zeilen von `scott.emp` ab (ersetze `XXX` durch `emp`) — wie viele Zeilen kommen zurück?
```sql
SELECT *
  FROM scott.XXX
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM scott.emp
    ;
    ```
    Liefert genau **`14` Zeilen**.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>SELECT *</code> lädt alle Spalten und alle Zeilen — ideal für kleine Tabellen wie <code>SCOTT</code>!</div>

<div class="p1-predict-group" data-lesson="L010b">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L011` — `ORA-`-Fehlermeldungen gelassen lesen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio-Tracker <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Warum unterscheidet Oracle streng zwischen `ORA-00942` und `ORA-00904`, obwohl beides „nur Tippfehler“ sind?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn ich mich vertippe, rotzt die Datenbank immer kryptische Codes aus!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Schau mal genau hin: <code>942</code> heißt <em>Tabelle nicht gefunden</em>, <code>904</code> heißt <em>Spalte nicht gefunden</em> — und <code>904</code> druckt sogar das falsche Wort in Großbuchstaben mit!“</div>
</div>

**🔬 Lernbeispiel 1 (`ORA-00942` testen)**:
```sql
SELECT *
  FROM scott.empp
;
```

**🔬 Lernbeispiel 2 (`ORA-00904` testen)**:
```sql
SELECT enmae
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Repariere beide Fehler für `scott.dept`, sodass alle Abteilungsnamen ausgegeben werden:
```sql
SELECT XXX
  FROM scott.XXX
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT dname
      FROM scott.dept
    ;
    ```
    1. `ORA-00942: table or view does not exist` → Tabellenname oder Schema-Prefix falsch.
    2. `ORA-00904: "ENMAE": invalid identifier` → Spaltenname falsch geschrieben.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>942</code> = Tabelle fehlt, <code>904</code> = Spalte falsch geschrieben!</div>

<div class="p1-predict-group" data-lesson="L011">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L012` — Einstieg in das `HR`-Schema

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio-Tracker <code>L012</code></a>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was steckt wohl im größeren `HR`-Schema hinter `HR.EMPLOYEES` und `HR.DEPARTMENTS` — eher 14 und 4 Zeilen wie bei `SCOTT`, oder deutlich mehr?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn eine Tabelle plötzlich 100 oder 100.000 Zeilen hat, füllt <code>SELECT *</code> meinen ganzen Bildschirm!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Genau dafür gibt es <code>FETCH FIRST 5 ROWS ONLY</code> — so holst du dir eine kleine, feine Stichprobe.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT employee_id
     , first_name
     , last_name
     , salary
  FROM hr.employees
 FETCH FIRST 5 ROWS ONLY
;
```
**Erwartete Ausgabe**: 5 Zeilen (`100 Steven King 24000` bis `104 Bruce Ernst 6000`).

**🧪 Dein Experiment (Ersetze `XXX`)**: Schätze erst die Zahl der Abteilungen in `HR.DEPARTMENTS` und prüfe danach mit `departments` für `XXX`:
```sql
SELECT *
  FROM hr.XXX
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM hr.departments
    ;
    ```
    Liefert genau **27 Zeilen** (`HR.EMPLOYEES` hat 107).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Erst <code>SCOTT</code> (14 Zeilen) verstehen, dann mit <code>FETCH FIRST</code> entspannt in <code>HR</code> (107 Zeilen) skalieren!</div>

<div class="p1-predict-group" data-lesson="L012">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

---

## Teil 4: Rechnen, `NULL`-Fallen & schöne Ausgaben (`L013`–`L020b`)

### `L013` — Bestimmte Spalten auswählen (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio-Tracker <code>L013</code></a>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Ändert das Weglassen von Spalten im `SELECT` nur die *Breite* (Spaltenzahl) oder auch die *Länge* (Zeilenzahl) des Ergebnisses?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn ich <code>comm</code> weglasse, fallen dann auch die Mitarbeiter ohne <code>comm</code> weg?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Nein! <code>SELECT</code> wählt nur die <em>Spalten</em> (Projection). Alle 14 Zeilen bleiben da — Zeilen filterst du erst in Phase 2 mit <code>WHERE</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT empno
     , ename
     , job
     , sal
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Gib aus `HR.JOBS` nur `job_id`, `job_title` und `max_salary` aus! Wie viele Zeilen erwartest du?
```sql
SELECT XXX
     , XXX
     , XXX
  FROM hr.jobs
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT job_id
         , job_title
         , max_salary
      FROM hr.jobs
    ;
    ```
    Liefert **19 Zeilen** mit exakt 3 Spalten.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Projection schneidet senkrecht (Spalten), niemals waagerecht (Zeilen)!</div>

<div class="p1-predict-group" data-lesson="L013">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L014` — Arithmetische Ausdrücke (`+`, `-`, `*`, `/`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio-Tracker <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Wenn ich `SELECT sal * 12 FROM scott.emp;` ausführe, steht danach bei `SMITH` dann dauerhaft `9600` statt `800` in der Datenbank?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Ähm — hoffentlich habe ich gerade niemandem aus Versehen das Zwölffache überwiesen?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Entspann dich: <code>SELECT</code> ist 100 % schreibgeschützt! Du rechnest nur für die Anzeige auf deinem Bildschirm.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , sal * 12 AS annual_sal
     , sal * 12 + 500 AS with_bonus
  FROM scott.emp
;
```
**Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

**🧪 Dein Experiment (Ersetze `XXX`)**: Berechne für jeden Mitarbeiter in `scott.emp` das Jahresgehalt (`sal * 12`) plus `500` Bonus:
```sql
SELECT ename
     , sal * XXX + XXX AS jahrespaket
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 + 500 AS jahrespaket
      FROM scott.emp
    ;
    ```
    Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Rechnen im <code>SELECT</code> verändert auf dem Server kein einziges Byte!</div>

<div class="p1-predict-group" data-lesson="L014">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L015` — Operator Precedence (Punkt vor Strich)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio-Tracker <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Wie viel Unterschied liegt bei `SMITH` (`sal = 800`) zwischen `sal + 200 * 12` und `(sal + 200) * 12`?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Liest ein Computer Ausdrücke nicht einfach stur von links nach rechts?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Zum Glück nein — Oracle beherrscht die Schulmathematik: <code>*</code> und <code>/</code> binden immer vor <code>+</code> und <code>-</code>, außer du setzt runde Klammern <code>( )</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal + 100 * 12 AS mit_einmalbonus
     , (sal + 100) * 12 AS mit_monatsplus
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Sage für `SMITH` (`sal = 800`) die Ergebnisse für `+ 200` voraus und setze dann `200` für beide `XXX` ein:
```sql
SELECT ename
     , sal + XXX * 12 AS ohne_klammern
     , (sal + XXX) * 12 AS mit_klammern
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal + 200 * 12 AS ohne_klammern
         , (sal + 200) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```
    Bei `SMITH`: `3200` vs. `12000` (fast `9.000` Unterschied!).

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Klammern <code>( ... )</code> kosten nichts und verhindern Rechenfehler im vierstelligen Bereich!</div>

<div class="p1-predict-group" data-lesson="L015">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L016a` — Die goldene Regel für `NULL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Was kommt bei `SMITH` (`sal = 800`, `comm = NULL`) heraus, wenn du `sal + comm` rechnest — `800` oder `NULL`?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Na <code>800</code>! Wenn bei Provision nichts drinsteht, bekommt er eben <code>800 + 0 = 800</code>!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Genau in diese Falle tappen fast alle beim ersten Mal! <code>NULL</code> heißt <em>unbekannt</em>, nicht <code>0</code> — und <code>800 + unbekannt</code> bleibt leider <strong>unbekannt (<code>NULL</code>)</strong>!“</div>
</div>

```mermaid
flowchart LR
    X["sal + comm"] -->|SMITH: comm = NULL| N["Ergebnis: NULL"]
    X -->|TURNER: comm = 0| Z["Ergebnis: 1500"]
    X -->|ALLEN: comm = 300| P["Ergebnis: 1900"]
```
*Alt-Text: Flussdiagramm zur Berechnung sal + comm bei NULL, 0 und positivem Wert.*

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt `NULL`!

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , comm
     , sal + comm AS total_pay
  FROM scott.emp
;
```
**Erwartete Ausgabe**: `SMITH` (`800 + NULL` → **`NULL`**), `ALLEN` (`1600 + 300` → `1900`), `TURNER` (`1500 + 0` → `1500`).

**🧪 Dein Experiment (Ersetze `XXX`)**: Prüfe in `hr.employees`, was bei `salary + salary * commission_pct` passiert (ersetze `XXX` durch `commission_pct`):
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
    Da `commission_pct` bei Nicht-Vertriebsmitarbeitenden `NULL` ist, bleibt `gesamt_test` in allen 10 Zeilen `NULL`!

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Jede Zahl plus/mal/minus <code>NULL</code> wird sofort selbst zu <code>NULL</code>!</div>

<div class="p1-predict-group" data-lesson="L016a">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L016b` — `NULL` sicher ersetzen mit `NVL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du schützt Rechnungen mit `NVL(spalte, ersatzwert)` vor unerwarteten `NULL`-Werten. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was passiert, wenn du `NVL(sal + comm, 0)` schreibst statt `sal + NVL(comm, 0)`?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Beides fängt doch <code>NULL</code> ab — also kommt bei beiden <code>800</code> raus, oder?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Vorsicht! <code>NVL(800 + NULL, 0)</code> rechnet erst <code>800 + NULL = NULL</code> und macht daraus <code>0</code> — damit verliert <code>SMITH</code> sein komplettes Gehalt! Immer nur die unsichere Spalte einpacken.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename
     , comm
     , NVL(comm, 0) AS comm_sicher
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Repariere `sal + comm` in `scott.emp` mit `NVL`, sodass `NULL` bei `comm` als `0` gezählt wird:
```sql
SELECT ename
     , sal
     , comm
     , sal + XXX(comm, 0) AS gesamt
  FROM scott.emp
;
```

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

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>NVL(comm, 0)</code> direkt um die unsichere Spalte legt <code>NULL</code> sicher still!</div>

<div class="p1-predict-group" data-lesson="L016b">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L017a` — Column Aliases mit `AS`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du benennst Ausgabespalten mit `AS` lesbar um und kennst die automatische Großschreibung. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Wenn ich `AS jahres_gehalt` klein schreibe, übernimmt Oracle dann die Kleinschreibung im Tabellenkopf?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Klar, es zeigt bestimmt exakt <code>jahres_gehalt</code>!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Alles ohne Anführungszeichen macht Oracle automatisch <code>UPPERCASE</code> — also erscheint <code>JAHRES_GEHALT</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename AS employee_name
     , sal * 12 AS annual_sal
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Vergib für `ename` den Alias `mitarbeiter` und für `sal * 12` den Alias `jahres_gehalt`:
```sql
SELECT ename AS XXX
     , sal * 12 AS XXX
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS mitarbeiter
         , sal * 12 AS jahres_gehalt
      FROM scott.emp
    ;
    ```
    Oracle macht daraus im Ergebnis `MITARBEITER` und `JAHRES_GEHALT`.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Unquotierte Aliase verwandelt Oracle immer automatisch in Großbuchstaben!</div>

<div class="p1-predict-group" data-lesson="L017a">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L017b` — Leerzeichen & Schreibweise mit `"Double Quotes"`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du verwendest doppelte Anführungszeichen (`"..."`) für Spalten-Aliase mit Leerzeichen oder exakter Groß-/Kleinschreibung. *(Bloom: Analysieren)*

**🤔 Kopfkino vorab**: Darf man einen Spaltennamen mit Leerzeichen wie `'Annual Salary'` einfach in **einfache** Anführungszeichen setzen?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Text kommt doch immer in <code>'Single Quotes'</code>, oder gilt das auch für Spaltentitel?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Genau aufpassen: <code>'Single Quotes'</code> sind für <em>Werte</em> (Daten). Für Spalten-Aliases mit Leerzeichen brauchst du zwingend <strong><code>&quot;Double Quotes&quot;</code></strong>!“</div>
</div>

!!! warning "1Z0-171 Exam Trap"
    Leerzeichen, Sonderzeichen oder erhaltene Groß-/Kleinschreibung erfordern `"Double Quotes"`, **niemals** `'Single Quotes'` (`ORA-00923`).

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename AS "Employee Name"
     , sal * 12 AS "Annual Salary"
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Setze für `sal * 12` den exakten Spaltentitel `"Jahres Gehalt"` (mit Leerzeichen) ein:
```sql
SELECT ename AS "Mitarbeiter"
     , sal * 12 AS "XXX"
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS "Mitarbeiter"
         , sal * 12 AS "Jahres Gehalt"
      FROM scott.emp
    ;
    ```
    Doppelte Anführungszeichen erzwingen exakte Groß-/Kleinschreibung und erlauben Leerzeichen.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>'Single'</code> = String-Inhalt, <code>"Double"</code> = Name/Alias!</div>

<div class="p1-predict-group" data-lesson="L017b">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L018a` — Concatenation (`||`) & Textliterale

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Wenn in `L016a` schon `800 + NULL = NULL` war — liefert `'Hello ' || NULL || 'World'` dann folgerichtig auch `NULL`?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn <code>NULL</code> alles kaputtmacht, müsste der Satz dann komplett verschwinden!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Überraschung! Bei Textverkettung (<code>||</code>) ist Oracle gnädig: Ein <code>NULL</code> verhält sich dort wie ein leerer String <code>''</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT ename || ' works as a ' || job AS summary
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Setze `NULL` für `XXX` ein und prüfe deine Vorhersage:
```sql
SELECT 'Hello ' || XXX || 'World' AS greeting
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 'Hello ' || NULL || 'World' AS greeting
      FROM dual
    ;
    ```
    **`'Hello World'`**! Anders als Arithmetik (`+`) ignoriert `||` ein `NULL` und behandelt es wie einen leeren String.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Bei <code>+</code> zerstört <code>NULL</code> die Rechnung, bei <code>||</code> bleibt der Text erhalten!</div>

<div class="p1-predict-group" data-lesson="L018a">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L018b` — Alternative Quote Operator (`q'[...]'`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verwendest `q'[...]'`, um Apostrophe sicher in Textliteralen unterzubringen. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was passiert, wenn du `'Department's Name: '` ohne besondere Vorkehrung schreibst?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Dann hält Oracle das Apostroph nach <code>Department</code> für das String-Ende und meldet einen Syntaxfehler!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Volltreffer! Und statt vierfach Hochkommas zu zählen, nimmst du einfach <code>q'[Department's Name: ]'</code>!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT q'[Department's Name: ]' || dname AS label
  FROM scott.dept
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Erzeuge für alle 14 Mitarbeitenden in `scott.emp` mit `q'[...]'` den Text `Employee's Name: SMITH` (ersetze `XXX` durch `ename`):
```sql
SELECT q'[Employee's Name: ]' || XXX AS emp_label
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT q'[Employee's Name: ]' || ename AS emp_label
      FROM scott.emp
    ;
    ```
    Sauberes Apostroph ohne Syntaxfehler auf allen 14 Zeilen!

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Mit <code>q'[...]'</code> verlieren Apostrophe in Strings jeden Schrecken!</div>

<div class="p1-predict-group" data-lesson="L018b">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L019` — Duplikate entfernen mit `DISTINCT`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio-Tracker <code>L019</code></a>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

**🤔 Kopfkino vorab**: Darf ich `SELECT deptno, DISTINCT job FROM scott.emp;` schreiben, um nur doppelte Jobs auszublenden?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Ich will ja nur <code>job</code> eindeutig machen — also setze ich <code>DISTINCT</code> direkt vor <code>job</code>, richtig?“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Nein, das wirft sofort <code>ORA-00936</code>! <code>DISTINCT</code> gilt immer für die <em>gesamte Zeile</em> und steht genau 1× direkt nach <code>SELECT</code>.“</div>
</div>

!!! warning "1Z0-171 Exam Trap"
    `DISTINCT` gilt immer für die **Kombination aller Spalten** und darf nur **einmal direkt nach `SELECT`** stehen (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`).

**🔬 Lernbeispiel 1 (1 Spalte → 3 Zeilen `10, 20, 30`)**:
```sql
SELECT DISTINCT deptno
  FROM scott.emp
;
```

**🔬 Lernbeispiel 2 (2 Spalten → 9 eindeutige Paare)**:
```sql
SELECT DISTINCT deptno
     , job
  FROM scott.emp
;
```

**🧪 Dein Experiment (Ersetze `XXX`)**: Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal und sortiert aus:
```sql
SELECT XXX deptno
     , job
  FROM scott.emp
 ORDER BY deptno
     , job
;
```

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

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Einmal <code>DISTINCT</code> ganz vorn hinter <code>SELECT</code> reicht für alle Spalten zusammen!</div>

<div class="p1-predict-group" data-lesson="L019">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L020a` — Die `DUAL`-Tabelle für einmalige Berechnungen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen unabhängig von Benutzertabellen. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Was passiert, wenn du `SELECT 24 * 60 FROM scott.emp;` statt `FROM dual;` ausführst?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Wenn <code>24 * 60</code> gar keine Spalte aus <code>emp</code> benutzt, druckt Oracle es sicher nur einmal!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Schönes Experiment! <code>FROM scott.emp</code> hat 14 Zeilen — also druckt Oracle dir <code>1440</code> gleich <strong>14-mal</strong>! Genau deshalb gibt es die 1-Zeilen-Tabelle <code>DUAL</code>.“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT 24 * 60 AS mins_per_day
  FROM dual
;
```
*(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt auch `SELECT 24 * 60;`, für `1Z0-171` bleibt `FROM dual` der Prüfungsstandard.

**🧪 Dein Experiment (Ersetze `XXX`)**: Berechne mit `DUAL`, wie viele Stunden eine Woche hat (`7 * 24`):
```sql
SELECT XXX * 24 AS stunden_pro_woche
  FROM dual
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 7 * 24 AS stunden_pro_woche
      FROM dual
    ;
    ```
    Liefert `168` in genau **1 Zeile**.

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> Die Anzahl Ergebniszeilen hängt immer von der Tabelle hinter <code>FROM</code> ab — bei <code>DUAL</code> ist es exakt 1!</div>

<div class="p1-predict-group" data-lesson="L020a">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

### `L020b` — Aktuelles Datum mit `SYSDATE` & Phase-1-Review

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datum ab und prüfst deinen Phase-1-Wissensstand. *(Bloom: Anwenden)*

**🤔 Kopfkino vorab**: Braucht die Oracle-Funktion `SYSDATE` eigentlich leere Klammern `SYSDATE()`, oder meckert Oracle dann?

<div class="p1-dialog">
  <div class="p1-bubble-student"><strong>Du:</strong> „Aus anderen Programmiersprachen kenne ich <code>today()</code> mit Klammern!“</div>
  <div class="p1-bubble-coach"><strong>Coach Alex:</strong> „Guter Instinkt, aber in Oracle SQL heißt es einfach <code>SYSDATE</code> <strong>ohne</strong> Klammern — sonst gibt’s einen Syntaxfehler!“</div>
</div>

**🔬 Lernbeispiel unter der Lupe (Copy-Paste ausführbar)**:
```sql
SELECT SYSDATE AS heute
  FROM dual
;
```

**🧪 Dein Experiment (Phase-1-Abschluss — Ersetze `XXX`)**: Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeitenden den Satz `SMITH (CLERK) earns 800 per month` in einer Spalte `"Employee Summary"` ausgibt (ersetze beide `XXX` durch `job` und `sal`):
```sql
SELECT ename || ' (' || XXX || ') earns ' || XXX || ' per month' AS "Employee Summary"
  FROM scott.emp
;
```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    Danach: Wiederhole die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und starte voller Selbstvertrauen in Phase 2!

<div class="p1-aha-card">💡 <strong>Aha-Karte:</strong> <code>SYSDATE</code> steht immer ohne Klammern — und mit <code>||</code> + <code>"Double Quotes"</code> baust du im Nu lesbare Berichte!</div>

<div class="p1-predict-group" data-lesson="L020b">
  <span class="p1-predict-label">Dein Vorhersage-Check:</span>
  <button type="button" class="p1-predict-btn" data-outcome="hit">🎯 Genau richtig getippt</button>
  <button type="button" class="p1-predict-btn" data-outcome="aha">💡 Überrascht — wieder was gelernt!</button>
</div>

---

## Überblick: Kern-ERD `SCOTT`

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
  <a href="../phase-01d/" class="is-active">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>
