# Phase 1a: ☕ Kaffeetisch & Notizbuch — Grundlagen & `SELECT` (`L001`–`L020`)

<div class="p1-variant-theme p1-theme-a" aria-hidden="true"></div>

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/" class="is-active">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>

Schön, dass du da bist! Hol dir eine Tasse Kaffee oder Tee, lehn dich kurz zurück und vergiss jede trockene Informatik-Vorlesung, die du je gesehen hast. In den nächsten 20 kleinen Kapiteln begleite ich dich durch deine ==erste Woche als neue:r Junior-Daten-Analyst:in bei *SCOTT & Co.*== — ganz ohne Hektik, mit verständlichen Alltagsbildern und viel Freude am Ausprobieren.

Nach jedem Lernbeispiel wartet sofort eine leicht abgewandelte Mini-Übung auf dich, damit dein Wissen vom Kopf direkt in die Finger wandert. Und keine Sorge vor Fehlern: Fehler sind in SQL keine Panne, sondern kleine Wegweiser.

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` (`EMP`, `DEPT`) → `HR` (`EMPLOYEES`, `DEPARTMENTS`) · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1a" data-mode="stamps" data-total="20">
  <div class="p1-hud-top">
    <div class="p1-hud-title">☕ Deine Kaffeetisch-Stempelkarte</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 20 Stempel</span>
      <span class="p1-hud-rank" data-p1-rank>Erster Schluck Kaffee ☕</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="20" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">☕ Montag-Start</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">🗂️ Architektur-Blick</span>
    <span class="p1-badge" data-requires="L009,L010,L011,L012">🔌 Verbindung steht</span>
    <span class="p1-badge" data-requires="L013,L014,L015,L016">🧮 NULL-Versteher:in</span>
    <span class="p1-badge" data-requires="L017,L018,L019,L020">🏆 Goldener Kaffeebecher</span>
  </div>
  <div class="p1-hud-footer">
    <span class="p1-feedback" data-p1-feedback aria-live="polite">Stemple jede Lektion nach der Übung einfach ab — alles bleibt lokal in deinem Browser gespeichert.</span>
    <button type="button" class="p1-reset-btn" data-p1-reset>Stempelkarte leeren</button>
  </div>
</div>

---

## Montagmorgen: Ankommen & das Tabellen-Geheimnis (`L001`–`L008`)

### `L001` — Kursstart & Identical Checkpoint #0 (Baseline-Test)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ ca. 45 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L001">Studio-Tracker <code>L001</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0">Checkpoint <code>CP-0</code> ↗</a>
</div>

**Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*

Stell dir vor, du lernst ein Musikinstrument: Am ersten Tag fragt dich niemand nach einem perfekten Konzert. Genau so starten wir heute mit **`CP-0`**, einer kurzen Standortbestimmung. Du darfst (und sollst!) dort bei unbekannten Fragen aus dem Bauch heraus raten, damit du später schwarz auf weiß siehst, wie riesig dein Fortschritt bis `CP-5` geworden ist.

!!! tip "Goldene Anfänger-Regel"
    Schlage während `CP-0` **nichts** nach! Ein ehrlicher Ausgangswert von **10–25 %** ist genau richtig und zeigt, dass du unvoreingenommen startest.

!!! example "Lernbeispiel: So sieht ein typischer CP-0-Start aus"
    1. Lies zuerst 10 Minuten den [Selbststudium-Leitfaden](../getting-started/self-study-guide.md), damit du das 45-Minuten-Muster kennst.
    2. Schau dir eine typische `CP-0`-Einschätzung an: *„Ich kenne `SELECT` vom Hörensagen, aber `NULL` oder `GROUP BY` sind mir noch fremd → Confidence `1/5`“*. Genau so ehrlich markierst du Teil C!

!!! question "Jetzt du — leicht abgewandelt"
    Öffne jetzt **[`CP-0` im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)**, bearbeite alle 22 Fragen + 3 SQL Tasks **ohne Nachschlagen** (25–30 Min.), bewerte in Part C deine Sicherheit je Domain (`1`–`5`) und reiche `CP-0` ein.

??? success "Musterlösung & Erklärung"
    Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit deine späteren Checkpoints (`CP-1` bis `CP-5`) echte Lernfortschritte messen und kein auswendig gelerntes Ergebnis.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L001" data-label-todo="☕ Stempel L001 abholen" data-label-done="✅ L001 abgestempelt">☕ Stempel L001 abholen</button>
</div>

### `L002` — Baseline-Reflexion & persönliches Tempo

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ ca. 15 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L002">Studio-Tracker <code>L002</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0"><code>CP-0</code> Reflexion ↗</a>
</div>

**Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*

Jetzt kommt der schönste Teil eines entspannten Starts: Wir werfen einen freundlichen Blick auf deine `CP-0`-Zahlen — nicht wie ein strenger Rotstift, sondern wie ein Wanderführer, der schaut, wo wir loslaufen. Besonders spannend ist der Unterschied zwischen deinem Bauchgefühl (Confidence) und deinem echten Score.

!!! example "Lernbeispiel: Ein typischer erster Reflexions-Eintrag"
    - **Beobachtung**: *„Bei `NULL`-Fragen habe ich Sicherheit `3/5` getippt, aber 0 Punkte geholt — hier sitzt ein blinder Fleck.“*
    - **Tempo-Wahl**: Mit **10 Lektionen/Woche** (ca. 1 Stunde pro Werktag) passt Phase 1 perfekt in zwei entspannte Wochen.

!!! question "Jetzt du — leicht abgewandelt"
    1. Fülle die 4 Reflexionsfragen direkt unter `CP-0` aus und exportiere einen ersten Snapshot (`.json`).
    2. Notiere die **2 Domains** mit dem größten Abstand zwischen Confidence und Score und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) dein Tempo (`6`, `10` oder `40` Lektionen pro Woche).

??? success "Musterlösung & Erklärung"
    Typische Einsteiger-Lücke sind `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log und dein JSON-Snapshot bleiben als Vergleichspunkt erhalten — beim nächsten Checkpoint `CP-1` wirst du bereits einen klaren Sprung sehen!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L002" data-label-todo="☕ Stempel L002 abholen" data-label-done="✅ L002 abgestempelt">☕ Stempel L002 abholen</button>
