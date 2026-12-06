# Phase 1b: 🛠️ SQL-Werkstatt — Karten & Tabs (`L001`–`L020b`)

<div class="p1-variant-theme p1-theme-b" aria-hidden="true"></div>

<div class="p1-switcher">
  <span class="p1-switcher-label">Format-Variante:</span>
  <a href="../phase-01-foundations/">Original</a>
  <a href="../phase-01a/">1a ☕ Kaffeetisch</a>
  <a href="../phase-01b/" class="is-active">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>

Willkommen an deiner **SQL-Werkbank**! Vergiss endlose Textwände: Jede dieser **25 Lektionen** behandelt genau **eine einzige SQL-Funktion oder einen Befehl** auf einer aufgeräumten Werkbank. Oben siehst du auf **zwei kompakten Karten** sofort das *Warum* und die *Stolperfalle*, darunter klickst du dich durch **drei Tabs**: erst das per Copy-Paste ausführbare Lernbeispiel ansehen, dann deine abgewandelte Übung (mit **`XXX`** zum Anpassen) selbst schrauben und zum Schluss vergleichen.

**Exam Domains**: Domain 1 (*Relational Database Concepts*, 5 %) + Domain 2 Teil 1 (*Retrieving Data*, ca. 5 %) · **Schemas**: `SCOTT/TIGER` (`EMP`, `DEPT`) → `HR` (`EMPLOYEES`, `DEPARTMENTS`) · **Interactive Studio**: [Phase 1 Tracker](https://chatelao.github.io/sql-schulung/#curriculum/phase-1) · [FreeSQL Sandbox](https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1) · [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) · [Flashcards D2](https://chatelao.github.io/sql-schulung/#flashcards/D2)

<div class="p1-gamify-root" data-variant="1b" data-mode="tools" data-total="25">
  <div class="p1-hud-top">
    <div class="p1-hud-title">🧰 Dein SQL-Werkzeugkasten</div>
    <div class="p1-hud-stats">
      <span data-p1-counter>0 / 25 Werkzeuge geprüft</span>
      <span class="p1-hud-rank" data-p1-rank>Werkbank bereit ✨</span>
    </div>
  </div>
  <div class="p1-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="25" aria-valuenow="0">
    <div class="p1-progress-fill"></div>
  </div>
  <div class="p1-badges">
    <span class="p1-badge" data-requires="L001,L002">📏 Start-Maßband</span>
    <span class="p1-badge" data-requires="L003,L004,L005,L006,L007,L008">📐 Schema-Bauplan</span>
    <span class="p1-badge" data-requires="L009,L010a,L010b,L011,L012">🔌 DB-Stecker</span>
    <span class="p1-badge" data-requires="L013,L014,L015">🧮 Rechen-Schieber</span>
    <span class="p1-badge" data-requires="L016a,L016b">🛡️ NULL-Schutzbrille</span>
    <span class="p1-badge" data-requires="L017a,L017b,L018a,L018b,L019,L020a,L020b">✨ Polier-Werkzeug</span>
  </div>
  <div class="p1-hud-footer">
    <span class="p1-feedback" data-p1-feedback aria-live="polite">Hake jedes Werkzeug nach Tab 2 & 3 ab — dein Werkzeugkasten füllt sich Schritt für Schritt.</span>
    <button type="button" class="p1-reset-btn" data-p1-reset>Werkzeugkasten leeren</button>
  </div>
</div>

---

## Werkbank 1: Orientierung & Baseline (`L001`–`L002`)

### `L001` — Kursstart & Identical Checkpoint #0 (Baseline-Test)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 45 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L001">Studio-Tracker <code>L001</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0">Checkpoint <code>CP-0</code> ↗</a>
</div>

**Lernziel**: Du kennst die 200-Lektionen-Struktur und erfasst deine ehrliche Start-Baseline ohne Druck. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Bevor ein Schreiner loslegt, misst er einmal kurz die Ausgangsmaße. Genau das ist `CP-0`: ein entspanntes Vorher-Foto deines SQL-Wissens ohne Noten und ohne Druck.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Regel**: Nichts nachschlagen, mutig raten!
    - **Erwartung**: `10–25 %` sind bei Einsteigern völlig normal.
    - **Anleitung**: Vorab 10 Min. den [Selbststudium-Leitfaden](../getting-started/self-study-guide.md) lesen.

</div>

=== "1️⃣ Lernbeispiel"

    So fühlt sich ein ehrlicher `CP-0`-Durchlauf an:
    1. Du liest eine Frage zu `NVL` oder `JOIN`, kennst den Begriff noch nicht und wählst eine plausible Antwort aus dem Bauch heraus.
    2. In Teil C setzt du dein Vertrauen ehrlich auf `1/5` (*„Geraten“*). Genau dadurch misst du später zwischen `CP-0` und `CP-5` deinen echten Wissenszuwachs.

=== "2️⃣ Deine Übung (abgewandelt)"

    Öffne jetzt **[`CP-0` im Interactive Studio](https://chatelao.github.io/sql-schulung/#checkpoints/CP-0)**, bearbeite alle 22 Fragen + 3 SQL Tasks **ohne Spicken** (25–30 Min.), bewerte in Part C deine Sicherheit (`1`–`5`) und klicke auf Einreichen.

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Wenn du bei einer der 3 SQL-Aufgaben noch keine Syntax kennst, schreib einfach deine Vermutung hin oder lass sie frei — bei `CP-0` gibt es keine falsche Startzahl!

    ??? success "Musterlösung & Erklärung"
        Erwartet ist ein ehrlicher Ausgangswert von **10–25 %**. Alle Antworten bleiben bis `CP-5` bewusst gesperrt, damit deine Fortschrittskurve sauber und unbestechlich bleibt.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L001" data-label-todo="🧰 Werkzeug L001 prüfen" data-label-done="✅ L001 im Kasten">🧰 Werkzeug L001 prüfen</button>
</div>

### `L002` — Baseline-Reflexion & Zielsetzung

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">⏱️ 15 Min.</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L002">Studio-Tracker <code>L002</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#checkpoints/CP-0"><code>CP-0</code> Reflexion ↗</a>
</div>

**Lernziel**: Du wertest deine Start-Prozentsätze aus und legst dein persönliches Wochenpensum fest. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Ein guter Plan schlägt reines Bauchgefühl: Wir sichern deine Startwerte als Snapshot und legen ein Tempo fest, das auch neben Job und Alltag realistisch durchhaltbar ist.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Output**: 1 JSON-/Markdown-Snapshot sichern.
    - **Tempo-Wahl**: `6`, `10` oder `40` Lektionen/Woche im [Zeitplan](../getting-started/lesson-schedule.md).
    - **Falle**: Zu hohes Tempo am Anfang führt oft zu Pause in Woche 3.

</div>

=== "1️⃣ Lernbeispiel"

    Schau nach `CP-0` auf zwei Kennzahlen je Exam-Domain:
    - **Hoher Confidence-Wert, niedriger Score** → hier steckt ein spannendes Missverständnis (z. B. `WHERE col = NULL`), das wir gezielt auflösen.
    - **Niedriger Confidence-Wert, niedriger Score** → einfach noch unbekanntes Neuland.

=== "2️⃣ Deine Übung (abgewandelt)"

    1. Fülle die 4 Reflexionsfragen unter `CP-0` aus und exportiere deinen Snapshot (`.json`).
    2. Notiere die **2 Domains** mit der größten Differenz zwischen Confidence und Score und wähle im [200-Lektionen-Zeitplan](../getting-started/lesson-schedule.md) dein realistisches Wochenpensum.

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Für berufsbegleitendes Lernen sind **6 oder 10 Lektionen pro Woche** der bewährte Sweet Spot — lieber konstant 45 Minuten als einmalig ein Marathon.

    ??? success "Musterlösung & Erklärung"
        Typische Einsteiger-Lücke sind `NULL`-Logik (`WHERE col = NULL`) und `GROUP BY`-Regeln. Dein Reflexions-Log bleibt im Studio gespeichert und dient bei `CP-1` als Vorher-Nachher-Spiegel.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L002" data-label-todo="🧰 Werkzeug L002 prüfen" data-label-done="✅ L002 im Kasten">🧰 Werkzeug L002 prüfen</button>
</div>

---

## Werkbank 2: Relationale Architektur (`L003`–`L008`)

### `L003` — Warum Spreadsheets an Grenzen stoßen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L003">Studio-Tracker <code>L003</code></a>
</div>

**Lernziel**: Du erklärst, warum relationale Datenbanken Daten auf mehrere verknüpfte Tabellen aufteilen statt in einer einzigen Excel-Liste zu speichern. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    In Excel steht `RESEARCH / DALLAS` bei jedem der fünf Mitarbeitenden neu. Zieht die Abteilung nach `AUSTIN`, musst du 5 Zellen ändern — ein **RDBMS** speichert die Abteilung genau **1×** in `DEPT` und verweist in `EMP` nur über `DEPTNO = 20`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Update-Anomalie**: Vergessene Zeilen erzeugen Widersprüche.
    - **Single Source of Truth**: Jeder Fakt hat genau *einen* Heimatort.
    - **Trennung**: Daten bleiben sauber getrennt von Abfragen (`SELECT`).

</div>

=== "1️⃣ Lernbeispiel"

    | Excel-Liste (alles in 1 Blatt) | Relationale Datenbank (`DEPT` + `EMP`) |
    | :--- | :--- |
    | `'DALLAS'` steht 5× kopiert | `'DALLAS'` steht **1×** in `SCOTT.DEPT` (`deptno = 20`) |
    | Zwei Dateien laufen auseinander | Eine Wahrheit für alle Benutzer gleichzeitig |
    | Daten & Formeln kleben zusammen | Saubere Datenbasis + flexible `SELECT`-Sichten |

=== "2️⃣ Deine Übung (abgewandelt)"

    Nenne **2 konkrete Probleme**, die entstehen, wenn du in einer einzigen Excel-Liste den letzten verbliebenen Mitarbeiter der Abteilung `40 (OPERATIONS)` löschst — und prüfe, wie `SCOTT.DEPT` damit umgeht.

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Schau dir in [`SCOTT.DEPT`](../schemas/scott-tiger.md#dept-4-rows) Abteilung `40` an: Wie viele Mitarbeitende hat sie in `SCOTT.EMP`, und existiert `DEPT 40` trotzdem noch?

    ??? success "Musterlösung & Erklärung"
        1. **Lösch-Anomalie**: In einer flachen Excel-Liste verschwinden mit dem letzten Mitarbeiter auch `DEPTNO 40`, `OPERATIONS` und `BOSTON`. In `SCOTT.DEPT` existiert Abteilung `40` problemlos weiter!
        2. **Redundanz / Inkonsistenz**: Solange mehrere Zeilen denselben Standort führen, entstehen leicht Abweichungen wie `Boston` vs. `BOSTON`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L003" data-label-todo="🧰 Werkzeug L003 prüfen" data-label-done="✅ L003 im Kasten">🧰 Werkzeug L003 prüfen</button>
</div>

### `L004` — Tables, Rows, Columns & Primary Keys

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L004">Studio-Tracker <code>L004</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Database-Objects.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du identifizierst Tables, Rows (Tupel), Columns (Attribute) und Primary Keys anhand von `SCOTT.DEPT`. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    **Table** = Karteikasten je Objektart (`DEPT`). **Row** = eine Karte (Datensatz). **Column** = ein Feld auf der Karte (`dname`). **Primary Key (PK)** = der unverwechselbare Barcode jeder Karte.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **PK-Regel 1**: ==Niemals doppelt== (`UNIQUE`).
    - **PK-Regel 2**: ==Niemals `NULL`== (`NOT NULL`).
    - **Beispiele**: `DEPT.DEPTNO` (`10..40`), `EMP.EMPNO` (`7369..7934`).

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT deptno  -- (1)!
         , dname
         , loc
      FROM scott.dept
    ;
    ```

    1. `DEPTNO` (`10, 20, 30, 40`) ist der **Primary Key** — eindeutig und niemals `NULL`.

=== "2️⃣ Deine Übung (abgewandelt)"

    Prüfe die 14 Zeilen in [`SCOTT/TIGER`](../schemas/scott-tiger.md#emp-14-rows): Alle 14 Namen (`ENAME`) sind dort aktuell verschieden. Warum eignet sich `ENAME` trotzdem **nicht** als Primary Key, und welche Spalte ist stattdessen der PK von `EMP`?

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Denke nicht nur an die heutigen 14 Zeilen, sondern auch an die 15. Einstellung nächste Woche!

    ??? success "Musterlösung & Erklärung"
        Zwei Mitarbeitende können denselben Nachnamen tragen (z. B. ein zweiter `SMITH`). Ein Primary Key muss dauerhaft eindeutig bleiben — deshalb übernimmt die künstliche Nummer **`EMPNO`** diese Rolle.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L004" data-label-todo="🧰 Werkzeug L004 prüfen" data-label-done="✅ L004 im Kasten">🧰 Werkzeug L004 prüfen</button>
</div>

### `L005` — Tables mit Foreign Keys verknüpfen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L005">Studio-Tracker <code>L005</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/constraint.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verstehst, wie ein Foreign Key (FK) zwei Tabellen über einen Primary Key verbindet und ungültige Verweise verhindert. *(Bloom: Verstehen)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Ein **Foreign Key (FK)** ist der sichere Brückenpfeiler zur Nachbartabelle: `EMP.DEPTNO` zeigt auf `DEPT.DEPTNO`. Wie ein Brückenwächter prüft Oracle, ob das Ziel überhaupt existiert (**Referential Integrity**).

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Darf sich wiederholen**: Viele Employees teilen sich `DEPTNO = 20`.
    - **Darf `NULL` sein** (wenn optional, z. B. Kimberely Grant in `HR`).
    - **Ungültiger Verweis** (`DEPTNO = 99`): wird mit `ORA-02291` blockiert.

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename
         , deptno  -- (1)!
      FROM scott.emp
    ;
    ```

    1. Jeder Wert in `EMP.DEPTNO` (`10`, `20`, `30`) muss in `DEPT.DEPTNO` existieren — `99` wäre unmöglich!

=== "2️⃣ Deine Übung (abgewandelt)"

    Schau in [`SCOTT.EMP`](../schemas/scott-tiger.md#emp-14-rows): Welche zweite Spalte in `EMP` ist ebenfalls ein Foreign Key — allerdings auf eine Nummer *innerhalb derselben Tabelle `EMP`* (`EMPNO`)? Und welchen Wert hat `KING` dort?

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Achte auf die vierstelligen Zahlen zwischen `7566` und `7902` in der vierten Spalte von `SCOTT.EMP`.

    ??? success "Musterlösung & Erklärung"
        **`MGR`** (Manager-ID) verweist als Self-FK auf `EMPNO` des Vorgesetzten (z. B. `SMITH` hat `MGR = 7902` → `FORD`). Nur `KING` hat als oberster Chef `MGR = NULL`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L005" data-label-todo="🧰 Werkzeug L005 prüfen" data-label-done="✅ L005 im Kasten">🧰 Werkzeug L005 prüfen</button>
</div>

### `L006` — Entity-Relationship Diagrams (ERDs) lesen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L006">Studio-Tracker <code>L006</code></a>
</div>

**Lernziel**: Du liest Crow's-Foot-Beziehungen (`1:1`, `1:M`, `M:N`) sicher ab. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Ein **ERD** ist der Schaltplan deiner Tabellen. Die Notation **Crow's Foot** (Krähenfuß) zeigt mit drei Symbolen die Kardinalität: `||` (*genau eins*), `o|` (*null oder eins*), `o{` (*null, eins oder viele*).

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Merksatz**: Der kleine Kreis `o` bedeutet immer *„darf auch 0 sein“* (optional).
    - **Dreizack `{`**: bedeutet immer *„viele“* (dort sitzt meist der Foreign Key!).

</div>

```mermaid
erDiagram
    DEPT ||--o{ EMP : "hat Mitarbeiter"
```
*Alt-Text: ER-Diagramm der 1:M-Beziehung zwischen DEPT (genau eins) und EMP (null, eins oder viele).*

=== "1️⃣ Lernbeispiel"

    So liest du das Diagramm über diesem Tab:
    - Links (`DEPT ||`): Jede Zeile in `EMP` gehört zu **genau einem** Department.
    - Rechts (`EMP o{`): Zu einem Department gehören **null, ein oder viele** Employees (z. B. `0` bei `DEPT 40`, `6` bei `DEPT 30`).

=== "2️⃣ Deine Übung (abgewandelt)"

    Schlag das [`HR`-ERD](../schemas/hr-schema.md#entity-relationship-diagram-erd) auf und lies dort die Verbindung `LOCATIONS ||--o{ DEPARTMENTS` ab. Was sagt dir das Symbol `o{` fachlich über Standorte und Abteilungen?

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Schau wieder genau auf die zwei Teile von `o{`: Kreis (`0`) + Krähenfuß (`viele`).

    ??? success "Musterlösung & Erklärung"
        An einer `LOCATION` können **0, 1 oder viele** `DEPARTMENTS` sitzen; umgekehrt liegt jede Abteilung an genau einem Standort. Es darf also Standorte im System geben, an denen aktuell noch gar keine Abteilung angesiedelt ist!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L006" data-label-todo="🧰 Werkzeug L006 prüfen" data-label-done="✅ L006 im Kasten">🧰 Werkzeug L006 prüfen</button>
</div>

### `L007` — ERDs auf `SELECT`-Queries abbilden

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L007">Studio-Tracker <code>L007</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du ordnest Bestandteile eines ERD den passenden Klauseln eines `SELECT`-Statements zu (direktes `1Z0-171`-Prüfungsziel!). *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Das ERD liefert dir direkt das Grundgerüst deines `SELECT`-Befehls:
    - **Entity** (Box) → **Table** (`FROM dept`)
    - **Attribute** (Eintrag in Box) → **Column** (`SELECT dname`)
    - **Relationship** (Linie) → **Join Condition** (`ON ...`)

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    **1Z0-171 Exam Trap**: Eine **Row** ist weder eine Entity noch ein Attribute — eine Row ist eine *konkrete Ausprägung (Instanz)* einer Entity!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT dname  -- (1)!
         , loc
      FROM scott.dept  -- (2)!
    ;
    ```

    1. Attribute des Rechtecks `DEPT` werden zu Spalten hinter `SELECT`.
    2. Die Entity `DEPT` wird zum Tabellennamen hinter `FROM`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Übersetze jetzt die Entity `EMP` aus dem ERD in eine `SELECT`-Query, die alle Mitarbeiternamen (`ename`) und ihre Abteilungsnummern (`deptno`) liefert:
    ```sql
    SELECT XXX
         , XXX
      FROM scott.XXX
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Welche Tabelle im Schema `scott` speichert den Namen `ename` und den Foreign Key `deptno`?

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename
             , deptno
          FROM scott.emp
        ;
        ```
        `EMP` enthält den Foreign Key `DEPTNO`, der auf `DEPT.DEPTNO` zeigt (14 Zeilen).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L007" data-label-todo="🧰 Werkzeug L007 prüfen" data-label-done="✅ L007 im Kasten">🧰 Werkzeug L007 prüfen</button>
</div>

### `L008` — Die vier SQL Statement Families

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Verstehen</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Grundlagen</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L008">Studio-Tracker <code>L008</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `DML`, `DDL`, `DCL` und `TCL` inklusive ihres Commit-Verhaltens. *(Bloom: Verstehen)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    In der Werkstatt gibt es Lese-Werkzeuge (`SELECT`), Änderungs-Werkzeuge (`DML`, mit Rückgängig-Taste `ROLLBACK`), Bau-Werkzeuge (`DDL`) und Schlüssel-Werkzeuge (`DCL`) — die beiden letzten speichern sofort dauerhaft!

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **DML**: `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `MERGE` (kein Auto-Commit)
    - **DDL**: `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` (**Auto-Commit!**)
    - **DCL**: `GRANT`, `REVOKE` (**Auto-Commit!**)
    - **TCL**: `COMMIT`, `ROLLBACK`, `SAVEPOINT`

</div>

```mermaid
flowchart LR
    SQL["SQL Statement-Familien"] --> DQL["DQL: SELECT (Daten lesen)"]
    SQL --> DML["DML: INSERT / UPDATE / DELETE / MERGE"]
    SQL --> DDL["DDL: CREATE / ALTER / DROP / TRUNCATE (Auto-Commit!)"]
    SQL --> TCL["TCL: COMMIT / ROLLBACK / SAVEPOINT"]
    SQL --> DCL["DCL: GRANT / REVOKE (Auto-Commit!)"]
```
*Alt-Text: Übersicht der fünf SQL-Statement-Familien (DQL, DML, DDL, TCL, DCL) inklusive Auto-Commit-Hinweis.*

=== "1️⃣ Lernbeispiel"

    | Befehls-Familie | Typisches Beispiel | Kannst du es mit `ROLLBACK` retten? |
    | :--- | :--- | :---: |
    | **DML** | Zeilen ändern (`UPDATE` / `DELETE`) | ✅ Ja (solange kein `COMMIT` folgte) |
    | **DDL** | Tabellen-Struktur ändern (`CREATE` / `DROP` / `TRUNCATE`) | ❌ Nein (löst implizites `COMMIT` aus) |
    | **DCL** | Rechte vergeben (`GRANT` / `REVOKE`) | ❌ Nein (löst implizites `COMMIT` aus) |

=== "2️⃣ Deine Übung (abgewandelt)"

    Zu welcher Befehlsfamilie gehört `TRUNCATE TABLE`, und warum ist dieser Befehl besonders tückisch, wenn du unmittelbar davor versehentlich ein ungespeichertes `UPDATE` ausgeführt hast?

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Achte auf die zwei Dinge, die bei `DDL` passieren: Nicht nur `TRUNCATE` selbst wird endgültig, sondern auch alles offene davor wird mitbestätigt!

    ??? success "Musterlösung & Erklärung"
        `TRUNCATE TABLE` gehört zur **DDL** (nicht DML wie `DELETE`!). Es löst ein **implizites `COMMIT`** vor und nach dem Befehl aus: Dadurch ist nicht nur die geleerte Tabelle unwiderruflich weg, sondern auch jede noch offene Transaktion davor wird automatisch festgeschrieben.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L008" data-label-todo="🧰 Werkzeug L008 prüfen" data-label-done="✅ L008 im Kasten">🧰 Werkzeug L008 prüfen</button>
</div>

---

## Werkbank 3: Verbindung, Tabellenblick & Fehlerkunde (`L009`–`L012`)

### `L009` — Mit der Lab-Umgebung verbinden

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Variante A / FreeSQL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L009">Studio-Tracker <code>L009</code></a>
  <a href="https://chatelao.github.io/sql-schulung/#labs/freesql/phase-1">FreeSQL Phase 1 ↗</a>
</div>

**Lernziel**: Du verbindest dich erfolgreich mit deiner Oracle-26ai/23ai-Umgebung und führst das Phase-1-Lab-Skript aus. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Werkbank einschalten! Du verbindest deinen SQL-Editor mit einer echten **Oracle AI Database (26ai/23ai)** — lokal/in-house (**Variante A**) oder direkt im Browser (**Variante B**).

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Variante A**: SQL Developer / VS Code / `sqlcl` auf `FREEPDB1` ([Setup](../getting-started/variant-a-inhouse.md))
    - **Variante B**: [freesql.com](https://freesql.com/) oder Direktlink oben
    - **Ausführen**: In SQL Developer/VS Code mit ++ctrl+enter++ (oder ++f9++).

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT COUNT(*)
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: `4`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Führe in deiner gewählten Umgebung den Smoke-Test auf **`scott.emp`** aus (ersetze `XXX` durch `emp`) und drücke ++ctrl+enter++. Welche Zahl muss erscheinen?
    ```sql
    SELECT COUNT(*)
      FROM scott.XXX
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Falls `ORA-00942` erscheint, prüfe kurz, ob du `scott.` vor `emp` geschrieben hast oder im richtigen Schema angemeldet bist.

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT COUNT(*)
          FROM scott.emp
        ;
        ```
        Erwartete Ausgabe: **`14`**. Sobald `14` erscheint, ist deine komplette Phase-1-Werkstatt einsatzbereit!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L009" data-label-todo="🧰 Werkzeug L009 prüfen" data-label-done="✅ L009 im Kasten">🧰 Werkzeug L009 prüfen</button>
</div>

### `L010a` — Den Tabellen-Bauplan röntgen (`DESCRIBE`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqpug/DESCRIBE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du inspizierst Spaltennamen, Nullability und Datentypen einer Tabelle mit `DESCRIBE`. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `DESCRIBE` (kurz `DESC`) röntgt ausschließlich das **Gerüst** einer Tabelle (*Spaltennamen + Datentypen*) — völlig unabhängig davon, ob 0 oder 1 Million Zeilen darin stehen.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - `DESCRIBE` ist ein **Client-Befehl** (funktioniert in SQL*Plus, SQLcl, SQL Developer und FreeSQL).
    - Zeigt Spaltenname, `NOT NULL` und Datentyp (`NUMBER`, `VARCHAR2`, `DATE`).

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    DESCRIBE scott.dept;
    ```
    **Erwartete Ausgabe**: 3 Spalten (`DEPTNO`, `DNAME`, `LOC`).

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Röntge jetzt den Bauplan von **`SCOTT.EMP`** (ersetze `XXX` durch `emp`). Wie viele Spalten besitzt `SCOTT.EMP`?
    ```sql
    DESCRIBE scott.XXX;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Zähle die Zeilen im `DESCRIBE`-Output — jede Zeile steht für genau eine Spalte.

    ??? success "Musterlösung & Erklärung"
        ```sql
        DESCRIBE scott.emp;
        ```
        `SCOTT.EMP` besitzt **`8` Spalten** (`EMPNO`, `ENAME`, `JOB`, `MGR`, `HIREDATE`, `SAL`, `COMM`, `DEPTNO`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010a" data-label-todo="🧰 Werkzeug L010a prüfen" data-label-done="✅ L010a im Kasten">🧰 Werkzeug L010a prüfen</button>
</div>

### `L010b` — Alle Zeilen und Spalten abrufen (`SELECT *`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L010">Studio-Tracker <code>L010</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SELECT.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du fragst alle Zeilen und alle Spalten einer Tabelle mit `SELECT *` ab. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `SELECT *` legt alle vorhandenen Datenzeilen mit sämtlichen Spalten auf einmal auf deine Werkbank — perfekt für einen schnellen Überblick auf kleinen Tabellen wie `SCOTT`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - Der Stern `*` bedeutet **„alle Spalten in definierter Reihenfolge“**.
    - Bei riesigen Produktionstabellen lieber mit `FETCH FIRST` kombinieren!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT *
      FROM scott.dept
    ;
    ```
    **Erwartete Ausgabe**: **4 Zeilen** (`10 ACCOUNTING`, `20 RESEARCH`, `30 SALES`, `40 OPERATIONS`).

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Lege jetzt alle Zeilen von **`SCOTT.EMP`** auf die Werkbank (ersetze `XXX` durch `emp`). Wie viele Zeilen erscheinen?
    ```sql
    SELECT *
      FROM scott.XXX
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Schau unten in der Statuszeile deines Result-Grids auf die Zeilenzahl!

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT *
          FROM scott.emp
        ;
        ```
        Liefert **`14` Zeilen** mit je 8 Spalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L010b" data-label-todo="🧰 Werkzeug L010b prüfen" data-label-done="✅ L010b im Kasten">🧰 Werkzeug L010b prüfen</button>
</div>

### `L011` — `ORA-`-Fehlermeldungen gelassen lesen

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Debugging</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L011">Studio-Tracker <code>L011</code></a>
  <a href="../../cheatsheets/ora-errors/">ORA-Lexikon</a>
</div>

**Lernziel**: Du erkennst die häufigsten Einsteiger-Fehler `ORA-00942` und `ORA-00904` und behebst sie gezielt. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Eine `ORA-`-Meldung ist kein Tadel, sondern ein genauer Fehlerfinder: Sie nennt dir Nummer und oft sogar genau das falsch geschriebene Wort in Großbuchstaben.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **`ORA-00942`**: Tabelle/View unbekannt (Tippfehler, fehlendes `scott.` oder fehlendes Recht)
    - **`ORA-00904`**: Spaltenname ungültig (`"SPALTE": invalid identifier`)

</div>

=== "1️⃣ Lernbeispiel"

    Probiere zuerst den Tabellenfehler (`ORA-00942`):
    ```sql
    SELECT *
      FROM scott.salgradee
    ;
    ```
    Und im zweiten Schritt den Spaltenfehler (`ORA-00904`):
    ```sql
    SELECT losall
      FROM scott.salgrade
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Repariere die beiden Fehler in der folgenden Abfrage auf `scott.dept`, sodass alle Abteilungsnamen (`dname`) sauber erscheinen:
    ```sql
    SELECT XXX
      FROM scott.XXX
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Tabellenname ist `dept`, die Spalte für den Abteilungsnamen heißt `dname`.

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT dname
          FROM scott.dept
        ;
        ```
        `ORA-00942` = Tabellenname/Schema falsch; `ORA-00904` = Spaltenname falsch.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L011" data-label-todo="🧰 Werkzeug L011 prüfen" data-label-done="✅ L011 im Kasten">🧰 Werkzeug L011 prüfen</button>
</div>

### `L012` — Einstieg in das `HR`-Schema

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L012">Studio-Tracker <code>L012</code></a>
</div>

**Lernziel**: Du skalierst von `SCOTT` auf das größere `HR`-Schema und begrenzt erste Ausgaben. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Nach dem 14-Personen-Team in `SCOTT` wechseln wir ins realistischere `HR`-Schema (107 Employees, 27 Departments). Mit `FETCH FIRST N ROWS ONLY` holst du dir erst eine kleine Stichprobe auf die Werkbank.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **`FETCH FIRST 5 ROWS ONLY`**: Standard-SQL-Begrenzung ab Oracle 12c.
    - **Falle**: Ohne `ORDER BY` (Phase 2) ist die Zeilenreihenfolge nicht garantiert!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT employee_id
         , first_name
         , last_name
         , salary
      FROM hr.employees
     FETCH FIRST 5 ROWS ONLY  -- (1)!
    ;
    ```

    1. Schneidet nach 5 Zeilen ab — super für einen schnellen Blick in neue Tabellen.

    **Erwartete Ausgabe**: `100 Steven King 24000`, `101 Neena Kochhar 17000`, `102 Lex De Haan 17000`, `103 Alexander Hunold 9000`, `104 Bruce Ernst 6000`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Finde heraus, wie viele Abteilungen in **`HR.DEPARTMENTS`** gespeichert sind (ersetze `XXX` durch `departments`):
    ```sql
    SELECT *
      FROM hr.XXX
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Mit `SELECT * FROM hr.departments;` siehst du alle Zeilen im Grid (oder nutze `FETCH FIRST 4 ROWS ONLY` für eine kurze Vorschau).

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT *
          FROM hr.departments
        ;
        ```
        Liefert genau **27 Zeilen**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L012" data-label-todo="🧰 Werkzeug L012 prüfen" data-label-done="✅ L012 im Kasten">🧰 Werkzeug L012 prüfen</button>
</div>

---

## Werkbank 4: Spalten, Rechnen & `NULL` (`L013`–`L016b`)

### `L013` — Bestimmte Spalten auswählen (Projection)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L013">Studio-Tracker <code>L013</code></a>
</div>

**Lernziel**: Du wählst gezielt benötigte Spalten aus statt `SELECT *` zu verwenden. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    **Projection** heißt: Du ziehst genau die Spalten auf deinen Arbeitsplatz, die du für deine Frage wirklich brauchst — der Rest bleibt ordentlich in der Tabelle.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **6-Char-River-Stil**: Jede weitere Spalte mit `, ` linksbündig darunter — super lesbar!
    - **Falle**: Kein Komma nach der *letzten* Spalte vor `FROM` (`ORA-00936`)!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT empno
         , ename
         , job
         , sal
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe**: 14 Zeilen, aber nur noch **4 statt 8 Spalten**.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Wähle aus **`HR.JOBS`** gezielt nur `job_id`, `job_title` und `max_salary` aus (19 Zeilen):
    ```sql
    SELECT XXX
         , XXX
         , XXX
      FROM hr.jobs
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Achte auf die exakte Schreibweise mit Unterstrich (`job_id`, `job_title`, `max_salary`).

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
  <button type="button" class="p1-check-btn" data-lesson="L013" data-label-todo="🧰 Werkzeug L013 prüfen" data-label-done="✅ L013 im Kasten">🧰 Werkzeug L013 prüfen</button>
</div>

### `L014` — Arithmetische Ausdrücke (`+`, `-`, `*`, `/`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L014">Studio-Tracker <code>L014</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Arithmetic-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du berechnest abgeleitete Werte direkt in der `SELECT`-Liste, ohne die Tabelle zu verändern. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Jede Spalte im `SELECT` kann rechnen: `sal * 12`, `max_salary - min_salary` oder `sal * 1.05`. Die zugrundeliegende Tabelle bleibt dabei zu **100 % unverändert** (reine Lesesicht).

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Erlaubte Operatoren**: `+`, `-`, `*`, `/`.
    - **Bonus-Tipp**: Immer gleich einen klaren `AS`-Namen vergeben, sonst heißt die Spalte `SAL*12`.

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename
         , sal
         , sal * 12 AS annual_sal
         , sal * 12 + 500 AS with_bonus
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe** (Auszug): `SMITH | 800 | 9600 | 10100`, `KING | 5000 | 60000 | 60500`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Berechne für jeden Mitarbeiter in `scott.emp` das Jahresgehalt (`sal * 12`) plus einen einmaligen Bonus von `500` unter dem Alias `jahrespaket`:
    ```sql
    SELECT ename
         , sal * XXX + XXX AS jahrespaket
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Multiplikation steht links vom `+` (`12`), der Einmalbonus rechts (`500`).

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename
             , sal * 12 + 500 AS jahrespaket
          FROM scott.emp
        ;
        ```
        Multiplikation hat Vorrang vor Addition (`14 Zeilen`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L014" data-label-todo="🧰 Werkzeug L014 prüfen" data-label-done="✅ L014 im Kasten">🧰 Werkzeug L014 prüfen</button>
</div>

### `L015` — Operator Precedence (Punkt vor Strich)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L015">Studio-Tracker <code>L015</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/About-SQL-Operators.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du wendest Oracles Auswertungsreihenfolge (`*`, `/` vor `+`, `-`) und Klammern korrekt an. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Oracle hält sich streng an *Punkt vor Strich*: `*` und `/` binden stärker als `+` und `-`. Willst du zuerst addieren (etwa bei einer monatlichen Gehaltserhöhung), brauchst du zwingend runde Klammern `( ... )`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Reihenfolge**: `()` zuerst → `*`, `/` von links nach rechts → `+`, `-` von links nach rechts.
    - **Best Practice**: Lieber einmal zu viel klammern als eine Zahl falsch berechnen!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename
         , sal + 100 * 12 AS mit_einmalbonus   -- 100 * 12 = 1200 zuerst!
         , (sal + 100) * 12 AS mit_monatsplus  -- Klammer zuerst!
      FROM scott.emp
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Sage für **`SMITH`** (`sal = 800`) die Ergebnisse für `+ 200` voraus und setze dann `200` für beide `XXX` ein:
    ```sql
    SELECT ename
         , sal + XXX * 12 AS ohne_klammern
         , (sal + XXX) * 12 AS mit_klammern
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Rechne bei `ohne_klammern` zuerst `200 * 12`, und bei `mit_klammern` zuerst `800 + 200`.

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename
             , sal + 200 * 12 AS ohne_klammern
             , (sal + 200) * 12 AS mit_klammern
          FROM scott.emp
        ;
        ```
        Bei `SMITH`: `3200` (ohne Klammern) vs. `12000` (mit Klammern).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L015" data-label-todo="🧰 Werkzeug L015 prüfen" data-label-done="✅ L015 im Kasten">🧰 Werkzeug L015 prüfen</button>
</div>

### `L016a` — Die goldene Regel für `NULL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT → HR</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Nulls.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du unterscheidest `NULL` (unbekannt/leer) sauber von `0` und weißt, warum Arithmetik mit `NULL` immer `NULL` ergibt. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `NULL` bedeutet **unbekannt / nicht vorhanden** — nicht `0` und nicht Leerzeichen! Addierst du `800 + unbekannt`, ist das Resultat zwingend ebenfalls `unbekannt (NULL)`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **1Z0-171 Exam Trap**: `+`, `-`, `*`, `/` mit `NULL` → immer `NULL`!
    - **Kontrast `TURNER`**: Hat `comm = 0` → `1500 + 0 = 1500`!

</div>

```mermaid
flowchart LR
    V["comm-Wert"] -->|NULL bei SMITH| R1["sal + comm = NULL"]
    V -->|0 bei TURNER| R2["sal + comm = 1500"]
    V -->|300 bei ALLEN| R3["sal + comm = 1900"]
```
*Alt-Text: Entscheidungspfad für sal + comm bei NULL (SMITH), 0 (TURNER) und 300 (ALLEN).*

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename
         , sal
         , comm
         , sal + comm AS total_pay
      FROM scott.emp
    ;
    ```
    **Erwartete Ausgabe**: `SMITH (800 + NULL -> NULL)`, `ALLEN (1600 + 300 -> 1900)`, `TURNER (1500 + 0 -> 1500)`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Teste dasselbe Phänomen in `hr.employees`: Ersetze `XXX` durch `commission_pct` und prüfe, weshalb die Spalte `gesamt_test` bei Nicht-Vertriebsmitarbeitenden leer (`NULL`) bleibt:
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

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Sobald `commission_pct` gleich `NULL` ist, zieht `salary * NULL` den gesamten Plus-Ausdruck auf `NULL`!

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
        Alle 10 gezeigten Zeilen haben `commission_pct = NULL` und liefern daher `gesamt_test = NULL`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016a" data-label-todo="🧰 Werkzeug L016a prüfen" data-label-done="✅ L016a im Kasten">🧰 Werkzeug L016a prüfen</button>
</div>

### `L016b` — `NULL` sicher ersetzen mit `NVL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L016">Studio-Tracker <code>L016</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/NVL.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verwendest `NVL(spalte, ersatzwert)`, um `NULL` vor arithmetischen Rechnungen durch `0` zu ersetzen. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `NVL(comm, 0)` wirkt wie ein Schutzschild um einzelne unsichere Spalten: Ist `comm` leer (`NULL`), springt automatisch `0` ein — alle anderen Werte bleiben unverändert.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Goldene Regel**: Immer nur die einzelne Spalte schützen (`sal + NVL(comm, 0)`), niemals `NVL(sal + comm, 0)`!
    - Letzteres würde `800 + NULL` erst zu `NULL` machen und dann in `0` umwandeln!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename
         , comm
         , NVL(comm, 0) AS comm_sicher
      FROM scott.emp
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Repariere die Gehaltsberechnung in `scott.emp` mit `NVL`, sodass jedes `NULL` in `comm` als `0` gezählt wird:
    ```sql
    SELECT ename
         , sal
         , comm
         , sal + XXX(comm, 0) AS gesamt
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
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
        Ohne `NVL` liefert `sal + comm` für **10 von 14** Mitarbeitenden `NULL`!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L016b" data-label-todo="🧰 Werkzeug L016b prüfen" data-label-done="✅ L016b im Kasten">🧰 Werkzeug L016b prüfen</button>
</div>

---

## Werkbank 5: Aliase, Texte, `DISTINCT` & `DUAL` (`L017a`–`L020b`)

### `L017a` — Column Aliases mit `AS`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du benennst Ausgabespalten mit `AS` lesbar um und kennst die automatische Großschreibung. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Mit `AS spaltenname` klebst du ein lesbares Etikett auf berechnete oder kryptische Spalten — so steht im Bericht `ANNUAL_SAL` statt `SAL*12`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Ohne Anführungszeichen**: Oracle macht automatisch `GROSSBUCHSTABEN`.
    - **Keine Leerzeichen erlaubt** ohne doppelte Anführungszeichen!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename AS employee_name  -- (1)!
         , sal * 12 AS annual_sal
      FROM scott.emp
    ;
    ```

    1. Wird im Ergebnis automatisch als `EMPLOYEE_NAME` in Großbuchstaben ausgegeben.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Vergib in `scott.emp` für `ename` den Alias `mitarbeiter` und für `sal * 12` den Alias `jahres_gehalt`:
    ```sql
    SELECT ename AS XXX
         , sal * 12 AS XXX
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Ohne Leerzeichen genügen einfache Bezeichner mit Unterstrich hinter `AS`.

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename AS mitarbeiter
             , sal * 12 AS jahres_gehalt
          FROM scott.emp
        ;
        ```
        Erscheint in der Kopfzeile als `MITARBEITER` und `JAHRES_GEHALT`.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017a" data-label-todo="🧰 Werkzeug L017a prüfen" data-label-done="✅ L017a im Kasten">🧰 Werkzeug L017a prüfen</button>
</div>

### `L017b` — Leerzeichen & Schreibweise mit `"Double Quotes"`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Analysieren</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L017">Studio-Tracker <code>L017</code></a>
</div>

**Lernziel**: Du verwendest doppelte Anführungszeichen (`"..."`) für Aliase mit Leerzeichen oder exakter Groß-/Kleinschreibung. *(Bloom: Analysieren)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Möchtest du schöne Kopfzeilen wie `"Annual Salary"` mit Leerzeichen und Kleinbuchstaben, packst du den Alias in **`"Double Quotes"`**.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Exam Trap**: `'Single Quotes'` als Alias werfen sofort `ORA-00923`!
    - **Merksatz**: Single Quotes = Textwerte (`'SMITH'`), Double Quotes = Namen (`"Annual Salary"`).

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename AS "Employee Name"  -- (1)!
         , sal * 12 AS "Annual Salary"
      FROM scott.emp
    ;
    ```

    1. Behält Leerzeichen und Groß-/Kleinschreibung exakt als `Employee Name` und `Annual Salary`.

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Vergib für `sal * 12` exakt den deutschen Spaltentitel `"Jahres Gehalt"`:
    ```sql
    SELECT ename AS "Mitarbeiter"
         , sal * 12 AS "XXX"
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Doppelte Anführungszeichen bleiben rund um `Jahres Gehalt` stehen!

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename AS "Mitarbeiter"
             , sal * 12 AS "Jahres Gehalt"
          FROM scott.emp
        ;
        ```
        Sowohl die Groß-/Kleinschreibung als auch das Leerzeichen bleiben exakt erhalten.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L017b" data-label-todo="🧰 Werkzeug L017b prüfen" data-label-done="✅ L017b im Kasten">🧰 Werkzeug L017b prüfen</button>
</div>

### `L018a` — Concatenation (`||`) & Textliterale

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Concatenation-Operator.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verkettest Spalten mit Textliteralen über `||` und kennst das Verhalten von `||` bei `NULL`. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `||` schweißt Spalten und eigene Textstücke (`'...'`) nahtlos zu einem ganzen Satz zusammen.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Besonderheit bei `NULL`**: Anders als `+` ignoriert `||` ein `NULL` einfach wie `''`!
    - **Textliterale**: Immer in `'Single Quotes'` einschließen.

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT ename || ' works as a ' || job AS summary
      FROM scott.emp
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Setze `NULL` für `XXX` ein und vergleiche das Ergebnis bewusst mit `sal + comm` aus `L016a`:
    ```sql
    SELECT 'Hello ' || XXX || 'World' AS greeting
      FROM dual
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Bei `||` schluckt ein `NULL` den Rest des Strings in Oracle *nicht* — anders als bei `+` in der Arithmetik!

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT 'Hello ' || NULL || 'World' AS greeting
          FROM dual
        ;
        ```
        Ergebnis: **`'Hello World'`**. Oracle behandelt `NULL` beim Concatenation-Operator `||` wie einen leeren String (`''`).

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018a" data-label-todo="🧰 Werkzeug L018a prüfen" data-label-done="✅ L018a im Kasten">🧰 Werkzeug L018a prüfen</button>
</div>

### `L018b` — Alternative Quote Operator (`q'[...]'`)

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L018">Studio-Tracker <code>L018</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Literals.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du verwendest `q'[...]'`, um Apostrophe sicher in Textliteralen zu schreiben. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    Steckt ein Apostroph im Text (`Department's`), schützt `q'[...]'` die inneren Hochkommas elegant, ohne dass du jedes Apostroph verdoppeln musst.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Freie Begrenzer**: Statt `[...]` gehen auch `(...)`, `{...}` oder `!...!`.
    - **Falle**: Öffnende und schließende Klammer müssen zusammenpassen (`q'[...]'`).

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT q'[Department's Name: ]' || dname AS label
      FROM scott.dept
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Erzeuge mit `q'[...]'` für alle 14 Mitarbeitenden in `scott.emp` den Text `Employee's Name: SMITH` (ersetze `XXX` durch `ename`):
    ```sql
    SELECT q'[Employee's Name: ]' || XXX AS emp_label
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Welche Spalte in `scott.emp` hält den Namen des Mitarbeitenden?

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT q'[Employee's Name: ]' || ename AS emp_label
          FROM scott.emp
        ;
        ```
        Liefert 14 sauber formatierte Zeilen inklusive Apostroph!

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L018b" data-label-todo="🧰 Werkzeug L018b prüfen" data-label-done="✅ L018b im Kasten">🧰 Werkzeug L018b prüfen</button>
</div>

### `L019` — Duplikate entfernen mit `DISTINCT`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Erinnern</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L019">Studio-Tracker <code>L019</code></a>
</div>

**Lernziel**: Du entfernst doppelte Ergebniszeilen und kennst die Syntaxregeln von `DISTINCT`. *(Bloom: Erinnern)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `DISTINCT` ist der Duplikat-Filter hinter `SELECT`: Aus 14 Mitarbeiterzeilen werden z. B. genau die 3 wirklich belegten Abteilungsnummern (`10`, `20`, `30`).

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Exam Trap**: `DISTINCT` steht **genau 1× direkt nach `SELECT`** und gilt für **alle** aufgezählten Spalten zusammen!
    - `SELECT DISTINCT a, DISTINCT b` wirft `ORA-00936`!

</div>

=== "1️⃣ Lernbeispiel"

    Beispiel 1 (1 Spalte → 3 Zeilen `10, 20, 30`):
    ```sql
    SELECT DISTINCT deptno
      FROM scott.emp
    ;
    ```
    Beispiel 2 (2 Spalten → 9 eindeutige Paare):
    ```sql
    SELECT DISTINCT deptno
         , job
      FROM scott.emp
    ;
    ```

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Gib jede eindeutige Kombination aus `deptno` und `job` in `scott.emp` genau einmal und aufsteigend sortiert aus:
    ```sql
    SELECT XXX deptno
         , job
      FROM scott.emp
     ORDER BY deptno
         , job
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Welches eine Schlüsselwort direkt hinter `SELECT` entfernt alle doppelten Zeilenkombinationen?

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
  <button type="button" class="p1-check-btn" data-lesson="L019" data-label-todo="🧰 Werkzeug L019 prüfen" data-label-done="✅ L019 im Kasten">🧰 Werkzeug L019 prüfen</button>
</div>

### `L020a` — Einmalige Berechnungen mit `DUAL`

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Selecting-from-the-DUAL-Table.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du nutzt `DUAL` für einmalige Berechnungen unabhängig von Benutzertabellen. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `DUAL` ist die kleinste Standard-Tabelle in Oracle (genau 1 Zeile, 1 Spalte `DUMMY = 'X'`) — perfekt, um einmalig einen Rechenausdruck auszuführen.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **26ai/23ai**: `SELECT 24 * 60;` ohne `FROM` funktioniert jetzt auch, im `1Z0-171`-Examen gilt aber weiter `FROM dual` als Referenzstandard!

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT 24 * 60 AS mins_per_day
      FROM dual
    ;
    ```
    **Erwartete Ausgabe**: Genau **1 Zeile** (`1440`).

=== "2️⃣ Deine Übung (abgewandelt — Ersetze `XXX`)"

    Berechne mithilfe von `DUAL`, wie viele Stunden eine Woche (`7 * 24`) hat (ersetze `XXX` durch `7`):
    ```sql
    SELECT XXX * 24 AS stunden_pro_woche
      FROM dual
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Eine Woche hat `7` Tage à `24` Stunden.

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT 7 * 24 AS stunden_pro_woche
          FROM dual
        ;
        ```
        Erwartete Ausgabe: `168` in genau **1 Zeile**.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020a" data-label-todo="🧰 Werkzeug L020a prüfen" data-label-done="✅ L020a im Kasten">🧰 Werkzeug L020a prüfen</button>
</div>

### `L020b` — Aktuelles Datum mit `SYSDATE` & Phase-1-Review

<div class="p1-meta">
  <span class="p1-meta-pill">Bloom: Anwenden</span>
  <span class="p1-meta-pill--muted p1-meta-pill">Schema: DUAL & SCOTT</span>
  <a href="https://chatelao.github.io/sql-schulung/#curriculum/L020">Studio-Tracker <code>L020</code></a>
  <a href="https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/SYSDATE.html">Oracle 26ai Ref ↗</a>
</div>

**Lernziel**: Du rufst mit `SYSDATE` das aktuelle Datenbankdatum ab und prüfst deinen Phase-1-Wissensstand. *(Bloom: Anwenden)*

<div class="grid cards" markdown>

-   💡 **Kernidee & Alltagsbild**

    ---

    `SYSDATE` liefert dir ohne Klammern direkt das aktuelle Datum (samt Uhrzeit) vom Datenbankserver — ideal kombiniert mit `FROM dual`.

-   🔍 **Auf einen Blick & Stolperfalle**

    ---

    - **Syntax**: `SYSDATE` hat **keine** leeren Klammern `()`!
    - **Abschluss**: Kombiniere in der Übung `||` und `"Double Quotes"` auf `SCOTT.EMP`.

</div>

=== "1️⃣ Lernbeispiel"

    ```sql
    SELECT SYSDATE AS heute
      FROM dual
    ;
    ```

=== "2️⃣ Deine Übung (Phase-1-Abschluss — Ersetze `XXX`)"

    Schreibe eine Query auf `SCOTT.EMP`, die für alle 14 Mitarbeitenden den Satz `SMITH (CLERK) earns 800 per month` in einer Spalte `"Employee Summary"` ausgibt (ersetze beide `XXX` durch `job` und `sal`):
    ```sql
    SELECT ename || ' (' || XXX || ') earns ' || XXX || ' per month' AS "Employee Summary"
      FROM scott.emp
    ;
    ```

=== "3️⃣ Tipp & Lösung"

    ??? tip "Werkstatt-Tipp"
        Zwischen `' ('` und `') earns '` steht die Berufsbezeichnung (`job`), danach folgt das Monatsgehalt (`sal`).

    ??? success "Musterlösung & Erklärung"
        ```sql
        SELECT ename || ' (' || job || ') earns ' || sal || ' per month' AS "Employee Summary"
          FROM scott.emp
        ;
        ```
        Stark gemacht! Wiederhole als Nächstes die [Flashcards D1](https://chatelao.github.io/sql-schulung/#flashcards/D1) und starte in Phase 2.

<div class="p1-action-row">
  <button type="button" class="p1-check-btn" data-lesson="L020b" data-label-todo="🧰 Werkzeug L020b prüfen" data-label-done="✅ Werkzeugkasten komplett!">🧰 Werkzeug L020b prüfen</button>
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
  <a href="../phase-01b/" class="is-active">1b 🛠️ Werkstatt</a>
  <a href="../phase-01c/">1c 🎮 Questbook</a>
  <a href="../phase-01d/">1d 🧠 Predict–Aha</a>
  <a href="../phase-01e/">1e 🔍 Detektei</a>
</div>
