# Phase 1a: ☕ Kaffeetisch & Notizbuch — Grundlagen & `SELECT` (`L001`–`L020b`)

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

Schön, dass du da bist! Hol dir eine Tasse Kaffee oder Tee, lehn dich kurz zurück und vergiss jede trockene Informatik-Vorlesung, die du je gesehen hast. In diesen 25 kleinen Häppchen begleite ich dich durch deine ==erste Woche als neue:r Junior-Daten-Analyst:in bei *SCOTT & Co.*== — immer **genau eine einzige Funktion oder einen Befehl pro Lektion**, ganz ohne Überladung.

Jedes SQL-Beispiel ist **sofort per Copy-Paste in Oracle ausführbar** (immer genau ein Statement pro Box). Wo du eine Übung selbst anpassen sollst, markiert **`XXX`** unübersehbar die Stelle.

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` (`EMP`, `DEPT`) → `HR` (`EMPLOYEES`, `DEPARTMENTS`) · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1a" data-mode="stamps" data-total="25">
  <div class="p1-hud-top">
    <div class="p1-hud-title">☕ Deine Kaffeetisch-Stempelkarte</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 25 Stempel</span>
      <span class="p1-hud-rank" data-p1-rank>Erster Schluck Kaffee ☕</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">☕ Montag-Start</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">🗂️ Architektur-Blick</span>
    <span class="p1-badge" data-requires="L009,L010a,L010b,L011,L012">🔌 Verbindung steht</span>
    <span class="p1-badge" data-requires="L013,L014,L015,L016a,L016b">🧮 NULL-Versteher:in</span>
    <span class="p1-badge" data-requires="L017a,L017b,L018a,L018b,L019,L020a,L020b">🏆 Goldener Kaffeebecher</span>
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

!!! example "Lernbeispiel: So sieht der Schrank `SCOTT.DEPT` aus (Copy-Paste ausführbar)"
    ```sql
    SELECT deptno
         , dname
         , loc
      FROM scott.dept
    ;
    ```
    `DEPTNO` (`10, 20, 30, 40`) ist der Primary Key von `DEPT`: Jede Zahl existiert genau einmal und ist nie leer.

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

!!! example "Lernbeispiel: Der Verweis in `SCOTT.EMP` (Copy-Paste ausführbar)"
    ```sql
    SELECT ename
         , deptno
      FROM scott.emp
    ;
    ```
    Jede Zahl in `DEPTNO` (`10`, `20`, `30`) verweist auf eine gültige Zeile in `SCOTT.DEPT` — mehrere Mitarbeitende dürfen natürlich dieselbe Abteilung teilen.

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
    - Links bei `DEPT` stehen zwei senkrechte Striche (`||`): *„Jeder Mitarbeiter gehört zu **genau einer** Abteilung“*.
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

!!! example "Lernbeispiel: Die `DEPT`-Entity abgefragt (Copy-Paste ausführbar)"
    ```sql
    SELECT dname  -- (1)!
         , loc
      FROM scott.dept  -- (2)!
    ;
    ```

    1. Jedes **Attribute** aus dem ERD-Kästchen wird zu einer Spalte in der `SELECT`-Liste.
    2. Die **Entity** `DEPT` wird zur Tabelle nach `FROM`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Bilde jetzt die benachbarte Entity `SCOTT.EMP` auf eine Abfrage ab, die den Namen (`ename`) und die Abteilungsnummer (`deptno`) aller 14 Angestellten ausgibt (ersetze die drei `XXX`-Stellen):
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

!!! example "Lernbeispiel: Dein erster Verbindungs-Check auf `SCOTT.DEPT` (Copy-Paste ausführbar)"
    - **Variante A (In-House / Lokal)**: Verbinde SQL Developer, VS Code oder `sqlcl` mit `FREEPDB1` / `PDB_TRAINING` ([Variante-A-Setup](../getting-started/variant-a-inhouse.md)).
    - **Variante B (Browser ohne Installation)**: Klicke auf **[Phase 1 in FreeSQL öffnen ↗](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1)**.
    ```sql
    SELECT COUNT(*)
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: `4`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Führe jetzt denselben Smoke-Test für **`scott.emp`** aus (ersetze `XXX` durch `emp`). Welche Zahl erscheint?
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
    Erwartete Ausgabe: **`14`**. Falls `ORA-00942` erscheint, prüfe das Schema-Präfix `scott.` oder ob dein Setup-Skript bzw. `GRANT SELECT` bereits ausgeführt wurde.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-label-todo="☕ Stempel L009 abholen" data-label-done="✅ L009 abgestempelt">☕ Stempel L009 abholen</button>
