# Phase 1c: 🎮 SQL-Questbook — Abenteuer, XP & Bosskampf (`L001`–`L020b`)

<div class="p1-variant-theme p1-theme-c" aria-hidden="true"></div>

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/" class="is-active">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>

Willkommen in der **Gilde der Daten-Abenteurer**! Dein Gilden-Mentor führt dich heute durch **25 fokussierte Quests in 4 Welten** — jede Quest widmet sich genau **einer einzigen Funktion oder einem Befehl**. Jedes SQL-Beispiel lässt sich direkt **1:1 per Copy-Paste in Oracle ausführen**, und bei anpassbaren Übungen zeigt dir **`XXX`** sofort, wo dein Zauber hingehört.

Sammle `50 XP` pro Quest (bis `1250 XP`), verdiene optionale `⚡ Bonus-Sterne (+10 XP)` und steige vom **Daten-Lehrling** zum **Phase-1-Champion** auf!

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` → `HR` · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1c" data-mode="rpg" data-total="25">
  <div class="p1-hud-top">
    <div class="p1-hud-title">🎮 Abenteurer-Status (Phase 1)</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 25 Quests · 0 XP</span>
      <span class="p1-hud-rank" data-p1-rank>Daten-Lehrling 🌱</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">🏕️ Basislager-Pass</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">🏰 Turm-Architekt:in</span>
    <span class="p1-badge" data-requires="L009,L010a,L010b,L011,L012">🗝️ Tor-Schlüssel</span>
    <span class="p1-badge" data-requires="L013,L014,L015,L016a,L016b,L017a,L017b,L018a,L018b,L019,L020a">🛡️ NULL-Bändiger:in</span>
    <span class="p1-badge" data-requires="L020b">🐉 Boss besiegt</span>
    <span class="p1-badge" data-requires="bonus:3">⚡ Stern-Sammler:in (3+ Bonus)</span>
  </div>
  <div class="p1-hud-footer">
    <span class="p1-feedback" data-p1-feedback aria-live="polite">Wähle deine erste Quest! Fortschritt & XP bleiben lokal gespeichert.</span>
    <button type="button" class="p1-reset-btn" data-p1-reset>Questbook zurücksetzen</button>
  </div>
</div>

---

## Welt 0: Das Basislager (`L001`–`L002`)

### `L001` — Quest 1: Kursstart & Identical Checkpoint #0

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 45 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L001">Studio <code>L001</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0">Checkpoint <code>CP-0</code> ↗</a>
</div>

**Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Bevor wir den ersten Dungeon betreten, schauen wir auf deine Start-Ausrüstung! In **`CP-0`** prüfst du ohne Hilfsmittel, was du heute schon kennst. Raten gehört ausdrücklich zum Spiel — jeder falsche Tipp macht später deinen XP-Sprung umso sichtbarer!

!!! warning "🔮 Orakel-Warnung"
    Schlage während `CP-0` **nichts** nach! Ein ehrlicher Ausgangswert von **10–25 %** ist der perfekte Ausgangspunkt für dein Abenteuer.

**⚔️ Trainings-Runde (Lernbeispiel)**: Lies 10 Minuten im [Selbststudium-Leitfaden](../getting-started/self-study-guide.md) und schau dir an, wie die Confidence-Skala (`1/5` = komplett geraten bis `5/5` = bombensicher) in Part C funktioniert.

**🎯 Deine Quest**: Öffne **[`CP-0` im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)**, beantworte alle 22 Fragen + 3 SQL Tasks **ohne Spicken** (25–30 Min.), bewerte ehrlich dein Vertrauen je Domain und reiche ein.

??? tip "Schriftrolle des Tipps"
    Du darfst bei den 3 offenen SQL-Aufgaben in `CP-0` ruhig eine kurze Notiz oder Vermutung schreiben — niemand bewertet deine Start-Werte streng!

??? success "Musterlösung & Erklärung"
    Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit deine Lernkurve unverfälscht messbar bleibt.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L001" data-xp="50" data-label-todo="⚔️ Quest L001 abschließen (+50 XP)" data-label-done="✅ L001 geschafft (+50 XP)">⚔️ Quest L001 abschließen (+50 XP)</button>
</div>

### `L002` — Quest 2: Baseline-Reflexion & Reiseroute

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 15 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L002">Studio <code>L002</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0"><code>CP-0</code> Reflexion ↗</a>
</div>

**Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Jeder kluge Held speichert seinen Spielstand und legt sein Reisetempo fest. Exportiere deinen ersten Snapshot und suche die Domains, in denen dein Bauchgefühl noch vom echten Wissen abweicht!

**⚔️ Trainings-Runde (Lernbeispiel)**: Ein typischer Snapshot-Eintrag: *„Domain `NULL & Conditions`: Confidence `3/5`, Score `0 %` → spannender blinder Fleck! Tempo: `10 Lektionen/Woche`“*.

**🎯 Deine Quest**:
1. Fülle die 4 Reflexionsfragen unter `CP-0` aus und exportiere deinen Snapshot (`.json`).
2. Notiere die **2 Domains** mit dem größten Abstand zwischen Confidence und Score und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) `6`, `10` oder `40` Lektionen pro Woche.

??? tip "Schriftrolle des Tipps"
    Die JSON-Datei kannst du später in Phase 10 wieder laden oder direkt mit `CP-5` vergleichen!

??? success "Musterlösung & Erklärung"
    Typische Einsteiger-Lücke sind `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log bleibt im Studio sicher gespeichert.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L002" data-xp="50" data-label-todo="⚔️ Quest L002 abschließen (+50 XP)" data-label-done="✅ L002 geschafft (+50 XP)">⚔️ Quest L002 abschließen (+50 XP)</button>