</div>

### `L003` — Warum das große Excel-Chaos am Montag platzt

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L003">Studio-Tracker <code>L003</code></a>
</div>

**Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*

An deinem ersten Vormittag bei *SCOTT & Co.* legt dir die Teamleitung eine riesige Excel-Liste auf den Tisch. In jeder einzelnen Mitarbeiter-Zeile steht nicht nur der Name, sondern auch immer wieder der Abteilungsname `RESEARCH` und die Stadt `DALLAS`. Solange sich nichts ändert, sieht das harmlos aus — bis Abteilung 20 umzieht!

In Excel müsstest du jetzt dutzende Zeilen von Hand auf `AUSTIN` ändern. Vergisst du eine einzige Zeile, behauptet die Datei gleichzeitig, `RESEARCH` sitze in `DALLAS` und in `AUSTIN` (**Update-Anomalie**). Eine ==relationale Datenbank (RDBMS)== macht es viel klüger: Sie speichert den Fakt *„Abteilung 20 ist RESEARCH in DALLAS“* **genau einmal** in `DEPT` und schreibt bei den Mitarbeitenden in `EMP` nur die kurze Nummer `20` hin.

!!! example "Lernbeispiel: Excel-Liste vs. Single Source of Truth"
    | Excel-Denke (1 breite Liste) | Relationale Datenbank (`DEPT` + `EMP`) |
    | :--- | :--- |
    | `'DALLAS'` wird 5× wiederholt | `'DALLAS'` steht **1×** in `SCOTT.DEPT` (`DEPTNO = 20`) |
    | Zwei Kopien einer Datei laufen auseinander | **Single Source of Truth** für alle |
    | Ein Umzug verlangt viele Einzeländerungen | 1 Änderung in `DEPT` gilt sofort für alle 5 Personen |

!!! question "Jetzt du — leicht abgewandelt"
    Stell dir vor, in dieser einzigen Excel-Liste verlässt der letzte Mitarbeiter die Abteilung `40 (OPERATIONS)` in `BOSTON`, und du löschst seine Zeile. Welche **2 Probleme** entstehen in Excel, die in `SCOTT.DEPT` + `SCOTT.EMP` **nicht** passieren?

??? success "Musterlösung & Erklärung"
    1. **Lösch-Anomalie (Delete Anomaly)**: Mit der Zeile des letzten Mitarbeiters verschwinden auch die Abteilungsnummer `40`, der Name `OPERATIONS` und der Standort `BOSTON`. In `SCOTT.DEPT` bleibt Abteilung `40` dagegen sauber erhalten!
    2. **Redundanz & Inkonsistenz**: Solange mehrere Personen dort arbeiten, steht `BOSTON` zigfach in der Datei — ein Tippfehler (`Boston` vs. `BOSTON`) verfälscht sofort jede Auswertung.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L003" data-label-todo="☕ Stempel L003 abholen" data-label-done="✅ L003 abgestempelt">☕ Stempel L003 abholen</button>
</div>

### `L004` — Aktenschränke, Schubladen & die eindeutige Nummer (`PK`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L004">Studio-Tracker <code>L004</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*

Denk dir jede **Table** wie einen sauberen Aktenschrank für genau ein Thema: Ein Schrank heißt `DEPT` (Abteilungen), der andere `EMP` (Mitarbeitende). Jede **Row** (Zeile) ist eine Mappe darin, und jede **Column** (Spalte) ist ein vorgedrucktes Feld auf der Mappe (`DEPTNO`, `DNAME`, `LOC`).

Damit zwei ähnliche Mappen nie verwechselt werden, bekommt jede Mappe einen **Primary Key (PK)** — eine Art unverwechselbare Personalausweisnummer. Zwei goldene Regeln gelten für jeden Primary Key: Er darf ==niemals doppelt== vorkommen und ==niemals `NULL`== (leer) sein.

!!! example "Lernbeispiel: So sieht der Schrank `SCOTT.DEPT` aus"
    | `DEPTNO` (PK) | `DNAME` | `LOC` |
    | :---: | :--- | :--- |
    | `10` | `ACCOUNTING` | `NEW YORK` |
    | `20` | `RESEARCH` | `DALLAS` |
    | `30` | `SALES` | `CHICAGO` |
    | `40` | `OPERATIONS` | `BOSTON` |

    `DEPTNO` ist der Primary Key von `DEPT`: Jede Zahl (`10`, `20`, `30`, `40`) existiert genau einmal und ist nie leer.