</div>

### `L010a` — Den Tabellen-Bauplan röntgen mit `DESCRIBE`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du inspizierst Spaltennamen und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*

Bevor du eine fremde Tabelle abfragst, möchtest du erst einmal wissen: *Welche Spalten gibt es überhaupt, und stehen dort Zahlen, Texte oder Datumsangaben?* Genau dafür gibt es **`DESCRIBE`** — sozusagen das Etikett außen am Aktenschrank.

!!! example "Lernbeispiel: Bauplan von `SCOTT.DEPT` prüfen (Copy-Paste ausführbar)"
    ```sql
    DESCRIBE scott.dept;
    ```
    **Erwartete Ausgabe**: `DESCRIBE` zeigt dir die 3 Spalten (`DEPTNO`, `DNAME`, `LOC`) samt Datentyp (`NUMBER`, `VARCHAR2`).

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Röntge jetzt den Bauplan von **`SCOTT.EMP`** (ersetze `XXX` durch `emp`). Wie viele Spalten besitzt `SCOTT.EMP`?
    ```sql
    DESCRIBE scott.XXX;
    ```

??? success "Musterlösung & Erklärung"
    ```sql
    DESCRIBE scott.emp;
    ```
    `SCOTT.EMP` hat **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010a" data-label-todo="☕ Stempel L010a abholen" data-label-done="✅ L010a abgestempelt">☕ Stempel L010a abholen</button>
</div>

### `L010b` — Alle Daten auf den Tisch legen mit `SELECT *`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du fragst sämtliche Zeilen und Spalten einer kleinen Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*

Während `DESCRIBE` nur den leeren Bauplan zeigt, legt **`SELECT *`** alle vorhandenen Mappen einmal komplett vor dich auf den Kaffeetisch. Das Sternchen `*` ist dabei die Abkürzung für „alle Spalten“.

!!! example "Lernbeispiel: Alle Abteilungen ansehen (Copy-Paste ausführbar)"
    ```sql
    SELECT *
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: Alle **4 Zeilen** (`10 ACCOUNTING`, `20 RESEARCH`, `30 SALES`, `40 OPERATIONS`).

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Lege jetzt sämtliche Datensätze von **`SCOTT.EMP`** aus (ersetze `XXX` durch `emp`). Wie viele Zeilen erscheinen?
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
    Es erscheinen genau **`14` Zeilen** mit jeweils 8 Spalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010b" data-label-todo="☕ Stempel L010b abholen" data-label-done="✅ L010b abgestempelt">☕ Stempel L010b abholen</button>
</div>

### `L011` — Keine Panik bei `ORA-`: Fehlermeldungen als Wegweiser

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Fehlerkunde</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio-Tracker <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

Hier ist ein kleines Lehrer-Geheimnis: Auch Entwickler mit 20 Jahren Erfahrung sehen jeden Tag `ORA-`-Meldungen. Ein Fehlercode in Oracle beißt nicht — im Gegenteil, er verrät dir meistens exakt, *wo* der kleine Tippfehler steckt. Heute testen wir zwei Klassiker ganz bewusst!

!!! example "Lernbeispiel 1: Tabellenfehler provozieren (`ORA-00942`)"
    ```sql
    SELECT *
      FROM scott.empp
    ;
    ```
    **Erwartete Meldung**: `ORA-00942: table or view does not exist` — Oracle kennt `scott.empp` nicht.

!!! example "Lernbeispiel 2: Spaltenfehler provozieren (`ORA-00904`)"
    ```sql
    SELECT enmae
      FROM scott.emp
    ;
    ```
    **Erwartete Meldung**: `ORA-00904: "ENMAE": invalid identifier` — Oracle nennt dir sogar exakt das falsch geschriebene Spaltenwort.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Repariere die beiden Fehler in dieser Abfrage für `scott.dept`, sodass alle Abteilungsnamen ausgegeben werden (ersetze beide `XXX`):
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
    `ORA-00942` weist immer auf den Tabellennamen (oder fehlendes Schema-Präfix/Recht) hin, `ORA-00904` auf einen ungültigen Spaltennamen.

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

!!! example "Lernbeispiel: Die ersten 5 Köpfe in `HR.EMPLOYEES` (Copy-Paste ausführbar)"
    ```sql
    SELECT employee_id
         , first_name
         , last_name
         , salary
      FROM hr.employees
     FETCH FIRST 5 ROWS ONLY  -- (1)!
    ;
    ```

    1. Begrenzt die Ausgabe ab Oracle 12c sauber auf die ersten 5 Zeilen.

    **Erwartete Ausgabe**: `100 Steven King 24000`, `101 Neena Kochhar 17000`, `102 Lex De Haan 17000`, `103 Alexander Hunold 9000`, `104 Bruce Ernst 6000`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Schau jetzt in **`HR.DEPARTMENTS`** (ersetze `XXX` durch `departments`) und finde heraus, wie viele Abteilungen dort insgesamt gespeichert sind:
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
    Liefert insgesamt **27 Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-label-todo="☕ Stempel L012 abholen" data-label-done="✅ L012 abgestempelt">☕ Stempel L012 abholen</button>
</div>

<div class="p1-pause">
  <strong>🚶 Kurzer Spaziergang nach Kapitel 2!</strong><br>
  Du hast deine Datenbank verbunden, Bauplan und Daten getrennt inspiziert, <code>ORA-</code>-Fehler entzaubert und sogar schon das große <code>HR</code>-Schema besucht. Morgen wird gerechnet!
</div>

---

## Donnerstag: Spalten wählen, Rechnen & das `NULL`-Geheimnis (`L013`–`L016b`)

### `L013` — Nur mitnehmen, was du brauchst (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio-Tracker <code>L013</code></a>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

`SELECT *` ist prima zum Stöbern — aber im Arbeitsalltag ist es, als würdest du für ein Brötchen die komplette Bäckerei einpacken. Wenn du gezielt nur die gewünschten Spalten hinter `SELECT` nennst, nennt man das ==Projection==. Deine Ausgaben werden sofort schlanker, übersichtlicher und schneller.

!!! example "Lernbeispiel: Aus 8 Spalten werden 4 (Copy-Paste ausführbar)"
    ```sql
    SELECT empno
         , ename
         , job
         , sal
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe**: Alle **14 Zeilen**, aber sauber aufgeräumt mit nur noch 4 Spalten (`EMPNO`, `ENAME`, `JOB`, `SAL`).

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Nimm dir jetzt aus **`HR.JOBS`** (19 Zeilen) nur genau drei Spalten mit auf den Tisch: `job_id`, `job_title` und `max_salary`.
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