</div>

---

## Welt 1: Der Turm der Tabellen (`L003`–`L008`)

### `L003` — Quest 3: Das zerbrechliche Excel-Schloss

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L003">Studio <code>L003</code></a>
</div>

**Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: In riesigen Excel-Tabellen wiederholen sich Abteilungsnamen und Städte in jeder Zeile — zieht eine Abteilung um, vergisst jemand eine Zeile und die Daten zerfallen (**Update-Anomalie**). Ein **RDBMS** legt jeden Fakt an *genau einen* sicheren Ort!

**⚔️ Trainings-Runde (Lernbeispiel)**:

| Excel-Schloss (alles in 1 Liste) | Relationale Festung (`DEPT` + `EMP`) |
| :--- | :--- |
| `'DALLAS'` wird 5× abgeschrieben | `'DALLAS'` steht **1×** in `SCOTT.DEPT` (`deptno = 20`) |
| Zwei Kopien driften auseinander | **Single Source of Truth** für alle |
| Formeln & Rohdaten sind verklebt | Daten & Abfragen (`SELECT`) sind sauber getrennt |

**🎯 Deine Quest**: Beschreibe **2 Gefahren**, wenn du in einer einzigen Excel-Tabelle zusätzlich den letzten Mitarbeiter der Abteilung `OPERATIONS` löschst — im Vergleich zu `SCOTT.DEPT`.

??? tip "Schriftrolle des Tipps"
    Überlege: Wo bleiben `DEPTNO = 40` und `BOSTON`, wenn ihre letzte Zeile verschwindet?

