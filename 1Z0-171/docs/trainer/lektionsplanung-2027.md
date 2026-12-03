# Lektionsplanung 2027 — Hybride SQL-Schulung (Donnerstag, 08:00 Uhr)

Dieses Dokument enthält die vollständige **Jahres- und Lektionsplanung 2027** für die firmeninterne **Hybrid-Schulung** (3 Teilnehmende vor Ort + 3 via Microsoft Teams, jeweils **Donnerstag, 08:00–09:30 Uhr**). Es baut direkt auf dem Abschluss von **Phase 1–2 (`L001–L042`)** und dem **Checkpoint `CP-1`** auf und führt die Klasse strukturiert bis zur **`1Z0-171`-Prüfungsreife (`CP-5`)**.

---

## 1. Ausgangslage: Diagnose nach `CP-1` (35–50 Punkte)

Laut Curriculum liegt der erwartete Zielkorridor nach Phase 1–2 bei **30–40 %** ([Checkpoint-Leitfaden](../checkpoints/benchmark-guide.md)). Mit einem Klassenresultat von **35–50 Punkten (%) im `CP-1`** startet die Gruppe **voll im Plan bis leicht über dem Erwartungswert**.

| Bereich | Einschätzung bei 35–50 Punkten im `CP-1` | Konsequenz für den Unterricht 2027 |
| :--- | :--- | :--- |
| **Gesicherte Basis (`L001–L042`)** | Relationale Grundlagen, `SELECT`-Projektionen, grundlegende `WHERE`-Filter, `ORDER BY` und erste Abfragen auf `SCOTT`/`HR` sitzen. | Direkter Einstieg in **Phase 3 (`L043`: Single-Row Functions)** ab dem 1. Termin 2027 nach kurzem `CP-1`-Debrief. |
| **Essentielle Stolpersteine** | Typische Fehlerquellen aus Phase 1–2 sind noch fragil: 3-wertige `NULL`-Logik (`sal + comm`, `= NULL`), `AND`/`OR`-Präzedenz, Ausführungsreihenfolge (`WHERE` vs. `ORDER BY`), `FETCH FIRST ... WITH TIES` sowie `&`/`&&`-Variablen. | **Jede Lektion beginnt mit 15 Min. gezielter Wiederholung** essentieller Kernthemen (Retrieval Practice & Exam Traps). |
| **Heterogenität (35 vs. 50 Pkt.)** | Teilnehmende Richtung 45–50 Pkt. bringen oft intuitives Excel-/Daten-Vorwissen für einfache Funktionen oder Joins mit; bei 35–40 Pkt. braucht Syntax noch bewusste Routine. | **Gemischte Hybrid-Paare** (3 Breakout-Rooms à 1 Vor-Ort + 1 Remote) mit gezielter Leistungsdurchmischung und Driver-/Navigator-Wechsel. |