!!! example "Lernbeispiel: Jahresgehalt mit Bonus berechnen (Copy-Paste ausführbar)"
    ```sql
    SELECT ename
         , sal
         , sal * 12 AS annual_sal
         , sal * 12 + 500 AS with_bonus
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Ergänze die `XXX`-Stellen (`12` und `500`), um für alle 14 Mitarbeitenden in `scott.emp` das Jahresgehalt plus `500` Urlaubsgeld unter dem Spaltennamen `jahrespaket` auszugeben:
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
         , sal + 100 * 12 AS nur_einmalbonus
         , (sal + 100) * 12 AS echte_erhoehung
      FROM scott.emp
    ;
    ```
    Ohne Klammern zählt `100 * 12` nur einmalig dazu — mit Klammern wirkt die `+ 100` auf jeden einzelnen der 12 Monate!

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Rechne zuerst im Kopf für **`SMITH`** (`sal = 800`), was mit einer Erhöhung um **`200`** herauskommt, und ersetze anschließend `XXX` durch `200`, um deine Vorhersage in Oracle zu testen:
    ```sql
    SELECT ename
         , sal + XXX * 12 AS ohne_klammern
         , (sal + XXX) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```

??? success "Musterlösung & Erklärung"
    1. `800 + 2400 = 3200` (Multiplikation bindet stärker!)
    2. `(800 + 200) * 12 = 12000` (Klammern erzwingen die Addition zuerst).
    ```sql
    SELECT ename
         , sal + 200 * 12 AS ohne_klammern
         , (sal + 200) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L015" data-label-todo="☕ Stempel L015 abholen" data-label-done="✅ L015 abgestempelt">☕ Stempel L015 abholen</button>
</div>

### `L016a` — Die goldene Regel für `NULL` in der Arithmetik

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

Jetzt kommt eine der berühmtesten Aha-Stellen von ganz Oracle SQL! Stell dir zwei Umschläge auf deinem Schreibtisch vor: Auf einem steht **0 €** (du weißt genau: null Euro). Der andere Umschlag ist **zugeklebt und unbeschriftet (`NULL`)** — du weißt schlicht *nicht*, ob dort 0 €, 50 € oder gar nichts liegt. Wenn du `800 €` plus *„unbekannter Umschlag“* rechnest, bleibt auch das Gesamtergebnis ==unbekannt (`NULL`)==!

```mermaid
flowchart LR
    A["800 + NULL"] --> B["Ergebnis: NULL (unbekannt!)"]
    C["1500 + 0"] --> D["Ergebnis: 1500 (0 ist eine echte Zahl!)"]