??? success "Musterlösung & Erklärung"
    1. **Lösch-Anomalie**: Mit dem letzten Mitarbeiter gehen auch `40`, `OPERATIONS` und `BOSTON` verloren. In `SCOTT.DEPT` bleibt `DEPT 40` dagegen vollständig erhalten!
    2. **Redundanz / Inkonsistenz**: Mehrfach eingetragene Städte führen leicht zu Schreibvarianten (`Dallas` vs. `DALLAS`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L003" data-xp="50" data-label-todo="⚔️ Quest L003 abschließen (+50 XP)" data-label-done="✅ L003 geschafft (+50 XP)">⚔️ Quest L003 abschließen (+50 XP)</button>
</div>

### `L004` — Quest 4: Steine, Reihen & das Siegel des Primary Keys

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L004">Studio <code>L004</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Jede **Table** sammelt genau eine Objektart (`DEPT`). Jede **Row** ist ein konkreter Datensatz, jede **Column** eine Eigenschaft (`deptno`, `dname`, `loc`). Der **Primary Key (PK)** ist das magische Identitäts-Siegel jeder Zeile: ==niemals doppelt und niemals `NULL`==!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT deptno
     , dname
     , loc
  FROM scott.dept
;
```

**🎯 Deine Quest**: Prüfe [`SCOTT/TIGER`](../schemas/scott-tiger.md#emp-14-rows): Obwohl aktuell alle 14 Nachnamen (`ENAME`) unterschiedlich sind — warum wäre `ENAME` ein fataler Primary Key?

**⚡ Bonus-Stern (+10 XP)**: Schau nach, aus **welchen zwei Spalten** der zusammengesetzte Primary Key von `HR.JOB_HISTORY` im [`HR`-Schema](../schemas/hr-schema.md) besteht!

??? tip "Schriftrolle des Tipps"
    Ein zweiter Mensch mit demselben Nachnamen genügt, um `ENAME` als eindeutiges Siegel zu sprengen.

??? success "Musterlösung & Erklärung"
    Zwei Mitarbeitende können denselben Nachnamen haben (z. B. ein zweiter `SMITH`). Ein PK muss dauerhaft eindeutig bleiben — daher nutzt man künstliche Nummern wie `EMPNO`. *(Bonus: `HR.JOB_HISTORY` kombiniert `(EMPLOYEE_ID, START_DATE)`.)*

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L004" data-xp="50" data-label-todo="⚔️ Quest L004 abschließen (+50 XP)" data-label-done="✅ L004 geschafft (+50 XP)">⚔️ Quest L004 abschließen (+50 XP)</button>
  <button type="button" class="p1-bonus-btn" data-lesson="L004" data-bonus="10" data-label-todo="⚡ Bonus-Stern (+10 XP)" data-label-done="🌟 Bonus gesichert (+10 XP)">⚡ Bonus-Stern (+10 XP)</button>
</div>

### `L005` — Quest 5: Die Brücke der Foreign Keys

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L005">Studio <code>L005</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*

**🧙 Mentoren-Briefing**: `EMP.DEPTNO` ist ein **Foreign Key (FK)**, der direkt auf den Primary Key `DEPT.DEPTNO` zeigt. Dank **Referential Integrity** schützt Oracle die Brücke: Niemand kann mit `deptno = 99` angelegt werden, solange es keine Abteilung `99` in `DEPT` gibt!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , deptno
  FROM scott.emp
;
```

**🎯 Deine Quest**: Finde in [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows) die zweite Spalte, die auf einen Vorgesetzten *derselben Tabelle (`EMPNO`)* verweist — und wer damit `SMITH`s Chef ist.

??? tip "Schriftrolle des Tipps"
    Schau bei `SMITH (7369)` in die Spalte `MGR` und suche diese Nummer in `EMPNO`.

??? success "Musterlösung & Erklärung"
    `MGR` (Manager-ID) verweist auf `EMPNO` des Vorgesetzten (`SMITH` hat `MGR = 7902` → das ist `FORD`). Nur Präsident `KING` hat `MGR = NULL`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L005" data-xp="50" data-label-todo="⚔️ Quest L005 abschließen (+50 XP)" data-label-done="✅ L005 geschafft (+50 XP)">⚔️ Quest L005 abschließen (+50 XP)</button>
</div>

### `L006` — Quest 6: Die Runen der Krähenfüße (`ERD`)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L006">Studio <code>L006</code></a>
</div>

**Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Ein **ERD** zeigt die Architektur deiner Welt auf einen Blick. Die doppelten Striche (`||`) bedeuten *genau eins*, und der kleine Kreis plus Krähenfuß (`o{`) steht für *null, ein oder viele*.

```mermaid
erDiagram
    DEPT ||--o{ EMP : "hat Mitarbeiter"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen DEPT (||) und EMP (o{).*

**⚔️ Trainings-Runde (Lernbeispiel)**: Aus `DEPT ||--o{ EMP` liest du direkt ab: Ein Department beschäftigt `0`, `1` oder `viele` Employees (z. B. `0` in `DEPT 40`), und jeder Employee gehört zu `genau einem` Department.

**🎯 Deine Quest**: Lies im [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) die Beziehung `LOCATIONS ||--o{ DEPARTMENTS` und erkläre ihre fachliche Bedeutung.

??? tip "Schriftrolle des Tipps"
    Welche Seite trägt den Kreis `o{` und darf damit `0` oder `viele` verknüpfte Einträge haben?

??? success "Musterlösung & Erklärung"
    An einem Standort (`LOCATION`) können **0, 1 oder viele** Abteilungen (`DEPARTMENTS`) liegen; jede Abteilung sitzt genau an einem Standort.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L006" data-xp="50" data-label-todo="⚔️ Quest L006 abschließen (+50 XP)" data-label-done="✅ L006 geschafft (+50 XP)">⚔️ Quest L006 abschließen (+50 XP)</button>
</div>

### `L007` — Quest 7: Vom ERD-Bauplan zum `SELECT`-Zauber

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L007">Studio <code>L007</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: So übersetzt du jedes ERD im Schlaf in SQL:
- **Entity** (Kästchen) → **Table** in `FROM dept`
- **Attribute** (Feld im Kästchen) → **Column** in `SELECT dname, loc`
- **Relationship** (Verbindung) → **Join Condition** (`ON e.deptno = d.deptno`)

!!! warning "🔮 Orakel-Warnung (1Z0-171 Exam Trap)"
    Verwechsle **Entity** und **Attribute** nicht mit einer **Row**: Eine Row ist eine konkrete *Instanz* einer Entity!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT dname
     , loc
  FROM scott.dept
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Bilde das ERD `SCOTT.DEPT` → `SCOTT.EMP` auf eine Abfrage ab, die `ename` und `deptno` aller Angestellten ausgibt:
```sql
SELECT XXX
     , XXX
  FROM scott.XXX
;
```

??? tip "Schriftrolle des Tipps"
    Die gesuchten Attribute heißen `ename` und `deptno`, die Entity heißt `emp`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    `EMP` enthält den Foreign Key `DEPTNO`, der auf `DEPT.DEPTNO` zeigt (14 Zeilen).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L007" data-xp="50" data-label-todo="⚔️ Quest L007 abschließen (+50 XP)" data-label-done="✅ L007 geschafft (+50 XP)">⚔️ Quest L007 abschließen (+50 XP)</button>
</div>

### `L008` — Quest 8: Die vier Gilden der SQL-Befehle

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Grundlagen</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L008">Studio <code>L008</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*

**🧙 Mentoren-Briefing**: Kenn deine vier Magie-Schulen, bevor du einen Zauber wirkst! Während `DML` einen Rückwärtsgang (`ROLLBACK`) hat, schlagen `DDL` und `DCL` sofort ein unumkehrbares **Auto-Commit** ein.

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE (Auto-Commit!)"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) mit Auto-Commit-Markierung.*

**⚔️ Trainings-Runde (Lernbeispiel)**:

| Gilde | Vollständiger Name | Kernzauber | Auto-Commit? |
| :--- | :--- | :--- | :---: |
| **DML** | Data Manipulation Language | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Nein |
| **DDL** | Data Definition Language | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | **Ja!** |
| **DCL** | Data Control Language | `GRANT`, `REVOKE` | **Ja!** |
| **TCL** | Transaction Control Language | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Steuert Transaktion |

**🎯 Deine Quest**: Zu welcher Gilde gehört `TRUNCATE TABLE`, und warum endet der Versuch, danach schnell `ROLLBACK` zu rufen, in einer bösen Überraschung?

**⚡ Bonus-Stern (+10 XP)**: Zu welcher Familie gehört `MERGE`?

??? tip "Schriftrolle des Tipps"
    `TRUNCATE` löscht keine einzelnen Zeilen mit `WHERE`, sondern setzt die komplette Tabellenstruktur zurück — genau wie ein Umbau!

??? success "Musterlösung & Erklärung"
    `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!) und löst sofort ein **implizites `COMMIT`** aus — kein `ROLLBACK` möglich! *(Bonus: `MERGE` gehört zur **DML** und ist daher mit `ROLLBACK` rückgängig machbar.)*

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L008" data-xp="50" data-label-todo="⚔️ Quest L008 abschließen (+50 XP)" data-label-done="✅ L008 geschafft (+50 XP)">⚔️ Quest L008 abschließen (+50 XP)</button>
  <button type="button" class="p1-bonus-btn" data-lesson="L008" data-bonus="10" data-label-todo="⚡ Bonus-Stern (+10 XP)" data-label-done="🌟 Bonus gesichert (+10 XP)">⚡ Bonus-Stern (+10 XP)</button>
</div>

---

## Welt 2: Das Tor zur Datenbank (`L009`–`L012`)

### `L009` — Quest 9: Das Tor öffnen (Lab-Verbindung)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Variante A / FreeSQL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L009">Studio <code>L009</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1">FreeSQL Phase 1 ↗</a>
</div>

**Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Genug Theorie — wir öffnen das echte Datenbank-Tor! Entweder über deine firmeninterne PDB (**Variante A**, [Setup](../getting-started/variant-a-inhouse.md)) oder sofort im Browser über **[Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)** (**Variante B**).

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT COUNT(*)
  FROM scott.dept
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Prüfe auf dieselbe Art `scott.emp` (ersetze `XXX` durch `emp`) — welche Zahl erscheint?
```sql
SELECT COUNT(*)
  FROM scott.XXX
;
```

??? tip "Schriftrolle des Tipps"
    Erscheint `ORA-00942`, prüfe kurz das `scott.`-Präfix oder lade das Phase-1-Lab-Skript in FreeSQL!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT COUNT(*)
      FROM scott.emp
    ;
    ```
    Erwartete Ausgabe: **`14`**. Das Tor zur Oracle-Welt steht weit offen!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-xp="50" data-label-todo="⚔️ Quest L009 abschließen (+50 XP)" data-label-done="✅ L009 geschafft (+50 XP)">⚔️ Quest L009 abschließen (+50 XP)</button>
</div>

### `L010a` — Quest 10a: Der Röntgenblick (`DESCRIBE`)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du inspizierst Spaltennamen und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Mit `DESCRIBE` röntgst du jede unbekannte Tabelle auf ihre Spalten und Datentypen — ohne eine einzige Datenzeile zu laden!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
DESCRIBE scott.dept;
```
**Erwartete Ausgabe**: 3 Spalten (`DEPTNO`, `DNAME`, `LOC`).

**🎯 Deine Quest (Ersetze `XXX`)**: Röntge **`SCOTT.EMP`** (ersetze `XXX` durch `emp`) — wie viele Spalten besitzt die Tabelle?
```sql
DESCRIBE scott.XXX;
```

??? tip "Schriftrolle des Tipps"
    Die Anzahl der Ausgabezeilen bei `DESCRIBE` verrät exakt die Spaltenanzahl!

??? success "Musterlösung & Erklärung"
    ```sql
    DESCRIBE scott.emp;
    ```
    **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010a" data-xp="50" data-label-todo="⚔️ Quest L010a abschließen (+50 XP)" data-label-done="✅ L010a geschafft (+50 XP)">⚔️ Quest L010a abschließen (+50 XP)</button>
</div>

### `L010b` — Quest 10b: Alles ans Licht (`SELECT *`)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du fragst sämtliche Zeilen und Spalten einer kleinen Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Mit `SELECT *` holst du alle Zeilen und alle Spalten einer Tabelle ins Licht.

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT *
  FROM scott.dept
;
```
**Erwartete Ausgabe**: 4 Zeilen (`10 ACCOUNTING` bis `40 OPERATIONS`).

**🎯 Deine Quest (Ersetze `XXX`)**: Frage sämtliche Zeilen von **`SCOTT.EMP`** ab (ersetze `XXX` durch `emp`) — wie viele Zeilen erscheinen?
```sql
SELECT *
  FROM scott.XXX
;
```

??? tip "Schriftrolle des Tipps"
    Zähle die gelieferten Mitarbeiterzeilen im Ergebnis-Grid!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM scott.emp
    ;
    ```
    Liefert genau **`14` Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010b" data-xp="50" data-label-todo="⚔️ Quest L010b abschließen (+50 XP)" data-label-done="✅ L010b geschafft (+50 XP)">⚔️ Quest L010b abschließen (+50 XP)</button>
</div>

### `L011` — Quest 11: Die zwei `ORA-`-Kobolde bändigen

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Wer `ORA-`-Fehler lesen kann, verliert sofort jede Scheu vor roten Zeilen! Wir locken die zwei häufigsten Kobolde jetzt absichtlich aus ihrem Versteck.

**⚔️ Trainings-Runde 1 (`ORA-00942` — Tabellenfehler testen)**:
```sql
SELECT *
  FROM scott.empp
;
```

**⚔️ Trainings-Runde 2 (`ORA-00904` — Spaltenfehler testen)**:
```sql
SELECT enmae
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Bändige beide Fehler für `scott.dept`, sodass die Abteilungsnamen sauber erscheinen:
```sql
SELECT XXX
  FROM scott.XXX
;
```

??? tip "Schriftrolle des Tipps"
    `ORA-00942` = Tabelle falsch (`dept`), `ORA-00904` = Spalte falsch (`dname`).

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT dname
      FROM scott.dept
    ;
    ```
    1. `ORA-00942: table or view does not exist` → Tabellenname oder Schema-Prefix falsch.
    2. `ORA-00904: "ENMAE": invalid identifier` → Spaltenname falsch geschrieben.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L011" data-xp="50" data-label-todo="⚔️ Quest L011 abschließen (+50 XP)" data-label-done="✅ L011 geschafft (+50 XP)">⚔️ Quest L011 abschließen (+50 XP)</button>
</div>

### `L012` — Quest 12: Reise ins große `HR`-Reich

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio <code>L012</code></a>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Auf ins Königreich `HR` (107 Mitarbeitende, 27 Abteilungen)! Um nicht von hunderten Zeilen erschlagen zu werden, setzen wir mit `FETCH FIRST 5 ROWS ONLY` ein sauber begrenztes Sichtfenster.

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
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

**🎯 Deine Quest (Ersetze `XXX`)**: Wie viele Abteilungen stehen in `HR.DEPARTMENTS`? Ersetze `XXX` durch `departments`:
```sql
SELECT *
  FROM hr.XXX
;
```

**⚡ Bonus-Stern (+10 XP)**: Begrenze die Ausgabe von `HR.DEPARTMENTS` testweise auf nur **3 Zeilen**!

??? tip "Schriftrolle des Tipps"
    Mit `FETCH FIRST 3 ROWS ONLY` holst du dir nur eine kleine Vorschau.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT *
      FROM hr.departments
    ;
    ```
    Liefert **27 Zeilen**. *(Bonus: `SELECT * FROM hr.departments FETCH FIRST 3 ROWS ONLY;`)*

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-xp="50" data-label-todo="⚔️ Quest L012 abschließen (+50 XP)" data-label-done="✅ L012 geschafft (+50 XP)">⚔️ Quest L012 abschließen (+50 XP)</button>
  <button type="button" class="p1-bonus-btn" data-lesson="L012" data-bonus="10" data-label-todo="⚡ Bonus-Stern (+10 XP)" data-label-done="🌟 Bonus gesichert (+10 XP)">⚡ Bonus-Stern (+10 XP)</button>
</div>

---

## Welt 3: Die Schatzkammer der Queries (`L013`–`L020b`)

### `L013` — Quest 13: Gezielte Beute (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio <code>L013</code></a>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Profis schleppen niemals den ganzen Tresor durch die Gegend — sie greifen per **Projection** exakt nur die Spalten heraus, die für den Bericht zählen.

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT empno
     , ename
     , job
     , sal
  FROM scott.emp
;
```
**Erwartete Ausgabe**: 14 Zeilen, aber nur noch **4 statt 8 Spalten**.

**🎯 Deine Quest (Ersetze `XXX`)**: Hole aus `HR.JOBS` ausschließlich die Spalten `job_id`, `job_title` und `max_salary`:
```sql
SELECT XXX
     , XXX
     , XXX
  FROM hr.jobs
;
```

??? tip "Schriftrolle des Tipps"
    Setze die drei Spaltennamen im 6-Char-River-Stil ein (`job_id`, `job_title`, `max_salary`).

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
  <button type="button" class="p1-check-btn" data-lesson="L013" data-xp="50" data-label-todo="⚔️ Quest L013 abschließen (+50 XP)" data-label-done="✅ L013 geschafft (+50 XP)">⚔️ Quest L013 abschließen (+50 XP)</button>
</div>

### `L014` — Quest 14: Alchemie mit Zahlen (`+`, `-`, `*`, `/`)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Verwandle Monatsgehälter live in Jahrespakete — und zwar völlig risikolos, denn die echte Tabelle auf dem Server ändert sich durch ein `SELECT` keinen Millimeter!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , sal * 12 AS annual_sal
     , sal * 12 + 500 AS with_bonus
  FROM scott.emp
;
```
**Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

**🎯 Deine Quest (Ersetze `XXX`)**: Berechne für alle 14 Personen in `scott.emp` das Jahresgehalt (`sal * 12`) plus `500` Bonus als `jahrespaket`:
```sql
SELECT ename
     , sal * XXX + XXX AS jahrespaket
  FROM scott.emp
;
```

??? tip "Schriftrolle des Tipps"
    Zwölf Monate mal Gehalt (`12`) plus einmalig `500`!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal * 12 + 500 AS jahrespaket
      FROM scott.emp
    ;
    ```
    Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L014" data-xp="50" data-label-todo="⚔️ Quest L014 abschließen (+50 XP)" data-label-done="✅ L014 geschafft (+50 XP)">⚔️ Quest L014 abschließen (+50 XP)</button>
</div>

### `L015` — Quest 15: Macht der Klammern (Operator Precedence)

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: `*` und `/` binden immer stärker als `+` und `-`. Nur runde Klammern `( )` zwingen Oracle, zuerst zu addieren!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal + 100 * 12 AS mit_einmalbonus
     , (sal + 100) * 12 AS mit_monatsplus
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Berechne für **`SMITH`** (`sal = 800`) die Ergebnisse für `+ 200` im Kopf und ersetze dann beide `XXX` durch `200`:
```sql
SELECT ename
     , sal + XXX * 12 AS ohne_klammern
     , (sal + XXX) * 12 AS mit_klammern
  FROM scott.emp
;
```

??? tip "Schriftrolle des Tipps"
    Bei `ohne_klammern` rechnest du `200 * 12` zuerst; bei `mit_klammern` addierst du erst `800 + 200`.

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
  <button type="button" class="p1-check-btn" data-lesson="L015" data-xp="50" data-label-todo="⚔️ Quest L015 abschließen (+50 XP)" data-label-done="✅ L015 geschafft (+50 XP)">⚔️ Quest L015 abschließen (+50 XP)</button>
</div>

### `L016a` — Quest 16a: Der Fluch der unbekannten `NULL`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★★</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Achtung, hier verlieren die meisten Neulinge ihre Goldmünzen! `NULL` ist ==kein `0` und kein Leerzeichen== — es bedeutet *unbekannt*. Alles, was du mit `NULL` multiplizierst oder addierst, verwandelt sich sofort selbst in `NULL`!

```mermaid
flowchart LR
    Q["sal + comm"] -->|"comm ist NULL (SMITH)"| N["Ergebnis: NULL"]
    Q -->|"comm ist 0 (TURNER)"| T["Ergebnis: 1500"]
    Q -->|"comm ist 300 (ALLEN)"| A["Ergebnis: 1900"]
```
*Alt-Text: Flussdiagramm zum Verhalten von NULL (SMITH) vs. 0 (TURNER) und 300 (ALLEN).*

!!! warning "🔮 Orakel-Warnung (1Z0-171 Exam Trap)"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt `NULL`!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , sal
     , comm
     , sal + comm AS total_pay
  FROM scott.emp
;
```
**Erwartete Ausgabe**: `SMITH (800 + NULL -> NULL)`, `ALLEN (1600 + 300 -> 1900)`, `TURNER (1500 + 0 -> 1500)`.

**🎯 Deine Quest (Ersetze `XXX`)**: Prüfe dieselbe `NULL`-Falle im `HR`-Reich! Ersetze `XXX` durch `commission_pct` und schau, bei welchen Zeilen `gesamt_test` zu `NULL` wird:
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

??? tip "Schriftrolle des Tipps"
    Die Spalte heißt `commission_pct` — bei Nicht-Vertriebsmitarbeitenden enthält sie `NULL`.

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
    Da `commission_pct` bei allen 10 gezeigten Mitarbeitenden `NULL` ist, liefert `salary + salary * commission_pct` ebenfalls `NULL`!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016a" data-xp="50" data-label-todo="⚔️ Quest L016a abschließen (+50 XP)" data-label-done="✅ L016a geschafft (+50 XP)">⚔️ Quest L016a abschließen (+50 XP)</button>
</div>

### `L016b` — Quest 16b: Das Schutzschild `NVL`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du schützt Rechnungen mit `NVL(spalte, ersatzwert)` vor unerwarteten `NULL`-Werten. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Mit dem Schutzschild **`NVL(ausdruck, ersatzwert)`** verwandelst du jedes `NULL` gezielt in eine sichere Zahl wie `0` — bevor du rechnest!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename
     , comm
     , NVL(comm, 0) AS comm_sicher
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Rüste die Gehaltsabfrage mit dem `NVL`-Schutzschild aus, damit `NULL` bei `comm` als `0` gezählt wird:
```sql
SELECT ename
     , sal
     , comm
     , sal + XXX(comm, 0) AS gesamt
  FROM scott.emp
;
```

**⚡ Bonus-Stern (+10 XP)**: Warum wäre `NVL(sal + comm, 0)` statt `sal + NVL(comm, 0)` ein grober Bug?

??? tip "Schriftrolle des Tipps"
    Setze `NVL` direkt an der `XXX`-Stelle vor `(comm, 0)` ein!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + NVL(comm, 0) AS gesamt
      FROM scott.emp
    ;
    ```
    Ohne `NVL` liefert `sal + comm` für 10 von 14 Mitarbeitenden `NULL`! *(Bonus: `NVL(sal + comm, 0)` würde bei `SMITH` zuerst `800 + NULL = NULL` rechnen und dann das gesamte Gehalt auf `0` löschen!)*

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016b" data-xp="50" data-label-todo="⚔️ Quest L016b abschließen (+50 XP)" data-label-done="✅ L016b geschafft (+50 XP)">⚔️ Quest L016b abschließen (+50 XP)</button>
  <button type="button" class="p1-bonus-btn" data-lesson="L016b" data-bonus="10" data-label-todo="⚡ Bonus-Stern (+10 XP)" data-label-done="🌟 Bonus gesichert (+10 XP)">⚡ Bonus-Stern (+10 XP)</button>
</div>

### `L017a` — Quest 17a: Banner & Schilder mit `AS`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio <code>L017</code></a>
</div>

**Lernziel**: Du benennst Ausgabespalten mit `AS` lesbar um und kennst die automatische Großschreibung. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Gib deinen Ergebnisspalten saubere Namen mit `AS`! Ohne Anführungszeichen macht Oracle daraus automatisch `GROSSBUCHSTABEN`.

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename AS employee_name
     , sal * 12 AS annual_sal
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Vergib für `ename` den Alias `mitarbeiter` und für `sal * 12` den Alias `jahres_gehalt`:
```sql
SELECT ename AS XXX
     , sal * 12 AS XXX
  FROM scott.emp
;
```

??? tip "Schriftrolle des Tipps"
    Ohne Leerzeichen brauchst du keine Anführungszeichen — nur den Bezeichner mit Unterstrich.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS mitarbeiter
         , sal * 12 AS jahres_gehalt
      FROM scott.emp
    ;
    ```
    In der Ausgabe erscheinen `MITARBEITER` und `JAHRES_GEHALT`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017a" data-xp="50" data-label-todo="⚔️ Quest L017a abschließen (+50 XP)" data-label-done="✅ L017a geschafft (+50 XP)">⚔️ Quest L017a abschließen (+50 XP)</button>
</div>

### `L017b` — Quest 17b: Edle Schilder mit `"Double Quotes"`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio <code>L017</code></a>
</div>

**Lernziel**: Du nutzt doppelte Anführungszeichen (`"..."`) für Spalten-Aliase mit Leerzeichen und exakter Schreibweise. *(Bloom: Analysieren)*

**🧙 Mentoren-Briefing**: Mit `"Double Quotes"` bewahrst du Leerzeichen und exakte Groß-/Kleinschreibung in deinen Spaltentiteln.

!!! warning "🔮 Orakel-Warnung (1Z0-171 Exam Trap)"
    Verwende für Spalten-Aliases **niemals** `'Single Quotes'` — sonst wirft Oracle `ORA-00923`!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename AS "Employee Name"
     , sal * 12 AS "Annual Salary"
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Setze für `sal * 12` den exakten Titel `"Jahres Gehalt"` (mit Leerzeichen!) ein:
```sql
SELECT ename AS "Mitarbeiter"
     , sal * 12 AS "XXX"
  FROM scott.emp
;
```

??? tip "Schriftrolle des Tipps"
    Die doppelten Anführungszeichen stehen schon um `"XXX"` herum!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename AS "Mitarbeiter"
         , sal * 12 AS "Jahres Gehalt"
      FROM scott.emp
    ;
    ```
    Leerzeichen und Groß-/Kleinschreibung bleiben exakt erhalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017b" data-xp="50" data-label-todo="⚔️ Quest L017b abschließen (+50 XP)" data-label-done="✅ L017b geschafft (+50 XP)">⚔️ Quest L017b abschließen (+50 XP)</button>
</div>

### `L018a` — Quest 18a: Textschmiede mit `||`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Der Doppel-Balken **`||`** schmiedet Spalten und `'Text-Literale'` nahtlos zusammen!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT ename || ' works as a ' || job AS summary
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Setze `NULL` für `XXX` ein und vergleiche das Ergebnis bewusst mit `L016a`:
```sql
SELECT 'Hello ' || XXX || 'World' AS greeting
  FROM dual
;
```

??? tip "Schriftrolle des Tipps"
    Anders als `+` stürzt `||` bei `NULL` nicht ab!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 'Hello ' || NULL || 'World' AS greeting
      FROM dual
    ;
    ```
    **`'Hello World'`**! Anders als Arithmetik (`+`) ignoriert `||` ein `NULL` und behandelt es wie eine leere Zeichenkette.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018a" data-xp="50" data-label-todo="⚔️ Quest L018a abschließen (+50 XP)" data-label-done="✅ L018a geschafft (+50 XP)">⚔️ Quest L018a abschließen (+50 XP)</button>
</div>

### `L018b` — Quest 18b: Apostroph-Schild `q'[...]'`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du schreibst Apostrophe in Textliteralen sauber und ohne doppeltes Escaping über `q'[...]'`. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Steckt ein englisches Apostroph wie `Department's` im Text, rettet dich **`q'[...]'`** vor zerbrochenen Strings!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT q'[Department's Name: ]' || dname AS label
  FROM scott.dept
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Erzeuge mit `q'[...]'` für alle 14 Mitarbeitenden in `scott.emp` den Text `Employee's Name: SMITH` (ersetze `XXX` durch `ename`):
```sql
SELECT q'[Employee's Name: ]' || XXX AS emp_label
  FROM scott.emp
;
```

??? tip "Schriftrolle des Tipps"
    Die Mitarbeiterspalte heißt `ename`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT q'[Employee's Name: ]' || ename AS emp_label
      FROM scott.emp
    ;
    ```
    Statt `[...]` funktionieren auch `(...)`, `{...}` oder `!...!`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018b" data-xp="50" data-label-todo="⚔️ Quest L018b abschließen (+50 XP)" data-label-done="✅ L018b geschafft (+50 XP)">⚔️ Quest L018b abschließen (+50 XP)</button>
</div>

### `L019` — Quest 19: Duplikat-Bann mit `DISTINCT`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★☆</span>
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio <code>L019</code></a>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

**🧙 Mentoren-Briefing**: Mit **`DISTINCT`** hinter `SELECT` filterst du alle identischen Zeilenkombinationen sauber heraus.

!!! warning "🔮 Orakel-Warnung (1Z0-171 Exam Trap)"
    `DISTINCT` darf nur **einmal direkt nach `SELECT`** stehen und wirkt immer auf **alle** gelisteten Spalten gemeinsam (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`)!

**⚔️ Trainings-Runde 1 (1 Spalte → 3 Zeilen `10, 20, 30`)**:
```sql
SELECT DISTINCT deptno
  FROM scott.emp
;
```

**⚔️ Trainings-Runde 2 (2 Spalten → 9 eindeutige Paare)**:
```sql
SELECT DISTINCT deptno
     , job
  FROM scott.emp
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal und sortiert aus:
```sql
SELECT XXX deptno
     , job
  FROM scott.emp
 ORDER BY deptno
     , job
;
```

??? tip "Schriftrolle des Tipps"
    Ein Wort direkt nach `SELECT` genügt für beide Spalten!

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
  <button type="button" class="p1-check-btn" data-lesson="L019" data-xp="50" data-label-todo="⚔️ Quest L019 abschließen (+50 XP)" data-label-done="✅ L019 geschafft (+50 XP)">⚔️ Quest L019 abschließen (+50 XP)</button>
</div>

### `L020a` — Quest 20a: Die kleine Rechentafel `DUAL`

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★☆☆</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen unabhängig von Benutzertabellen. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Für einmalige Berechnungen besitzt Oracle die winzige 1-Zeilen-Tabelle **`DUAL`** (Oracle 26ai/23ai erlaubt auch `SELECT 24 * 60;` ohne `FROM`, für `1Z0-171` bleibt `FROM dual` der Goldstandard).

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT 24 * 60 AS mins_per_day
  FROM dual
;
```

**🎯 Deine Quest (Ersetze `XXX`)**: Berechne über `DUAL` die Stunden einer Woche (`7 * 24`):
```sql
SELECT XXX * 24 AS stunden_pro_woche
  FROM dual
;
```

??? tip "Schriftrolle des Tipps"
    Eine Woche hat `7` Tage!

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT 7 * 24 AS stunden_pro_woche
      FROM dual
    ;
    ```
    Liefert `168` in genau **1 Zeile**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020a" data-xp="50" data-label-todo="⚔️ Quest L020a abschließen (+50 XP)" data-label-done="✅ L020a geschafft (+50 XP)">⚔️ Quest L020a abschließen (+50 XP)</button>
</div>

### `L020b` — 🐉 Bosskampf: `SYSDATE` & der Phase-1-Schwur

<div class="p1-meta">
  <span class="p1-meta-pill">+50 XP · ★★★ BOSS</span>
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datum ab und beweist deinen Phase-1-Gesamtüberblick. *(Bloom: Anwenden)*

**🧙 Mentoren-Briefing**: Letzte Prüfung vor Welt 2! Mit **`SYSDATE`** (ohne Klammern!) fragst du das aktuelle Datenbankdatum ab — und im Bosskampf kombinierst du alle Werkzeuge dieser Phase!

**⚔️ Trainings-Runde (Lernbeispiel — Copy-Paste ausführbar)**:
```sql
SELECT SYSDATE AS heute
  FROM dual
;
```

**🎯 Bosskampf (Ersetze `XXX`)**: Kombiniere Projektion, Textverkettung und Double-Quote-Alias auf `SCOTT.EMP`, sodass für alle 14 Mitarbeitenden der Satz `SMITH (CLERK) earns 800 per month` in `"Employee Summary"` erscheint (ersetze beide `XXX` durch `job` und `sal`):
```sql
SELECT ename || ' (' || XXX || ') earns ' || XXX || ' per month' AS "Employee Summary"
  FROM scott.emp
;
```

**⚡ Boss-Bonus (+10 XP)**: Nutze `q'[...]'` für den Satz `SMITH's job: CLERK | Package: 800` unter Verwendung von `sal + NVL(comm, 0)`!

??? tip "Schriftrolle des Tipps"
    Zwischen `' ('` und `') earns '` steht `job`, danach `sal`.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    *(Bonus-Lösung:)*
    ```sql
    SELECT ename || q'['s job: ]' || job || ' | Package: ' || (sal + NVL(comm, 0)) AS summary
      FROM scott.emp
    ;
    ```
    **Boss besiegt!** Wiederhole als Nächstes die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und schreite siegreich in Phase 2!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020b" data-xp="50" data-label-todo="🐉 Boss L020b besiegen (+50 XP)" data-label-done="🏆 Boss besiegt (+50 XP)">🐉 Boss L020b besiegen (+50 XP)</button>
  <button type="button" class="p1-bonus-btn" data-lesson="L020b" data-bonus="10" data-label-todo="⚡ Boss-Bonus (+10 XP)" data-label-done="🌟 Boss-Bonus gesichert (+10 XP)">⚡ Boss-Bonus (+10 XP)</button>
</div>

---

## Überblick: Karte von Königreich `SCOTT`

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
  <a href="../phase-01c/" class="is-active">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>