> [!IMPORTANT]
> **Datenschutz-Grundsatz:** `CP-1`- bis `CP-5`-Scores bleiben formative Standortbestimmungen. Die Klassen-Einordnung (35–50 Punkte) dient ausschliesslich der anonymisierten Unterrichtssteuerung — keine Weitergabe individueller Resultate an Vorgesetzte (vgl. [Trainer-Leitfaden](index.md#2-datenschutz-bewertung-gegenuber-dem-arbeitgeber-e4)).

---

## 2. Format & Standard-Ablauf jeder Donnerstags-Lektion (08:00–09:30 Uhr)

Jeder Termin ist als **90-Minuten-Hybrid-Doppelblock** angelegt (Flipped-Classroom-Takt: **90 Min. gemeinsame Hybrid-Zeit + ca. 2–3 Std. Selbststudium pro Woche**). Jede Lektion verbindet zwingend **Wiederholung essentieller Themen** mit **neuen Inhalten**:

| Zeit | Dauer | Phase | Aktivität (Vor Ort + Teams) |
| :-: | :-: | :--- | :--- |
| **08:00–08:15** | 15 Min. | **1. Wiederholung essentieller Themen** | Teams-Poll (2 Flashcards / 1 „Human Compiler“-Snippet) zu früheren Phasen & Top Exam Traps. Auflösung im Plenum (*Remote first*). |
| **08:15–08:30** | 15 Min. | **2. Neues Thema: Konzept-Input** | Fokussierter Input anhand Handbuch + **Teams Whiteboard** (max. 15 Min. am Stück, keine physische Wandtafel). |
| **08:30–08:45** | 15 Min. | **3. Guided Live-Coding & Predict** | Lehrperson codet live in `PDB_TRAINING` / FreeSQL (≥ 16 pt). Vor jedem `Run`: Chat-Prognose aller 6 Teilnehmenden (*„Wie viele Zeilen / welcher ORA-Fehler?“*). |
| **08:45–08:55** | 10 Min. | **Bildschirmpause** | Echte Pause: Kameras & Mikros aus, aufstehen. |
| **08:55–09:20** | 25 Min. | **4. Hybrid-Paararbeit (3 Breakouts)** | 3 gemischte Paare lösen je 1 Wiederholungs-Transfer + 1 neue Praxisaufgabe. Rollenwechsel **Driver / Navigator** nach 12 Min. |
| **09:20–09:30** | 10 Min. | **5. Blitzlicht, Exam Trap & Auftrag** | Je 1 Erkenntnis pro Paar (*Remote first*), 1 Exam Trap ins Cheat Sheet, klarer Selbststudium-Auftrag bis nächsten Donnerstag. |

*Bei Checkpoint-Terminen (`T08`, `T17`, `T26`, `T35`) gilt der 90-Minuten-Benchmark-Ablauf: 08:00–08:45 Assessment im Interactive Studio, 08:45–08:55 Pause, 08:55–09:30 Delta-Review & Reflexionslog.*

---

## 3. Kalenderbasis 2027 & ausgeschlossene Termine

Das Jahr **2027** umfasst **52 Donnerstage**. Nach Abzug der Sperrfrist **21.12.–08.01.**, aller **Berner Schulferienwochen 2027** (Stadt/Kanton Bern nach DIN-Kalenderwochen) sowie des kantonalen Feiertags **Auffahrt** verbleiben exakt **36 aktive Schulungstage** (`T01` bis `T36`).

> [!NOTE]
> **Besonderheit 2027 im Kanton Bern:** Weil das Vorjahr 2026 53 Kalenderwochen hatte, dauern die **Berner Sommerferien 2027 sechs Wochen** (KW 27–32, Fr Mittag 02.07.2027 bis So 15.08.2027). Der Donnerstag **01.07.2027** liegt in **KW 26** und findet regulär als Sommer-Abschluss statt.

### Übersicht der 16 ausgeschlossenen Donnerstage 2027

| Datum | KW | Ausschlussgrund |
| :---: | :-: | :--- |
| **07.01.2027** | KW 01 | Sperrfrist 21.12.–08.01. & Berner Winterferien (KW 01) |
| **11.02.2027** | KW 06 | Berner Februar-Ferienwoche / Sportferien (KW 06) |
| **15.04.2027** | KW 15 | Berner Frühlingsferien, Woche 1 (KW 15) |
| **22.04.2027** | KW 16 | Berner Frühlingsferien, Woche 2 (KW 16) |
| **06.05.2027** | KW 18 | **Auffahrt** (gesetzlicher Feiertag Kanton Bern) |
| **08.07.2027** | KW 27 | Berner Sommerferien, Woche 1 (KW 27) |
| **15.07.2027** | KW 28 | Berner Sommerferien, Woche 2 (KW 28) |
| **22.07.2027** | KW 29 | Berner Sommerferien, Woche 3 (KW 29) |
| **29.07.2027** | KW 30 | Berner Sommerferien, Woche 4 (KW 30) |
| **05.08.2027** | KW 31 | Berner Sommerferien, Woche 5 (KW 31) |
| **12.08.2027** | KW 32 | Berner Sommerferien, Woche 6 (KW 32) |
| **30.09.2027** | KW 39 | Berner Herbstferien, Woche 1 (KW 39) |
| **07.10.2027** | KW 40 | Berner Herbstferien, Woche 2 (KW 40) |
| **14.10.2027** | KW 41 | Berner Herbstferien, Woche 3 (KW 41) |
| **23.12.2027** | KW 51 | Sperrfrist 21.12.–08.01. |
| **30.12.2027** | KW 52 | Sperrfrist 21.12.–08.01. & Berner Winterferien (KW 52) |

---

## 4. Jahres-Roadmap & Meilensteine 2027

```mermaid
flowchart LR
    CP1["CP-1 abgeschlossen\n35–50 Pkt. (Ende 2026)"] --> B1["Block 1 (4 Termine)\n14.01.–04.02.\nPhase 3: Functions"]
    B1 --> B2["Block 2 (8 Termine)\n18.02.–08.04.\nPhase 3–5 + CP-2 (11.03.)"]
    B2 --> B3["Block 3 (9 Termine)\n29.04.–01.07.\nPhase 6–7 + CP-3 (03.06.)"]
    B3 --> B4["Block 4 (6 Termine)\n19.08.–23.09.\nPhase 8–9 + CP-4 (16.09.)"]
    B4 --> B5["Block 5 (9 Termine)\n21.10.–16.12.\nPhase 9–10 + CP-5 (09.12.)"]
```

*Alt-Text: Jahres-Roadmap 2027 in fünf Unterrichtsblöcken zwischen den Berner Schulferien, beginnend nach CP-1 (35–50 Punkte) über CP-2 (11.03.), CP-3 (03.06.), CP-4 (16.09.) bis zum Abschluss-Checkpoint CP-5 (09.12.2027).*

| Meilenstein | Termin | Inhalt / Zielwert |
| :--- | :---: | :--- |
| **Start 2027** | Do 14.01.2027 | `CP-1`-Debrief (35–50 Pkt.) & Start Phase 3 (`L043`) |
| **Checkpoint `CP-2`** | Do 11.03.2027 | Nach Phase 3–4 (Functions & Grouping) — Ziel: **50–60 %** |
| **Checkpoint `CP-3`** | Do 03.06.2027 | Nach Phase 5–6 (Joins, Subqueries, `SET`) — Meilenstein: **≥ 65 %** (Bestehensgrenze!) |
| **Sommer-Zäsur** | Do 01.07.2027 | Konsolidierung Phase 1–7 vor 6 Wochen Sommerferien |
| **Checkpoint `CP-4`** | Do 16.09.2027 | Nach Phase 7–8 (DML, TCL, DDL, Constraints, Views) — Ziel: **75–85 %** |
| **Checkpoint `CP-5`** | Do 09.12.2027 | Abschluss-Benchmark mit freigeschaltetem Answer Key — Ziel: **≥ 85 %** |
| **Jahresabschluss** | Do 16.12.2027 | 4-Wochen-Transfer-Plan, Prüfungsanmeldung & Ausblick `advanced/` |

---

## 5. Detaillierter Lektionsplan 2027 (`T01`–`T36`)

### Block 1: Winter — Single-Row Functions (`14.01.–04.02.2027` · 4 Termine)

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T01`**<br>Do 14.01.<br>(KW 02) | [Phase 3](../phases/phase-03-functions.md)<br>`L043–L046` | **`CP-1`-Debrief & `NULL`-Re-Entry:** Top-3-Fehler aus `CP-1` (3-wertige Logik `sal + comm`, `IS NULL` vs. `= NULL`, `AND`/`OR`-Klammern). | **Case & Character Functions:** `LOWER`, `UPPER`, `INITCAP`, `CONCAT`, `LENGTH`, `TRIM` (`LEADING`/`TRAILING`/`BOTH`), `REPLACE`; Case-insensitive `WHERE`-Filter. | `L043–L046` lesen, Lab-Teil 1 in `phase-03-functions.sql`, 10 Flashcards P1–2. |
| **`T02`**<br>Do 21.01.<br>(KW 03) | [Phase 3](../phases/phase-03-functions.md)<br>`L047–L050` | **String-Literale & `LIKE`:** `'Single'` vs. `"Double"` Quotes, `q'[...]'`, `LIKE` mit `%`/`_` und `ESCAPE '\'`. | **String Slicing & Searching:** 1-basiertes Indexing bei `SUBSTR` (positiv & negativ), `INSTR` (n-tes Vorkommen, `0` bei Nichtfund), `LPAD`/`RPAD`, Zwiebel-Verschachtelung (`SUBSTR` + `INSTR`). | `L047–L050` + interaktiver [1-based Slicer](https://chatelao.github.io/sql-schulung/#labs/slicer) im Studio. |
| **`T03`**<br>Do 28.01.<br>(KW 04) | [Phase 3](../phases/phase-03-functions.md)<br>`L051–L060` | **Arithmetik & `ORDER BY`:** Operator Precedence (`*`/`/` vor `+`/`-`), Alias-Regel (`ORDER BY` erlaubt Alias, `WHERE` nicht), `DATE 'YYYY-MM-DD'`. | **Numeric & Date Functions:** `ROUND`/`TRUNC` (auch negative Stellen `-1`, `-2`), `MOD`, `CEIL`, `FLOOR`; `SYSDATE`, Datumsarithmetik (`DATE + n`, `DATE - DATE`), `MONTHS_BETWEEN`, `ADD_MONTHS`, `NEXT_DAY`, `LAST_DAY`, `ROUND`/`TRUNC` auf `'MM'`/`'YYYY'`. | `L051–L060` lesen, `phase-03-functions.sql` (Numeric/Date-Teil), Flashcards. |
| **`T04`**<br>Do 04.02.<br>(KW 05) | [Phase 3](../phases/phase-03-functions.md)<br>`L061–L064` | **`SUBSTR`/`INSTR` & `DATE`-Recap:** Verschachtelte String-Extraktion + `TRUNC(hiredate, 'MM')` im Predict-Drill. | **Implicit vs. Explicit Conversion:** `TO_CHAR` (Datum & Zahlen: `YYYY`, `MON`, `HH24:MI:SS`, `999,999.00`, `fm`, `fx`), `TO_DATE` (`RR`- vs. `YY`-Jahrhundertregel), `TO_NUMBER` & `ORA-01722`. | `L061–L064` + [Functions-Referenz](../cheatsheets/functions-reference.md) durcharbeiten. |

> *Pause: Do **11.02.2027** (KW 06) — Berner Februar-Ferienwoche (Sportferien).*

---

### Block 2: Frühling — Conditional Functions, Grouping, `CP-2` & Joins (`18.02.–08.04.2027` · 8 Termine)

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T05`**<br>Do 18.02.<br>(KW 07) | [Phase 3](../phases/phase-03-functions.md)<br>`L065–L068` | **Re-Entry nach Sportferien:** `TO_CHAR`/`TO_DATE` Formatmodelle (`RR` vs. `YY`) & implizite Typkonvertierung (`ORA-01722`). | **`NULL`-Handling & Conditional Expressions:** `NVL`, `NVL2`, `NULLIF`, `COALESCE` (Short-Circuiting & Datentyp-Zwang), Simple & Searched `CASE` vs. `DECODE` (inkl. `NULL = NULL` in `DECODE`). | `L065–L068` abschliessen, komplettes `phase-03-functions.sql` prüfen. |
| **`T06`**<br>Do 25.02.<br>(KW 08) | [Phase 4](../phases/phase-04-aggregation.md)<br>`L069–L073` | **`NVL`/`COALESCE` & `DISTINCT`:** `NVL(comm, 0)` vs. `NVL(comm, 'None')` + `DISTINCT` über mehrere Spalten. | **Aggregate Functions & `NULL`-Fallen:** `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN`, `MAX`; Beweis an `SCOTT.EMP.COMM`: `AVG(comm)` ≠ `AVG(NVL(comm, 0))`. | `L069–L073` lesen, Lab-Teil 1 in `phase-04-aggregation.sql`. |
| **`T07`**<br>Do 04.03.<br>(KW 09) | [Phase 4](../phases/phase-04-aggregation.md)<br>`L074–L080` | **Logische Klausel-Reihenfolge:** `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` + `FETCH FIRST`. | **`GROUP BY`, `HAVING` & Nesting:** Mehrspaltiges `GROUP BY`, Beheben von `ORA-00979` & `ORA-00934`, `WHERE` vs. `HAVING`, 2-stufiges Nesting (`MAX(AVG(sal))`) + Mini-Human-Compiler-Drill (Phase 1–4). | `L074–L080`, `phase-04-aggregation.sql`, Vorbereitung auf `CP-2` (ohne Lösungen). |
| **`T08`**<br>Do 11.03.<br>(KW 10) | [Checkpoint `CP-2`](../checkpoints/benchmark-guide.md)<br>`L081–L082` | **Kurz-Check vor Start (5 Min.):** Erinnerung an Confidence-Rating *vor* Score-Anzeige & Lernstand-Backup (`.json`). | **Identical Checkpoint #2 (`CP-2`):** 08:00–08:45 Assessment (22 Fragen + 3 Gold-Standard-Tasks), 08:55–09:30 Delta-Review `CP-2` vs. `CP-1` (Ziel: **50–60 %**), Blind-Spot-Analyse & Reflexionslog. | Reflexionslog finalisieren, `L083–L085` (Join-Vorschau) anlesen. |
| **`T09`**<br>Do 18.03.<br>(KW 11) | [Phase 5](../phases/phase-05-joins.md)<br>`L083–L088` | **PK/FK & `GROUP BY`-Recap:** `SCOTT.DEPT` (4) → `1:N` → `SCOTT.EMP` (14) + `ORA-00979`-Spotter aus `CP-2`. | **Mentales Join-Modell, `CROSS` & `INNER JOIN`:** Cartesian Product (`14 × 4 = 56`), `INNER JOIN ... ON`, Tabellen-Aliase & `ORA-00918`, 3+-Tabellen-Joins im `HR`-Schema. | `L083–L088` lesen, [Join Visualizer](https://chatelao.github.io/sql-schulung/#labs/joins) erkunden. |
| **`T10`**<br>Do 25.03.<br>(KW 12) | [Phase 5](../phases/phase-05-joins.md)<br>`L089–L096` | **`INNER JOIN` & `IS NULL`-Recap:** Wann gehen Zeilen verloren? `DEPT 40` (`OPERATIONS`) & `HR`-Mitarbeitende ohne Abteilung. | **`NATURAL`, `USING` & Outer Joins:** Versteckte Mehrfach-Matches bei `NATURAL JOIN`, `ORA-25154` bei `JOIN ... USING`, `LEFT`/`RIGHT`/`FULL OUTER JOIN` sowie die **`ON`- vs. `WHERE`-Filterfalle**. | `L089–L096` lesen, Lab-Teil 2 in `phase-05-joins.sql`. |
| **`T11`**<br>Do 01.04.<br>(KW 13) | [Phase 5](../phases/phase-05-joins.md)<br>`L097–L102` | **Outer-Join-Falle & `HAVING`:** `LEFT JOIN ... WHERE r.col = ...` (zerstört Outer Join!) reparieren + `COUNT(e.empno)` vs. `COUNT(*)`. | **Self-Joins, Non-Equijoins & Reporting Lab:** Manager-Hierarchie (`EMP e LEFT JOIN EMP m` inkl. `KING`), Salary Bands (`BETWEEN s.losal AND s.hisal`), kombiniertes Multi-Table-Reporting (`JOIN` + Functions + `GROUP BY`). | `L097–L102` abschliessen, komplettes `phase-05-joins.sql` + 1 eigene Job-Query mitbringen. |
| **`T12`**<br>Do 08.04.<br>(KW 14) | **Praxis-Brücke**<br>[SQL Developer](../sqldeveloper/modul-01-ui-grid-nls.md)<br>`D001–D030` | **Konsolidierung Phase 1–5:** 15-Min.-Syntax-Staffel über `WHERE`, Functions, `GROUP BY` & `OUTER JOIN` (Vor-Ferien-Check). | **SQL Developer Praxis-Boost (Job-Transfer):** Schachbrettmuster/NLS (`D001`), Schemenfilter & `Find DB Object` (`D011`), Drag-&-Drop-Joins (`D016`), `Strg+F7` & `/*csv*/` (`D021`), verlustfreier Excel-Export langer Zahlen (`D026`). | Optional: ausgewählte Module aus `sqldeveloper/` im Job anwenden; Flashcards P1–5. |

> *Pause: Do **15.04.2027** & Do **22.04.2027** (KW 15–16) — Berner Frühlingsferien.*

---

### Block 3: Frühsommer — Subqueries, `SET`, `CP-3` & DML/TCL (`29.04.–01.07.2027` · 9 Termine)

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T13`**<br>Do 29.04.<br>(KW 17) | [Phase 6](../phases/phase-06-subqueries-set.md)<br>`L103–L107` | **Re-Entry nach Frühlingsferien:** `LEFT JOIN` (`ON` vs. `WHERE`), Self-Join (`KING`) & `AVG(comm)`-Falle. | **Single-Row Subqueries:** Subqueries in `WHERE`, `HAVING` und Scalar Subqueries in `SELECT`; Umgang mit `ORA-01427` (mehr als 1 Zeile) und leeren Subqueries (`NULL`). | `L103–L107` lesen, Lab-Teil 1 in `phase-06-subqueries-set.sql`. |

> *Pause: Do **06.05.2027** (KW 18) — **Auffahrt** (gesetzlicher Feiertag Kanton Bern).*

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T14`**<br>Do 13.05.<br>(KW 19) | [Phase 6](../phases/phase-06-subqueries-set.md)<br>`L108–L112` | **Single-Row Subqueries & 3-wertige Logik:** Warum `x = NULL` und `x != NULL` beide `UNKNOWN` ergeben. | **Multi-Row Subqueries (`IN`, `ANY`, `ALL`) & `NOT IN` + `NULL`:** Live-Beweis an `SCOTT.EMP.MGR`, warum `empno NOT IN (SELECT mgr ...)` **0 Zeilen** liefert (`KING` hat `MGR = NULL`), und `IS NOT NULL`-Rettung. | `L108–L112` lesen, Lab-Teil 2 in `phase-06-subqueries-set.sql`. |
| **`T15`**<br>Do 20.05.<br>(KW 20) | [Phase 6](../phases/phase-06-subqueries-set.md)<br>`L113–L116` | **`NOT IN` vs. `IN` & `ANY`/`ALL`:** Vergleich `< ALL` vs. `< ANY` + `ORA-01427`-Spotter. | **Inline Views, Multi-Column & Correlated Subqueries:** Subqueries im `FROM`, Pairwise vs. Non-Pairwise Comparisons, korrelierte Ausführung Schritt für Schritt, `EXISTS` / `NOT EXISTS` (`NULL`-sicher!). | `L113–L116` lesen, Lab-Teil 3 in `phase-06-subqueries-set.sql`. |
| **`T16`**<br>Do 27.05.<br>(KW 21) | [Phase 6](../phases/phase-06-subqueries-set.md)<br>`L117–L120` | **Join vs. `EXISTS` & Conversion-Regeln:** Wann liefert ein `JOIN` Duplikate, wo `EXISTS` sauber bleibt? + `TO_CHAR(NULL)`. | **`SET` Operators:** `UNION` (sortiert & dedupliziert) vs. `UNION ALL`, `INTERSECT`, `MINUS` / `EXCEPT` (26ai/23ai); Spaltenanzahl/-typen, Spaltennamen aus 1. Query, `ORDER BY` nur ganz am Schluss. | `L117–L120`, [Join & SET Visualizer](https://chatelao.github.io/sql-schulung/#labs/joins), Vorbereitung `CP-3`. |
| **`T17`**<br>Do 03.06.<br>(KW 22) | [Checkpoint `CP-3`](../checkpoints/benchmark-guide.md)<br>`L121–L122` | **Kurz-Check vor Start (5 Min.):** Fokus auf saubere Part-B-Tasks (Query + Subquery) & Confidence-Rating. | **Identical Checkpoint #3 (`CP-3`):** 08:00–08:45 Assessment, 08:55–09:30 Delta-Review `CP-3` vs. `CP-1..2`. **Meilenstein: erstmaliges Überschreiten der 65-%-Bestehensgrenze!** | Reflexionslog + JSON-Backup sichern; `L123–L126` vorab lesen. |
| **`T18`**<br>Do 10.06.<br>(KW 23) | [Phase 7](../phases/phase-07-dml-tcl.md)<br>`L123–L128` | **`CP-3`-Top-Lücke & Correlated Subqueries:** Kurze Nachbesprechung der schwächsten Domain aus `CP-3` (z. B. `SET` oder `EXISTS`). | **`INSERT`, `UPDATE`, `DELETE` & Subquery-DML:** Schreibbare Kopien (`my_emp`, `my_dept`), explizite/implizite `NULL`s & `DEFAULT`, `WHERE`-Sicherheitsregel, `INSERT INTO ... SELECT`, Correlated `UPDATE`/`DELETE`. | `L123–L128` lesen, Lab-Teil 1 in `phase-07-dml-tcl.sql`. |
| **`T19`**<br>Do 17.06.<br>(KW 24) | [Phase 7](../phases/phase-07-dml-tcl.md)<br>`L129–L132` | **DML-Grundlagen & `CASE`-Logik:** `UPDATE` mit Subquery (Achtung: ohne `WHERE` werden ungematchte Zeilen `NULL`!). | **Multi-Table `INSERT` & `MERGE`:** Unconditional `INSERT ALL`, Conditional `INSERT ALL` vs. `INSERT FIRST` sowie `MERGE INTO ... WHEN MATCHED THEN UPDATE ... DELETE WHERE ... WHEN NOT MATCHED THEN INSERT` (inkl. `ORA-30926`). | `L129–L132` lesen, Lab-Teil 2 in `phase-07-dml-tcl.sql`. |
| **`T20`**<br>Do 24.06.<br>(KW 25) | [Phase 7](../phases/phase-07-dml-tcl.md)<br>`L133–L138` | **`MERGE` & `INSERT FIRST`-Recap:** Kurz-Spotter: Wie viele Zeilen landen bei `INSERT ALL` vs. `INSERT FIRST` in den Zieltabellen? | **Transaction Control & Two-Session Locking:** `COMMIT`, `ROLLBACK`, `SAVEPOINT`, `ROLLBACK TO SAVEPOINT` (Transaktion läuft weiter!), **impliziter `COMMIT` bei jedem DDL/DCL**, Read Consistency & `SELECT ... FOR UPDATE` live im Hybrid-Paar (2 Sessions!). | `L133–L138` abschliessen, komplettes `phase-07-dml-tcl.sql` prüfen. |
| **`T21`**<br>Do 01.07.<br>(KW 26) | **Sommer-Transfer**<br>Phase 1–7 Recap | **Human Compiler Staffel (Phase 1–7):** 8 gemischte Prüfungs-Snippets (`NULL`, `TO_DATE`, `HAVING`, `USING`, `NOT IN`, `ROLLBACK TO SAVEPOINT`). | **Live-Transfer & Ferien-Erhaltungsplan:** Jedes Hybrid-Paar optimiert 1 anonymisierte Praxis-Query aus dem Arbeitsalltag + Festlegung des leichten Sommer-Plans (1×/Woche 10 Min. Flashcards gegen Vergessenskurve). | Sommer-Erhaltung: locker 10 Min./Woche Flashcards im Studio (kein neuer Stoff). |

> *Pause: Do **08.07.** bis Do **12.08.2027** (KW 27–32) — 6 Wochen Berner Sommerferien.*

---

### Block 4: Spätsommer — DDL, Constraints, Views, `CP-4` & Data Dictionary (`19.08.–23.09.2027` · 6 Termine)

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T22`**<br>Do 19.08.<br>(KW 33) | [Phase 8](../phases/phase-08-ddl-objects.md)<br>`L139–L144` | **Sommer-Re-Entry (DML/TCL & Queries):** Impliziter `COMMIT` durch DDL, `DELETE` vs. `TRUNCATE`, 1 Warm-Up-Join auf `SCOTT`. | **Data Types, `CREATE TABLE`, `CTAS` & `ALTER TABLE`:** `VARCHAR2`, `CHAR`, `NUMBER(p,s)`, `DATE`, `CLOB`, natives `BOOLEAN` (26ai); `CTAS` (kopiert **nur** explizites `NOT NULL`!); `ALTER TABLE` (`ADD`/`MODIFY`/`SET UNUSED`/`DROP UNUSED`), `TRUNCATE` vs. `DROP ... PURGE`. | `L139–L144` lesen, Lab-Teil 1 in `phase-08-ddl-objects.sql`. |
| **`T23`**<br>Do 26.08.<br>(KW 34) | [Phase 8](../phases/phase-08-ddl-objects.md)<br>`L145–L150` | **`CTAS`-Falle & Naming Rules:** Welche Constraints fehlen nach `CREATE TABLE t AS SELECT ...`? + `NUMBER(5,2)`-Grenzen. | **Constraints im Detail:** Inline vs. Out-of-Line für `NOT NULL`, `UNIQUE` (**erlaubt mehrere `NULL`s in Oracle!**), `PRIMARY KEY`, `FOREIGN KEY` (`ON DELETE CASCADE` vs. `SET NULL`), `CHECK`, `ENABLE`/`DISABLE`, `DEFERRABLE` & `DROP TABLE ... CASCADE CONSTRAINTS`. | `L145–L150` lesen, Lab-Teil 2 in `phase-08-ddl-objects.sql`. |
| **`T24`**<br>Do 02.09.<br>(KW 35) | [Phase 8](../phases/phase-08-ddl-objects.md)<br>`L151–L157` | **Constraint-Spotter & Subquery-Regeln:** `UNIQUE` + `NULL`, `ON DELETE SET NULL` vs. `CASCADE` + `GROUP BY` in Views. | **GTT, External Tables & Views:** Global Temporary Tables (`ON COMMIT DELETE` vs. `PRESERVE ROWS`), `ORGANIZATION EXTERNAL` (`ORACLE_LOADER`/`ORACLE_DATAPUMP`), `CREATE OR REPLACE [FORCE] VIEW`, Simple vs. Complex Views (DML-Regeln), `WITH CHECK OPTION`, `WITH READ ONLY`. | `L151–L157` lesen, Lab-Teil 3 in `phase-08-ddl-objects.sql`. |
| **`T25`**<br>Do 09.09.<br>(KW 36) | [Phase 8](../phases/phase-08-ddl-objects.md)<br>`L158–L160` | **View-DML & `ROLLBACK`-Verhalten:** Warum verhindert `DISTINCT`/`GROUP BY` DML auf einer View? + `WITH CHECK OPTION`. | **Sequences, Indexes & Synonyms:** `CREATE SEQUENCE` (`NEXTVAL`, `CURRVAL` `ORA-08002`-Regel, Lücken bei `ROLLBACK`/`CACHE`, `GENERATED ... AS IDENTITY`), B-Tree/Unique/Composite/Function-Based/Invisible Indexes, private vs. `PUBLIC` Synonyms. | `L158–L160`, komplettes `phase-08-ddl-objects.sql`, Vorbereitung auf `CP-4`. |
| **`T26`**<br>Do 16.09.<br>(KW 37) | [Checkpoint `CP-4`](../checkpoints/benchmark-guide.md)<br>`L161–L162` | **Kurz-Check vor Start (5 Min.):** Part-B Task #3 (`CREATE TABLE` mit `PK`, `FK ON DELETE SET NULL`, `CHECK`) jetzt voll abgedeckt! | **Identical Checkpoint #4 (`CP-4`):** 08:00–08:45 Assessment, 08:55–09:30 Delta-Review `CP-4` vs. `CP-1..3` (Ziel: **75–85 %** — volle Query- & DDL/DML-Sicherheit!). | Reflexionslog + JSON-Backup; `L163–L166` vorab lesen. |
| **`T27`**<br>Do 23.09.<br>(KW 38) | [Phase 9](../phases/phase-09-dict-tz-dcl.md)<br>`L163–L166` | **`CP-4`-Debrief & DDL-Objekte:** Kurzer Rückblick auf häufigste DDL-/Constraint-Fallen aus `CP-4`. | **Oracle Data Dictionary:** `DICTIONARY` (`DICT`), `USER_*` vs. `ALL_*` vs. `DBA_*`; gezieltes Abfragen von `USER_TABLES`, `USER_TAB_COLUMNS`, `USER_CONSTRAINTS`, `USER_CONS_COLUMNS`, `USER_VIEWS`, `USER_SEQUENCES`, `USER_IND_COLUMNS`, `COMMENT ON`. | `L163–L166` lesen, Lab-Teil 1 in `phase-09-dict-tz-dcl.sql`. |

> *Pause: Do **30.09.**, Do **07.10.** & Do **14.10.2027** (KW 39–41) — Berner Herbstferien.*

---

### Block 5: Herbst/Winter — Time Zones, DCL, Prüfungstraining & `CP-5` (`21.10.–16.12.2027` · 9 Termine)

| Nr. & Datum (KW) | Phase & Lektionen | Wiederholung essentieller Themen (08:00–08:15) | Neue Themen (08:15–09:20) | Selbststudium bis nächste Woche |
| :--- | :--- | :--- | :--- | :--- |
| **`T28`**<br>Do 21.10.<br>(KW 42) | [Phase 9](../phases/phase-09-dict-tz-dcl.md)<br>`L167–L172` | **Re-Entry nach Herbstferien:** `DATE`-Arithmetik (`SYSDATE`, `TO_DATE`, `MONTHS_BETWEEN`) & `USER_CONSTRAINTS`-Abfrage. | **Time Zones & Interval Data Types:** `TIMESTAMP`, `TIMESTAMP WITH TIME ZONE` vs. `WITH LOCAL TIME ZONE`; `INTERVAL YEAR TO MONTH` & `DAY TO SECOND`; `CURRENT_DATE`, `CURRENT_TIMESTAMP`, `LOCALTIMESTAMP`, `DBTIMEZONE`, `SESSIONTIMEZONE`, `EXTRACT`, `TZ_OFFSET`, `FROM_TZ`, `TO_TIMESTAMP`, `TO_YMINTERVAL`, `TO_DSINTERVAL`. | `L167–L172` lesen, Lab-Teil 2 in `phase-09-dict-tz-dcl.sql`. |
| **`T29`**<br>Do 28.10.<br>(KW 43) | [Phase 9](../phases/phase-09-dict-tz-dcl.md)<br>`L173–L178` | **Time-Zone-Spotter & Synonyms:** `CURRENT_DATE` vs. `SYSDATE` + warum ein `PUBLIC SYNONYM` noch **kein** `SELECT`-Recht verleiht! | **Controlling User Access (DCL):** System vs. Object Privileges, `CREATE USER`, `ALTER USER`, `CREATE ROLE`, `GRANT`, `REVOKE` & die **Kaskaden-Regel**: `WITH GRANT OPTION` (Objekt) **kaskadiert** bei `REVOKE` — `WITH ADMIN OPTION` (System) **kaskadiert NICHT** (Live-3-User-Test im Paar!). | `L173–L178` abschliessen, komplettes `phase-09-dict-tz-dcl.sql` prüfen. |
| **`T30`**<br>Do 04.11.<br>(KW 44) | [Phase 10](../phases/phase-10-exam-prep.md)<br>`L179–L181` | **Top-15-Exam-Traps Warm-Up:** Schnellrunde aus dem [Exam-Traps-Cheat-Sheet](../cheatsheets/exam-traps.md) (Nr. 1–7). | **Human Compiler Clinics 1–3 (Code-Reading ohne IDE):** Fokussiertes Tracing der 3 ersten Risikocluster: (1) `NULL`-Fallen & 3-wertige Logik, (2) Function-Nesting & Conversion, (3) Join-, `NATURAL`- & `USING`-Fallen. | Clinics 1–3 im Studio nacharbeiten + [ORA-Fehlerlexikon](../cheatsheets/ora-errors.md) durchgehen. |
| **`T31`**<br>Do 11.11.<br>(KW 45) | [Phase 10](../phases/phase-10-exam-prep.md)<br>`L182–L184` | **Top-15-Exam-Traps Warm-Up:** Schnellrunde aus dem [Exam-Traps-Cheat-Sheet](../cheatsheets/exam-traps.md) (Nr. 8–15). | **Human Compiler Clinics 4–6 (Code-Reading ohne IDE):** Risikocluster (4) Subqueries/`NOT IN`/`SET`, (5) DDL/Constraints/Views/Sequences, (6) Data Dictionary/Time Zones/DCL-Kaskaden. Vorbereitung 3-Pass-Strategie für Mock #1. | **Hausaufgabe:** Vollständiges **Mock Exam #1** (60 Fragen, 120 Min.) im Studio absolvieren! |
| **`T32`**<br>Do 18.11.<br>(KW 46) | [Phase 10](../phases/phase-10-exam-prep.md)<br>`L185–L189` | **Zeitstrategie-Check (10 Min.):** Reflexion zu Tempo (~1,5–2 Min./Frage) & Multi-Select-Ausschlussverfahren in Mock #1. | **Mock Exam #1 Tiefenanalyse:** Anonymisierte Domain-Heatmap der Klasse auswerten; die 8 häufigsten Fehlannahmen aus Mock #1 gemeinsam am Whiteboard & in der DB sezierend auflösen. | Schwächste 2 Domains im Handbuch gezielt nachlesen (`L188–L189`). |
| **`T33`**<br>Do 25.11.<br>(KW 47) | [Phase 10](../phases/phase-10-exam-prep.md)<br>`L190–L193` | **Fehler-Recall aus Mock #1:** 4 umformulierte Varianten der häufigsten Mock-#1-Fehler im Teams-Poll testen. | **Gezielte Remediation Labs:** Hybrid-Paare arbeiten gezielt an den Top-Schwachstellen-Labs aus `phase-10-exam-prep.sql` (live in `PDB_TRAINING` / FreeSQL) mit sofortigem Peer-Code-Review. | **Hausaufgabe:** Vollständiges **Mock Exam #2** (Ziel: **≥ 75 % / ≥ 45 Punkte**) im Studio absolvieren! |
| **`T34`**<br>Do 02.12.<br>(KW 48) | [Phase 10](../phases/phase-10-exam-prep.md)<br>`L194–L198` | **Recall-Check Mock #1 → #2:** Welche Blind Spots wurden behoben, wo sitzen letzte Restunsicherheiten? | **Mock Exam #2 Debrief & Exam-Day Readiness:** Analyse der restlichen Knacknüsse aus Mock #2; Prüfungsstrategie (3-Pass-Methode, Zeitpuffer), Oracle-MyLearn-Buchung & Technik-/Raumcheck für Online-Proctoring. | Finale Kurz-Wiederholung persönlicher Cheat-Sheet-Notizen für `CP-5`. |
| **`T35`**<br>Do 09.12.<br>(KW 49) | [Checkpoint `CP-5`](../checkpoints/benchmark-guide.md)<br>`L199–L200` | **Kurz-Check vor Start (5 Min.):** Finales Confidence-Rating & Export-Check für vollständige `CP-0 → CP-5`-Kurve. | **Identical Checkpoint #5 (Final Readiness):** 08:00–08:45 Finaler Benchmark (Ziel: **≥ 85 %**), danach **vollständige Freischaltung des Answer Keys**; 08:55–09:30 Auswertung der Jahres-Wachstumskurve `CP-1 (35–50 %) → CP-5 (≥ 85 %)`. | Persönlichen 4-Wochen-Transfer-Plan (3 Job-Queries) entwerfen. |
| **`T36`**<br>Do 16.12.<br>(KW 50) | **Abschluss & Ausblick 2028** | **Best-of-2027 Quiz (15 Min.):** Spielerischer Jahresrückblick über alle 11 Exam Domains (Teams-Poll). | **Transfer-Sicherung & Advanced-Ausblick:** Präsentation der persönlichen 3 Job-SQL-Ziele, Terminierung des 60-Min.-Follow-ups (Jan/Feb 2028), Prüfungsanmeldung `1Z0-171` & Live-Teaser auf das Aufbau-Curriculum [`advanced/` (`A001–A060`)](../advanced/modul-05-window-pivoting.md) (Window Functions, CTEs, JSON/Regex). | Erholsame Winterpause! Follow-up-Termin + `1Z0-171`-Prüfungstermin im Kalender fixieren. |

> *Pause: Do **23.12.2027** (KW 51, Sperrfrist 21.12.–08.01.) & Do **30.12.2027** (KW 52, Sperrfrist & Berner Winterferien).*

---

## 6. Spaced-Repetition-Matrix: Wie essentielle Kernthemen wiederkehren

Um nachhaltiges Behalten statt kurzfristigem Bulimie-Lernen zu sichern, werden die **6 prüfungs- und praxisrelevantesten Dauerbrenner** über das gesamte Jahr 2027 spiralförmig wiederholt:

| Essentielles Kernthema | Eingeführt | Gezielte Wiederholung in 2027 |
| :--- | :---: | :--- |
| **1. 3-wertige `NULL`-Logik** (`sal + comm`, `IS NULL`, `NVL`, `NOT IN`) | Phase 1–2 | `T01`, `T05`, `T06`, `T10`, `T14`, `T21`, `T23`, `T30` |
| **2. Logische Klausel-Reihenfolge** (`FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY`) | Phase 2 / 4 | `T03`, `T07`, `T11`, `T16`, `T21`, `T30` |
| **3. Datentypen & Konvertierung** (`TO_CHAR`, `TO_DATE`, `RR`/`YY`, `ORA-01722`) | Phase 3 | `T04`, `T05`, `T12`, `T16`, `T22`, `T28`, `T30` |
| **4. Join-Semantik & Fallen** (`ON` vs. `WHERE`, `USING`/`ORA-25154`, `NATURAL`, Duplikate) | Phase 5 | `T10`, `T11`, `T13`, `T16`, `T21`, `T30` |
| **5. Subqueries & `SET`** (`ORA-01427`, `NOT IN` vs. `NOT EXISTS`, `UNION` vs. `UNION ALL`) | Phase 6 | `T14`, `T15`, `T18`, `T21`, `T24`, `T31` |
| **6. Transaktionen, DDL & Rechte** (Implicit `COMMIT`, `CTAS`, `UNIQUE` + `NULL`, `REVOKE`-Kaskade) | Phase 7–9 | `T20`, `T22`, `T24`, `T25`, `T27`, `T29`, `T31` |

---

## 7. Hinweise für Route A (Anwender) vs. Route B (Zertifizierung) & Fehlzeiten

- **Route B (`1Z0-171`-Zertifizierung):** Alle 36 Termine (`T01`–`T36`) sind verbindlich.
- **Route A (Praxis / Anwender ohne Zertifizierung):** Kernprogramm sind **`T01`–`T17`** (Phase 3–6 inkl. `CP-2`, `CP-3` & SQL-Developer-Boost `T12`) sowie **`T21`**, **`T27`** (Data Dictionary) und **`T28`** (Time Zones). Die Termine zu DML/DDL/DCL und Mock Exams (`T18–T20`, `T22–T26`, `T29–T35`) sind optional.
- **Nachhol-Pfad bei Abwesenheit:** Wer einen Donnerstag verpasst, arbeitet die verlinkten Handbuch-Lektionen + das jeweilige `.sql`-Lab-Skript aus dem [Sitzungsplan](sitzungsplaene.md) selbstständig nach und bringt 1 kurze Frage ins nächste `08:00`-Warm-Up mit.