```
*Alt-Text: Flussdiagramm zum Unterschied zwischen NULL (Ergebnis wird NULL) und 0 (normale Addition).*

!!! warning "1Z0-171 Exam Trap"
    `NULL` ist **weder `0` noch ein Leerzeichen**. Jede arithmetische Rechnung (`+`, `-`, `*`, `/`) mit `NULL` ergibt sofort `NULL`!

!!! example "Lernbeispiel: Schau auf `SMITH` vs. `ALLEN` vs. `TURNER`! (Copy-Paste ausführbar)"
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + comm AS total_pay
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Auszug):
    - `SMITH`: `sal = 800`, `comm = NULL` → `total_pay = NULL`
    - `ALLEN`: `sal = 1600`, `comm = 300` → `total_pay = 1900`
    - `TURNER`: `sal = 1500`, `comm = 0` → `total_pay = 1500` (`0` ist eine echte Zahl!)

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Teste denselben Effekt im großen `HR`-Schema: Ersetze `XXX` durch `commission_pct` und schau dir an, warum bei allen Nicht-Sales-Mitarbeitenden das Ergebnis `NULL` wird:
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
    Bei den ersten 10 Mitarbeitenden (`Steven King`, `Neena Kochhar`, ...) ist `commission_pct = NULL`, daher wird auch `salary + salary * commission_pct` komplett zu `NULL`!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016a" data-label-todo="☕ Stempel L016a abholen" data-label-done="✅ L016a abgestempelt">☕ Stempel L016a abholen</button>
</div>

### `L016b` — `NULL` sicher ersetzen mit `NVL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verwendest `NVL(spalte, ersatzwert)`, um fehlende Werte gezielt vor einer Berechnung durch einen sicheren Standardwert zu ersetzen. *(Bloom: Anwenden)*

Nachdem wir in `L016a` gesehen haben, wie `NULL` Rechnungen verschluckt, holen wir heute den passenden Rettungsring dazu: **`NVL(ausdruck, ersatzwert)`**. Ist `ausdruck` gleich `NULL`, setzt Oracle freundlich deinen `ersatzwert` (meist `0`) ein — ansonsten bleibt der Originalwert stehen.

!!! example "Lernbeispiel: So arbeitet `NVL(comm, 0)` (Copy-Paste ausführbar)"
    ```sql
    SELECT ename
         , comm
         , NVL(comm, 0) AS comm_sicher
      FROM scott.emp
    ;
    ```
    Aus `NULL` bei `SMITH` wird `0`, bei `ALLEN` bleibt `300` unangetastet.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Ergänze die Oracle-Funktion an der `XXX`-Stelle, die jedes `NULL` in `comm` freundlich durch `0` ersetzt, damit niemand in `scott.emp` sein Grundgehalt verliert:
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
    Mit `NVL(comm, 0)` bleibt das Gehalt für alle 14 Mitarbeitenden sauber erhalten!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016b" data-label-todo="☕ Stempel L016b abholen" data-label-done="✅ L016b abgestempelt">☕ Stempel L016b abholen</button>
</div>

<div class="p1-pause">
  <strong>🥐 Nachmittags-Cappuccino vor Kapitel 4!</strong><br>
  Wenn du <code>NULL</code> und <code>NVL</code> einmal wirklich verstanden hast, bist du schon weiter als viele erfahrene Tabellen-Profis. Im letzten Kapitel machen wir aus Zahlen schöne, lesbare Berichte!
</div>

---

## Freitag: Schöne Berichte, die alle gern lesen (`L017a`–`L020b`)

### `L017a` — Schöne Spaltentitel mit `AS`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du benennst Ausgabespalten mit `AS` lesbar um und kennst die automatische Großschreibung. *(Bloom: Analysieren)*

Eine Überschrift wie `SAL*12` möchte niemand in einer Präsentation sehen. Mit einem **Column Alias** hinter `AS` gibst du jeder Ausgabespalte einen klaren Namen. Das Schlüsselwort `AS` ist zwar optional, macht deinen SQL-Code für andere Menschen aber sofort lesbar.