!!! question "Jetzt du — leicht abgewandelt"
    Schau in die Datentabelle von [`SCOTT/TIGER`](../schemas/scott-tiger.md#emp-14-rows): Aktuell sind alle 14 Nachnamen (`ENAME`) in `SCOTT.EMP` verschieden. Warum taugt `ENAME` trotzdem **nicht** als Primary Key, und welche Spalte übernimmt stattdessen diese Rolle?

??? success "Musterlösung & Erklärung"
    Morgen kann ein zweiter `SMITH` eingestellt werden — schon wäre der Name doppelt und ein Primary Key würde scheitern! Deshalb braucht `SCOTT.EMP` die eindeutige künstliche Nummer **`EMPNO`** (`7369` bis `7934`) als Primary Key.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L004" data-label-todo="☕ Stempel L004 abholen" data-label-done="✅ L004 abgestempelt">☕ Stempel L004 abholen</button>
</div>

### `L005` — Der rote Faden zwischen zwei Tabellen (`FK`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L005">Studio-Tracker <code>L005</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*

Jetzt verknüpfen wir beide Aktenschränke! In `SCOTT.EMP` steht bei `SMITH` in der Spalte `DEPTNO` die Zahl `20`. Diese Spalte ist ein **Foreign Key (FK)** — also ein Verweis auf den Primary Key `DEPT.DEPTNO`. Oracle wacht dabei wie ein freundlicher Türsteher (**Referential Integrity**): Du kannst niemanden in die Fantasie-Abteilung `99` stecken, solange `99` nicht in `DEPT` existiert.

!!! example "Lernbeispiel: Der Verweis in Aktion"
    - `SMITH` (`EMPNO = 7369`) trägt `DEPTNO = 20` → verweist auf `DEPT` Zeile `20 (RESEARCH, DALLAS)`.
    - Versuch, einen neuen Mitarbeiter mit `DEPTNO = 99` anzulegen → **abgelehnt!** (`ORA-02291: parent key not found`).
    - Anders als ein Primary Key darf ein Foreign Key aber **mehrfach vorkommen** (mehrere Leute arbeiten in `DEPTNO = 20`) und darf oft sogar **`NULL`** sein (noch keine Abteilung zugewiesen).

!!! question "Jetzt du — leicht abgewandelt"
    Schau noch einmal in [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows): Es gibt dort eine zweite Spalte, die ein Foreign Key ist — diesmal verweist sie nicht auf `DEPT`, sondern auf einen Vorgesetzten *in derselben Tabelle `EMP`*. Welche Spalte ist das, und wer ist der Chef von `SMITH`?

??? success "Musterlösung & Erklärung"
    Die Spalte **`MGR`** (Manager-ID) verweist als *Self-Referencing Foreign Key* auf `EMPNO` in derselben Tabelle `SCOTT.EMP`. `SMITH` hat `MGR = 7902` — ein kurzer Blick zu `EMPNO = 7902` zeigt: sein Chef heißt **`FORD`**! Nur Präsident `KING` (`7839`) hat `MGR = NULL`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L005" data-label-todo="☕ Stempel L005 abholen" data-label-done="✅ L005 abgestempelt">☕ Stempel L005 abholen</button>
</div>

### `L006` — Baupläne lesen: Krähenfüße auf einen Blick (`ERD`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L006">Studio-Tracker <code>L006</code></a>
</div>

**Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*

Bevor Architekten ein Haus bauen, schauen sie auf den Grundriss. In der Datenbankwelt heißt dieser Grundriss **Entity-Relationship Diagram (ERD)**. Auf den ersten Blick wirken die kleinen Striche und Dreizacke an den Linien geheimnisvoll — dabei erinnern sie einfach an einen **Krähenfuß** (*Crow's Foot*), weil viele Finger auseinanderlaufen.

```mermaid
erDiagram
    DEPT ||--o{ EMP : "beschaeftigt"
    EMP ||--o{ EMP : "leitet (MGR)"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen DEPT und EMP sowie der Selbstbeziehung innerhalb von EMP.*

!!! example "Lernbeispiel: So liest du `DEPT ||--o{ EMP` laut vor"
    - Links bei `DEPT` stehen zwei senkrechte Striche (`||`): *„Jeder Mitarbeiter gehört zu **genau einer** Abteilung“* (bzw. genau eins).
    - Rechts bei `EMP` stehen ein kleiner Kreis und ein Dreizack (`o{`): *„In einer Abteilung arbeiten **null, ein oder viele** Mitarbeitende“* — denk an `DEPT 40 (OPERATIONS)`, die aktuell `0` Mitarbeitende hat!

!!! question "Jetzt du — leicht abgewandelt"
    Schau in das [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) und lies die dortige Beziehung `LOCATIONS ||--o{ DEPARTMENTS` nach genau demselben Muster in einem deutschen Satz vor. Kann es im `HR`-Schema auch einen Standort ohne Abteilung geben?

??? success "Musterlösung & Erklärung"
    *„An einem Standort (`LOCATION`) befinden sich **null, ein oder viele** Abteilungen (`DEPARTMENTS`), und jede Abteilung sitzt an einem Standort.“* **Ja**, wegen des kleinen Kreises `o` vor dem Krähenfuß darf eine `LOCATION` auch `0` Abteilungen beherbergen!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L006" data-label-todo="☕ Stempel L006 abholen" data-label-done="✅ L006 abgestempelt">☕ Stempel L006 abholen</button>
</div>

### `L007` — Vom Bauplan zur echten `SELECT`-Abfrage

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L007">Studio-Tracker <code>L007</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*

Jetzt übersetzen wir die Zeichnung direkt in SQL — das ist ein echtes Lieblingsthema der `1Z0-171`-Prüfung! Die Übersetzung ist herrlich logisch:

<div class="p1-merksatz">
  <strong>Übersetzungs-Brücke ERD → SQL:</strong><br>
  • <strong>Entity</strong> (das Kästchen, z. B. <code>DEPT</code>) → <strong>Table</strong> in <code>FROM scott.dept</code><br>
  • <strong>Attribute</strong> (Eigenschaften im Kästchen) → <strong>Columns</strong> in <code>SELECT dname, loc</code><br>
  • <strong>Relationship</strong> (Verbindungslinie) → <strong>Join-Bedingung</strong> (<code>ON e.deptno = d.deptno</code>, ab Phase 5)
</div>

!!! warning "1Z0-171 Exam Trap"
    Verwechsle **Entity** und **Attribute** niemals mit einer einzelnen Zeile! Eine **Row** (z. B. nur `SMITH`) ist eine konkrete *Instanz* einer Entity — keine Spalte und keine eigene Entity.

!!! example "Lernbeispiel: Die `DEPT`-Entity abgefragt"
    ```sql
    SELECT dname  -- (1)!
         , loc
      FROM scott.dept  -- (2)!
    ;
    ```

    1. Jedes **Attribute** aus dem ERD-Kästchen wird zu einer Spalte in der `SELECT`-Liste.
    2. Die **Entity** `DEPT` wird zur Tabelle nach `FROM`.

!!! question "Jetzt du — leicht abgewandelt (Lückentext)"
    Bilde jetzt die benachbarte Entity `SCOTT.EMP` auf eine Abfrage ab, die den Namen (`ename`) und die Abteilungsnummer (`deptno`) aller 14 Angestellten ausgibt:
    ```sql
    SELECT ___
         , ___
      FROM scott.___
    ;
    ```

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    `ENAME` und `DEPTNO` sind die Attribute (Columns), `scott.emp` ist die Entity (Table). Das Ergebnis hat 14 Zeilen.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L007" data-label-todo="☕ Stempel L007 abholen" data-label-done="✅ L007 abgestempelt">☕ Stempel L007 abholen</button>
</div>

### `L008` — Die vier SQL-Wortfamilien & die Sicherheitsleine

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Grundlagen</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L008">Studio-Tracker <code>L008</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*

Nicht alle SQL-Befehle sind gleich „gefährlich“. Manche lesen nur neugierig Daten, andere verändern Tabellenzeilen (noch rückholbar!), und wieder andere bauen ganze Schränke um — und zwar ==sofort endgültig mit automatischem `COMMIT`==.

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (nur lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE (Rollback moeglich)"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE (Auto-Commit!)"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) mit dem Hinweis auf Auto-Commit bei DDL und DCL.*

!!! example "Lernbeispiel: Die vier Familien am Kaffeetisch verglichen"
    | Familie | Bedeutung | Typische Befehle | Auto-Commit? |
    | :--- | :--- | :--- | :---: |
    | **DML** | Daten bearbeiten (+ `SELECT` oft als `DQL` getrennt geführt) | `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` | Nein |
    | **DDL** | Struktur bauen & abreißen | `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` | **Ja!** |
    | **DCL** | Rechte vergeben & entziehen | `GRANT`, `REVOKE` | **Ja!** |
    | **TCL** | Speicherpunkt setzen oder zurückspulen | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | Steuert Transaktion |

!!! question "Jetzt du — leicht abgewandelt"
    Ein Kollege möchte „mal eben schnell“ alle Zeilen einer Testtabelle mit `TRUNCATE TABLE` leeren und denkt, er könne danach ja jederzeit `ROLLBACK` drücken wie bei `DELETE`. Zu welcher Familie gehört `TRUNCATE TABLE`, und warum geht sein Plan schief?

??? success "Musterlösung & Erklärung"
    `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!). Jeder DDL-Befehl löst davor und danach ein **implizites `COMMIT`** aus — deshalb lässt sich ein `TRUNCATE` nicht mehr mit `ROLLBACK` zurückholen!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L008" data-label-todo="☕ Stempel L008 abholen" data-label-done="✅ L008 abgestempelt">☕ Stempel L008 abholen</button>
</div>

<div class="p1-pause">
  <strong>☕ Kurze Kaffeepause nach Kapitel 1!</strong><br>
  Streck kurz die Schultern aus. Du hast gerade das Fundament verstanden, auf dem alle Profis aufbauen: <em>Primary Keys, Foreign Keys, ERDs und die Statement-Familien</em>. Ab jetzt fassen wir echte SQL-Befehle an!
</div>

---

## Dienstag & Mittwoch: Dein erster Draht zur Datenbank (`L009`–`L012`)

### `L009` — Steckdose rein: Mit der Lab-Umgebung verbinden

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Setup: FreeSQL / PDB</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L009">Studio-Tracker <code>L009</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1">FreeSQL Phase 1 ↗</a>
</div>

**Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*

Dienstagmorgen — jetzt wird der Laptop aufgeklappt! Egal ob du im Firmennetz an unserer Trainings-PDB sitzt (**Variante A**) oder gemütlich im Browser über **Oracle FreeSQL** übst (**Variante B**): Beide Umgebungen sprechen exakt dasselbe Oracle SQL.

!!! example "Lernbeispiel: Dein Weg in die Datenbank"
    - **Variante A (In-House / Lokal)**: Verbinde SQL Developer, VS Code oder `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` (Details im [Variante-A-Setup](../getting-started/variant-a-inhouse.md)).
    - **Variante B (Browser ohne Installation)**: Klicke auf **[Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)** — deine `SCOTT`- und `HR`-Tabellen warten dort schon fix und fertig!

!!! question "Jetzt du — leicht abgewandelt (Smoke-Test)"
    Führe als erstes Lebenszeichen deiner Verbindung genau diese Zeile aus und prüfe, welche Zahl erscheint:
    ```sql
    SELECT COUNT(*) FROM scott.emp;
    ```

??? success "Musterlösung & Erklärung"
    Erwartete Ausgabe: **`14`** (denn genau 14 Angestellte gehören zu `SCOTT.EMP`). Falls `ORA-00942` erscheint, prüfe das Schema-Präfix `scott.` oder ob dein Setup-Skript bzw. `GRANT SELECT` bereits ausgeführt wurde.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-label-todo="☕ Stempel L009 abholen" data-label-done="✅ L009 abgestempelt">☕ Stempel L009 abholen</button>
</div>

### `L010` — Neugierig reinschauen mit `DESCRIBE` & `SELECT *`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du inspizierst Tabellenstrukturen mit `DESCRIBE` und fragst alle Zeilen mit `SELECT *` ab. *(Bloom: Analysieren)*

Bevor du eine fremde Tabelle abfragst, möchtest du erst einmal wissen: *Welche Spalten gibt es überhaupt, und stehen dort Zahlen, Texte oder Daten?* Dafür gibt es `DESCRIBE` (sozusagen das Etikett außen am Aktenschrank) und `SELECT *` (alle Mappen einmal auf den Tisch legen).

!!! example "Lernbeispiel: `SCOTT.DEPT` inspizieren"
    ```sql
    DESCRIBE scott.dept;
    SELECT * FROM scott.dept;
    ```
    **Erwartete Ausgabe**: `DESCRIBE` zeigt dir die 3 Spalten (`DEPTNO`, `DNAME`, `LOC`) samt Datentyp (`NUMBER`, `VARCHAR2`). `SELECT *` liefert danach alle **4 Zeilen** (`10 ACCOUNTING`, `20 RESEARCH`, `30 SALES`, `40 OPERATIONS`).

!!! question "Jetzt du — leicht abgewandelt"
    Mach genau denselben Doppel-Check jetzt für **`SCOTT.EMP`**: Führe `DESCRIBE scott.emp;` und `SELECT * FROM scott.emp;` aus. Wie viele **Spalten** und wie viele **Zeilen** entdeckst du dort?

??? success "Musterlösung & Erklärung"
    `SCOTT.EMP` hat **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`) und **`14` Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010" data-label-todo="☕ Stempel L010 abholen" data-label-done="✅ L010 abgestempelt">☕ Stempel L010 abholen</button>
</div>

### `L011` — Keine Panik bei `ORA-`: Fehlermeldungen als Wegweiser

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio-Tracker <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

Hier ist ein kleines Lehrer-Geheimnis: Auch Entwickler mit 20 Jahren Erfahrung sehen jeden Tag `ORA-`-Meldungen. Ein Fehlercode in Oracle beißt nicht — im Gegenteil, er verrät dir meistens exakt, *wo* der kleine Tippfehler steckt. Heute testen wir zwei Klassiker einmal ganz bewusst!

!!! example "Lernbeispiel: Zwei bekannte Gesichter"
    - **`ORA-00942: table or view does not exist`** → Entweder ist der Tabellenname vertippt (z. B. `FROM scott.empp`), du hast `scott.` vergessen oder dir fehlt die Leseberechtigung.
    - **`ORA-00904: "..." : invalid identifier`** → Eine Spalte wurde falsch geschrieben (z. B. `enmae` statt `ename`).

!!! question "Jetzt du — leicht abgewandelt (Fehler absichtlich provozieren!)"
    Führe diese beiden fehlerhaften Queries nacheinander aus, lies jeweils ruhig die Oracle-Meldung und korrigiere sie anschließend:
    1. `SELECT * FROM scott.deptt;`
    2. `SELECT dnmae FROM scott.dept;`

??? success "Musterlösung & Erklärung"
    1. `SELECT * FROM scott.deptt;` wirft **`ORA-00942: table or view does not exist`** → Fix: `scott.dept`.
    2. `SELECT dnmae FROM scott.dept;` wirft **`ORA-00904: "DNMAE": invalid identifier`** → Fix: `dname`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L011" data-label-todo="☕ Stempel L011 abholen" data-label-done="✅ L011 abgestempelt">☕ Stempel L011 abholen</button>
</div>

### `L012` — Vom kleinen Übungszimmer ins große `HR`-Haus

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio-Tracker <code>L012</code></a>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

`SCOTT` mit seinen 14 Personen ist super, weil man alles mit den Augen nachzählen kann. Ab jetzt besuchen wir zwischendurch immer auch unseren großen Zwilling: das **`HR`-Schema** mit 107 Mitarbeitenden und 27 Abteilungen. Damit dir bei großen Tabellen nicht gleich Hunderte Zeilen über den Bildschirm rauschen, setzen wir mit `FETCH FIRST 5 ROWS ONLY` eine gemütliche Lesegrenze.

!!! example "Lernbeispiel: Die ersten 5 Köpfe in `HR.EMPLOYEES`"
    ```sql
    SELECT employee_id
         , first_name
         , last_name
         , salary
      FROM hr.employees
     FETCH FIRST 5 ROWS ONLY  -- (1)!
    ;
    ```

    1. Begrenzt die Ausgabe ab Oracle 12c sauber auf die ersten 5 Zeilen (hier ohne `ORDER BY` einfach die ersten gelesenen Zeilen).

    **Erwartete Ausgabe**: `100 Steven King 24000`, `101 Neena Kochhar 17000`, `102 Lex De Haan 17000`, `103 Alexander Hunold 9000`, `104 Bruce Ernst 6000`.

!!! question "Jetzt du — leicht abgewandelt"
    Schau jetzt in **`HR.DEPARTMENTS`**: Wie viele Abteilungen stehen dort insgesamt, und wie gibst du dir zum Kennenlernen nur die **ersten 3 Zeilen** von `hr.departments` aus?

??? success "Musterlösung & Erklärung"
    `SELECT * FROM hr.departments;` liefert insgesamt **27 Zeilen**. Die begrenzte Vorschau schreibst du so:
    ```sql
    SELECT *
      FROM hr.departments
     FETCH FIRST 3 ROWS ONLY
    ;
    ```

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-label-todo="☕ Stempel L012 abholen" data-label-done="✅ L012 abgestempelt">☕ Stempel L012 abholen</button>
</div>

<div class="p1-pause">
  <strong>🚶 Kurzer Spaziergang nach Kapitel 2!</strong><br>
  Du hast deine Datenbank verbunden, erste Tabellen inspiziert, <code>ORA-</code>-Fehler entzaubert und sogar schon das große <code>HR</code>-Schema besucht. Morgen wird gerechnet!
</div>

---

## Donnerstag: Spalten wählen, Rechnen & das `NULL`-Geheimnis (`L013`–`L016`)

### `L013` — Nur mitnehmen, was du brauchst (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio-Tracker <code>L013</code></a>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

`SELECT *` ist prima zum Stöbern — aber im Arbeitsalltag ist es, als würdest du für ein Brötchen die komplette Bäckerei einpacken. Wenn du gezielt nur die gewünschten Spalten hinter `SELECT` nennst, nennt man das ==Projection==. Deine Ausgaben werden sofort schlanker, übersichtlicher und schneller.

!!! example "Lernbeispiel: Aus 8 Spalten werden 4"
    ```sql
    SELECT empno
         , ename
         , job
         , sal
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe**: Alle **14 Zeilen**, aber sauber aufgeräumt mit nur noch 4 Spalten (`EMPNO`, `ENAME`, `JOB`, `SAL`).

!!! question "Jetzt du — leicht abgewandelt"
    Nimm dir jetzt aus **`HR.JOBS`** (19 Zeilen) nur genau drei Spalten mit auf den Tisch: `job_id`, `job_title` und `max_salary`.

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
  <button type="button" class="p1-check-btn" data-lesson="L013" data-label-todo="☕ Stempel L013 abholen" data-label-done="✅ L013 abgestempelt">☕ Stempel L013 abholen</button>
</div>

### `L014` — Taschenrechner im `SELECT` (`+`, `-`, `*`, `/`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio-Tracker <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

In `SCOTT.EMP` steht das Monatsgehalt (`SAL`), aber deine Chefin möchte wissen, wie viel jemand im ganzen Jahr verdient — plus einen kleinen Bonus. Keine Sorge: Du kannst direkt in der `SELECT`-Liste rechnen! Die Tabelle `SCOTT.EMP` auf der Festplatte bleibt dabei völlig unberührt — du rechnest nur für deinen Bericht.

!!! example "Lernbeispiel: Jahresgehalt mit Bonus berechnen"
    ```sql
    SELECT ename
         , sal
         , sal * 12 AS annual_sal
         , sal * 12 + 500 AS with_bonus
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

!!! question "Jetzt du — leicht abgewandelt (Lückentext)"
    Ergänze die Lücken, um für alle 14 Mitarbeitenden in `scott.emp` das Jahresgehalt plus `500` Urlaubsgeld unter dem Spaltennamen `jahrespaket` auszugeben:
    ```sql
    SELECT ename
         , sal * ___ + ___ AS jahrespaket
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
    Oracle rechnet erst `sal * 12` und addiert dann `500` (14 Zeilen).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L014" data-label-todo="☕ Stempel L014 abholen" data-label-done="✅ L014 abgestempelt">☕ Stempel L014 abholen</button>
</div>

### `L015` — Punkt vor Strich: Warum Klammern Geld retten

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio-Tracker <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

Stell dir vor, alle bekommen **200 Dollar pro Monat** Gehaltserhöhung. Wenn du die Klammern vergisst, passiert etwas ganz anderes: Oracle rechnet genau wie in der Schule erst Punkt (`*`, `/`) vor Strich (`+`, `-`)!

!!! example "Lernbeispiel: Der 8.800-Dollar-Unterschied bei `KING` (`sal = 5000`)"
    ```sql
    SELECT ename
         , sal + 200 * 12 AS nur_jahresbonus      -- 5000 + 2400 = 7400
         , (sal + 200) * 12 AS echte_erhoehung    -- 5200 * 12   = 62400
      FROM scott.emp
    ;
    ```
    Ohne Klammern zählt `200 * 12` nur einmalig dazu — mit Klammern wirkt die `+ 200` auf jeden einzelnen der 12 Monate!

!!! question "Jetzt du — leicht abgewandelt (Erst schätzen, dann prüfen!)"
    Rechne im Kopf für **`SMITH`** (`sal = 800`), bevor du die Query ausführst: Was kommt bei beiden Varianten heraus?
    1. `sal + 200 * 12`
    2. `(sal + 200) * 12`

??? success "Musterlösung & Erklärung"
    1. `800 + 2400 = 3200` (Multiplikation bindet stärker!)
    2. `(800 + 200) * 12 = 12000` (Klammern erzwingen die Addition zuerst).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L015" data-label-todo="☕ Stempel L015 abholen" data-label-done="✅ L015 abgestempelt">☕ Stempel L015 abholen</button>
</div>

### `L016` — Die goldene Regel für `NULL` (und `NVL` als Rettungsring)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

Jetzt kommt eine der berühmtesten Aha-Stellen von ganz Oracle SQL! Stell dir zwei Umschläge auf deinem Schreibtisch vor: Auf einem steht **0 €** (du weißt genau: null Euro). Der andere Umschlag ist **zugeklebt und unbeschriftet (`NULL`)** — du weißt schlicht *nicht*, ob dort 0 €, 50 € oder gar nichts liegt. Wenn du `800 €` plus *„unbekannter Umschlag“* rechnest, bleibt auch das Gesamtergebnis ==unbekannt (`NULL`)==!

```mermaid
flowchart LR
    A["800 + NULL"] --> B["Ergebnis: NULL (unbekannt!)"]
    C["800 + NVL(NULL, 0)"] --> D["800 + 0 = 800"]
```
*Alt-Text: Flussdiagramm zum Unterschied zwischen direkter Addition mit NULL und der Absicherung mit NVL(comm, 0).*

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt sofort `NULL`!

!!! example "Lernbeispiel: Schau auf `SMITH` vs. `ALLEN` vs. `TURNER`!"
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + comm AS total_pay
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Auszug):
    - `SMITH`: `sal = 800`, `comm = NULL` → `total_pay = NULL` (Achtung: die 800 sind aus der Spalte verschwunden!)
    - `ALLEN`: `sal = 1600`, `comm = 300` → `total_pay = 1900`
    - `TURNER`: `sal = 1500`, `comm = 0` → `total_pay = 1500` (`0` ist eine echte Zahl, kein `NULL`!)

!!! question "Jetzt du — leicht abgewandelt (Lückentext mit Rettungsring)"
    Ergänze die Oracle-Funktion, die jedes `NULL` in `comm` freundlich durch `0` ersetzt, damit niemand sein Grundgehalt verliert:
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + ___(comm, 0) AS gesamt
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
    Ohne `NVL` liefert `sal + comm` für **10 von 14** Mitarbeitenden in `SCOTT.EMP` einfach `NULL`! Mit `NVL(comm, 0)` bleibt das Gehalt für alle 14 sauber erhalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016" data-label-todo="☕ Stempel L016 abholen" data-label-done="✅ L016 abgestempelt">☕ Stempel L016 abholen</button>
</div>

<div class="p1-pause">
  <strong>🥐 Nachmittags-Cappuccino vor Kapitel 4!</strong><br>
  Wenn du <code>NULL</code> einmal wirklich verstanden hast, bist du schon weiter als viele erfahrene Tabellen-Profis. Im letzten Kapitel machen wir aus Zahlen schöne, lesbare Berichte!
</div>

---

## Freitag: Schöne Berichte, die alle gern lesen (`L017`–`L020`)

### `L017` — Schöne Spaltentitel mit `AS` & `"Double Quotes"`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du benennst Ausgabespalten lesbar um und vermeidest Quoting-Fehler. *(Bloom: Analysieren)*

Eine Überschrift wie `SAL*12+500` möchte niemand in einer Präsentation sehen. Mit einem **Column Alias** gibst du jeder Ausgabespalte einen freundlichen Titel. Das Schlüsselwort `AS` dazwischen ist zwar optional, macht deinen Code aber für Menschen doppelt so gut lesbar.

!!! warning "1Z0-171 Exam Trap"
    Aliases ohne Anführungszeichen macht Oracle automatisch `GROSSBUCHSTABEN` (`EMPLOYEE_NAME`). Möchtest du Leerzeichen, Sonderzeichen oder echte Groß-/Kleinschreibung behalten, brauchst du **"Double Quotes"**, niemals `'Single Quotes'` (sonst droht `ORA-00923`)!

!!! example "Lernbeispiel: Zwei Arten von Spaltentiteln"
    ```sql
    SELECT ename AS employee_name  -- (1)!
         , sal * 12 "Annual Salary"  -- (2)!
      FROM scott.emp
    ;
    ```

    1. Ohne Anführungszeichen erscheint in der Kopfzeile `EMPLOYEE_NAME` in Großbuchstaben.
    2. Mit `"Double Quotes"` bleibt exakt `Annual Salary` inkl. Leerzeichen und Groß-/Kleinschreibung erhalten.

!!! question "Jetzt du — leicht abgewandelt"
    Erkläre kurz für dich selbst (oder prüfe direkt in SQL): Worin unterscheiden sich `AS jahres_gehalt` und `AS "Jahres Gehalt"` im sichtbaren Tabellenkopf?

??? success "Musterlösung & Erklärung"
    `AS jahres_gehalt` wird von Oracle automatisch zu **`JAHRES_GEHALT`** umgewandelt. Doppelte Anführungszeichen `AS "Jahres Gehalt"` erzwingen dagegen exakte Groß-/Kleinschreibung und erlauben das Leerzeichen dazwischen.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017" data-label-todo="☕ Stempel L017 abholen" data-label-done="✅ L017 abgestempelt">☕ Stempel L017 abholen</button>
</div>

### `L018` — Sätze bauen mit `||` & `q'[...]'`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen und gehst sicher mit Apostrophen im Text um. *(Bloom: Anwenden)*

Manchmal ist ein ganzer Satz charmanter als drei einzelne Spalten. Mit dem Verkettungsoperator **`||`** (zwei senkrechte Striche — wie Klebeband zwischen Textbausteinen!) klebst du Spalten und eigene `'Text-Bausteine'` nahtlos aneinander. Und wenn im Text ein englisches Apostroph wie `Department's` steckt, schützt dich Oracles wunderbarer **`q'[...]'`**-Trick vor nervigem doppeltem Tippen von Hochkommas.

!!! example "Lernbeispiel: Text kleben mit und ohne Apostroph"
    ```sql
    SELECT ename || ' works as a ' || job AS summary
      FROM scott.emp
    ;
    SELECT q'[Department's Name: ]' || dname AS label
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: `SMITH works as a CLERK` bzw. `Department's Name: ACCOUNTING`.

!!! question "Jetzt du — leicht abgewandelt (Vergleich mit `L016`!)"
    Was liefert die folgende Abfrage? Tipp: Vergleiche genau mit der `NULL`-Regel bei `+` aus `L016`!
    ```sql
    SELECT 'Hello ' || NULL || 'World' AS greeting
      FROM dual
    ;
    ```

??? success "Musterlösung & Erklärung"
    Ergebnis: **`'Hello World'`**! Anders als beim Rechnen (`+`, `-`, `*`, `/`) behandelt der Text-Kleber `||` ein `NULL` einfach wie eine leere Zeichenkette — dein ganzer Satz bleibt also heil.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018" data-label-todo="☕ Stempel L018 abholen" data-label-done="✅ L018 abgestempelt">☕ Stempel L018 abholen</button>
</div>

### `L019` — Aufräumen mit `DISTINCT`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio-Tracker <code>L019</code></a>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

Stell dir vor, du möchtest wissen, in welchen Abteilungen überhaupt Mitarbeitende sitzen. Ein einfaches `SELECT deptno FROM scott.emp` druckt `20, 30, 30, 20, 30...` 14-mal untereinander. Mit **`DISTINCT`** direkt hinter `SELECT` streicht Oracle alle doppelten Zeilen sauber weg.

!!! warning "1Z0-171 Exam Trap"
    `DISTINCT` gilt immer für die **gesamte Kombination aller folgenden Spalten** und darf in einer `SELECT`-Liste nur **ein einziges Mal ganz vorne** stehen (`SELECT DISTINCT deptno, DISTINCT job` wirft `ORA-00936`).

!!! example "Lernbeispiel: Erst 1 Spalte, dann 2 Spalten kombiniert"
    ```sql
    SELECT DISTINCT deptno
      FROM scott.emp
    ;
    -- 3 Zeilen (10, 20, 30 — ohne 40!)

    SELECT DISTINCT deptno
         , job
      FROM scott.emp
    ;
    -- 9 eindeutige Paare
    ```

!!! question "Jetzt du — leicht abgewandelt (Lückentext)"
    Ergänze das fehlende Schlüsselwort, um jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal und hübsch sortiert auszugeben:
    ```sql
    SELECT ___ deptno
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
    `DISTINCT` prüft automatisch das Paar `(deptno, job)` gemeinsam und liefert genau **9 eindeutige Kombinationen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L019" data-label-todo="☕ Stempel L019 abholen" data-label-done="✅ L019 abgestempelt">☕ Stempel L019 abholen</button>
</div>

### `L020` — Der kleine Rechenblock `DUAL` & dein Wochenabschluss

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen und prüfst deinen Phase-1-Wissensstand. *(Bloom: Anwenden)*

Was machst du am Freitagabend, wenn du nur kurz `24 * 60` oder das heutige Datum (`SYSDATE`) ausrechnen möchtest — ohne dafür eine 14-zeilige Mitarbeitertabelle zu durchsuchen? Dafür hat Oracle die winzige Ein-Zeilen-Hilfstabelle **`DUAL`** erfunden: wie ein kleiner Notizblock auf dem Kaffeetisch, der immer genau **1 Zeile** zurückliefert.

*(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt inzwischen auch `SELECT 24 * 60;` ganz ohne `FROM`, für die `1Z0-171`-Prüfung bleibt `FROM dual` aber der feste Standard.

!!! example "Lernbeispiel: Einmal rechnen auf dem `DUAL`-Notizblock"
    ```sql
    SELECT 24 * 60 AS mins_per_day
         , SYSDATE
      FROM dual
    ;
    ```
    **Erwartete Ausgabe**: Genau **1 Zeile** (`1440` und das aktuelle Datenbankdatum).

!!! question "Phase-1-Abschlussaufgabe (Alle Werkzeuge zusammen!)"
    Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeiter den Satz `SMITH (CLERK) earns 800 per month` in einer einzigen Spalte mit exakt dem Titel `"Employee Summary"` ausgibt.

??? success "Musterlösung & Erklärung"
    ```sql
    SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```
    Herzlichen Glückwunsch zur ersten Woche! Wiederhole jetzt locker die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und freu dich auf Phase 2.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020" data-label-todo="🏆 Goldenen Kaffeebecher L020 holen" data-label-done="✅ Phase 1 komplett abgestempelt!">🏆 Goldenen Kaffeebecher L020 holen</button>
</div>

---

## Überblick zum Nachschlagen: Kern-ERD `SCOTT`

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
  <span class="p1-switcher-label">Nächste Variante prüfen:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/" class="is-active">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>