!!! example "Lernbeispiel: Standard-Alias ohne Anführungszeichen (Copy-Paste ausführbar)"
    ```sql
    SELECT ename AS employee_name  -- (1)!
         , sal * 12 AS annual_sal
      FROM scott.emp
    ;
    ```

    1. Ohne Anführungszeichen erscheint in der Kopfzeile `EMPLOYEE_NAME` automatisch in Großbuchstaben.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Vergib in `scott.emp` für `ename` den Alias `mitarbeiter` und für `sal * 12` den Alias `jahres_gehalt` (ersetze beide `XXX`):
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
    Oracle macht daraus im Tabellenkopf automatisch `MITARBEITER` und `JAHRES_GEHALT`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017a" data-label-todo="☕ Stempel L017a abholen" data-label-done="✅ L017a abgestempelt">☕ Stempel L017a abholen</button>
</div>

### `L017b` — Leerzeichen & Schreibweise mit `"Double Quotes"`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du nutzt doppelte Anführungszeichen (`"..."`) für Spalten-Aliase mit Leerzeichen oder exakter Groß-/Kleinschreibung. *(Bloom: Analysieren)*

Sobald dein Spaltentitel ein Leerzeichen haben oder exakt in Groß-/Kleinschreibung erscheinen soll, reichen Standard-Namen nicht mehr aus. Dann setzt du den Alias in **`"Double Quotes"`** — wie ein Namensschild mit exaktem Schriftzug.

!!! warning "1Z0-171 Exam Trap"
    Für Aliase mit Leerzeichen brauchst du zwingend **`"Double Quotes"`**, **niemals** `'Single Quotes'` (`ORA-00923`)!

!!! example "Lernbeispiel: Alias mit Leerzeichen & Groß-/Kleinschreibung (Copy-Paste ausführbar)"
    ```sql
    SELECT ename AS "Employee Name"  -- (1)!
         , sal * 12 AS "Annual Salary"
      FROM scott.emp
    ;
    ```

    1. Mit `"Double Quotes"` bleiben exakt `Employee Name` und `Annual Salary` erhalten.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Vergib für `sal * 12` exakt den deutschen Titel `"Jahres Gehalt"` (mit Leerzeichen und Großbuchstaben):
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
    Doppelte Anführungszeichen schützen sowohl Leerzeichen als auch die exakte Groß-/Kleinschreibung.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017b" data-label-todo="☕ Stempel L017b abholen" data-label-done="✅ L017b abgestempelt">☕ Stempel L017b abholen</button>
</div>

### `L018a` — Sätze kleben mit Concatenation (`||`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das gnädige Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*

Manchmal ist ein ganzer Satz charmanter als drei einzelne Spalten. Mit dem Verkettungsoperator **`||`** (zwei senkrechte Striche — wie Klebeband zwischen Textbausteinen!) klebst du Spalten und eigene `'Text-Bausteine'` nahtlos aneinander.

!!! example "Lernbeispiel: Satz aus zwei Spalten bauen (Copy-Paste ausführbar)"
    ```sql
    SELECT ename || ' works as a ' || job AS summary
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Zeile 1): `SMITH works as a CLERK`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Setze `NULL` für `XXX` ein und vergleiche genau mit `L016a`: Löscht `NULL` hier den ganzen Text wie bei `+`, oder bleibt der Satz heil?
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
    Ergebnis: **`'Hello World'`**! Anders als beim Rechnen (`+`) behandelt der Text-Kleber `||` ein `NULL` einfach wie eine leere Zeichenkette.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018a" data-label-todo="☕ Stempel L018a abholen" data-label-done="✅ L018a abgestempelt">☕ Stempel L018a abholen</button>
</div>

### `L018b` — Entspannter Umgang mit Apostrophen (`q'[...]'`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du schreibst mit `q'[...]'` Textliterale, die selbst einfache Anführungszeichen oder Apostrophe enthalten. *(Bloom: Anwenden)*

Sobald in einem Textliteral ein englisches Apostroph wie `Department's` steckt, denkt Oracle beim `'`, dass dein Text schon vorbei ist. Genau für solche Fälle hat Oracle den wunderbaren **Alternative Quote Operator `q'[...]'`** erfunden — zwischen `[` und `]` darf jedes Apostroph ganz normal stehen!

!!! example "Lernbeispiel: Apostroph sicher verpacken (Copy-Paste ausführbar)"
    ```sql
    SELECT q'[Department's Name: ]' || dname AS label
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: `Department's Name: ACCOUNTING` (usw. für alle 4 Abteilungen).

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Erzeuge für alle 14 Mitarbeitenden in `scott.emp` mit `q'[...]'` die Ausgabe `Employee's Name: SMITH` (ersetze `XXX` durch `ename`):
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
    Statt `[...]` akzeptiert `q'...'` auch Klammerpaare wie `(...)`, `{...}` oder `!...!`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018b" data-label-todo="☕ Stempel L018b abholen" data-label-done="✅ L018b abgestempelt">☕ Stempel L018b abholen</button>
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

!!! example "Lernbeispiel 1: Eindeutige Abteilungen (3 Zeilen: `10`, `20`, `30`)"
    ```sql
    SELECT DISTINCT deptno
      FROM scott.emp
    ;
    ```

!!! example "Lernbeispiel 2: Eindeutige Paare aus Abteilung & Job (9 Zeilen)"
    ```sql
    SELECT DISTINCT deptno
         , job
      FROM scott.emp
    ;
    ```

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Ergänze das fehlende Schlüsselwort, um jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal und hübsch sortiert auszugeben:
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
    `DISTINCT` prüft automatisch das Paar `(deptno, job)` gemeinsam und liefert genau **9 eindeutige Kombinationen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L019" data-label-todo="☕ Stempel L019 abholen" data-label-done="✅ L019 abgestempelt">☕ Stempel L019 abholen</button>
</div>

### `L020a` — Der kleine Rechenblock `DUAL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen ohne Benutzertabelle. *(Bloom: Anwenden)*

Was machst du am Freitagabend, wenn du nur kurz `24 * 60` ausrechnen möchtest — ohne dafür eine 14-zeilige Mitarbeitertabelle 14-mal durchzugehen? Dafür hat Oracle die winzige Ein-Zeilen-Hilfstabelle **`DUAL`** erfunden: wie ein kleiner Notizblock auf dem Kaffeetisch, der immer genau **1 Zeile** zurückliefert.

*(26ai/23ai-Hinweis)*: Oracle 26ai/23ai erlaubt inzwischen auch `SELECT 24 * 60;` ganz ohne `FROM`, für die `1Z0-171`-Prüfung bleibt `FROM dual` aber der feste Standard.

!!! example "Lernbeispiel: Einmal rechnen auf dem `DUAL`-Notizblock (Copy-Paste ausführbar)"
    ```sql
    SELECT 24 * 60 AS mins_per_day
      FROM dual
    ;
    ```
    **Erwartete Ausgabe**: Genau **1 Zeile** mit dem Wert `1440`.

!!! question "Jetzt du — leicht abgewandelt (Ersetze `XXX`)"
    Berechne mithilfe von `DUAL`, wie viele Stunden eine Woche (`7` Tage × `24` Stunden) hat (ersetze `XXX` durch `7`):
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
    Ergebnis: `168` in genau **1 Zeile**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020a" data-label-todo="☕ Stempel L020a abholen" data-label-done="✅ L020a abgestempelt">☕ Stempel L020a abholen</button>
</div>

### `L020b` — Aktuelles Datum mit `SYSDATE` & Wochenabschluss

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datenbankdatum ab und verknüpfst alle Phase-1-Bausteine in einer Abschlussabfrage. *(Bloom: Anwenden)*

Wenn du wissen möchtest, welches Datum der Datenbankserver gerade hat, hilft dir die Funktion **`SYSDATE`** — natürlich wieder ganz entspannt in Kombination mit `FROM dual`.

!!! example "Lernbeispiel: Datenbankdatum abfragen (Copy-Paste ausführbar)"
    ```sql
    SELECT SYSDATE AS heute
      FROM dual
    ;
    ```
    **Erwartete Ausgabe**: Genau **1 Zeile** mit dem aktuellen Serverdatum.

!!! question "Phase-1-Abschlussaufgabe (Ersetze `XXX`)"
    Kombiniere Projektion, `||` und `"Double Quotes"` auf `SCOTT.EMP`, sodass für alle 14 Mitarbeiter der Satz `SMITH (CLERK) earns 800 per month` in einer einzigen Spalte `"Employee Summary"` erscheint (ersetze beide `XXX` durch `job` und `sal`):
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
    Herzlichen Glückwunsch zur ersten Woche! Wiederhole jetzt locker die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und freu dich auf Phase 2.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020b" data-label-todo="🏆 Goldenen Kaffeebecher L020b holen" data-label-done="✅ Phase 1 komplett abgestempelt!">🏆 Goldenen Kaffeebecher L020b holen</button>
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
