# Variante A: In-House Oracle Database Setup

Nutze dieses Setup, wenn du im Schulungsraum mit einem internen Oracle-Database-Server arbeitest oder **Oracle AI Database 26ai / 23ai Free** lokal über Docker/Podman startest. Variante A deckt **100 % der 1Z0-171-Exam-Objectives** nativ ab, inklusive CLI Substitution Variables, Multi-User `GRANT`/`REVOKE`-Kaskaden, Two-Session Locking und External Tables.

---

## Option A1: Lokaler Container (`Oracle AI Database 26ai / 23ai Free`)

### 1. Datenbank-Container starten
```bash
docker run -d \
  --name oracle26ai/23ai \
  -p 1521:1521 \
  -e ORACLE_PWD=Welcome123! \
  container-registry.oracle.com/database/free:latest
```

Warte ca. 60 Sekunden, bis die Datenbank `DATABASE IS READY TO USE!` meldet:
```bash
docker logs -f oracle26ai/23ai
```

### 2. Client-Tools installieren
- **IDE**: Installiere **Visual Studio Code** + die offizielle **Oracle SQL Developer Extension for VSCode** (oder klassischen Oracle SQL Developer — siehe auch den Praxistrack **[SQL Developer Praxis (`D001`–`D030`)](../sqldeveloper/modul-01-ui-grid-nls.md)** für Schachbrett-Grid, Verbindungs-Export, Filter & Excel-Export).
- **CLI**: Installiere **Oracle SQLcl** (`sql`) oder **SQL*Plus** (`sqlplus`), das auch direkt im Container verfügbar ist:
  ```bash
  docker exec -it oracle26ai/23ai sqlplus sys/Welcome123!@FREEPDB1 as sysdba
  ```

---

## Option A2: Schulungsserver / In-House Pluggable Database (PDB)

Für Trainerinnen und Trainer, die eine gemeinsame Trainings-PDB (`PDB_TRAINING`) bereitstellen:

```sql
-- Als SYSDBA innerhalb von PDB_TRAINING ausführen
CREATE USER student_01 IDENTIFIED BY Welcome123!
  DEFAULT TABLESPACE users
  TEMPORARY TABLESPACE temp
  QUOTA UNLIMITED ON users;
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW,
      CREATE SEQUENCE, CREATE SYNONYM TO student_01;
-- Zweiter Peer-Account für Phase 9 (DCL GRANT/REVOKE Kaskaden-Labs)
CREATE USER student_01_peer IDENTIFIED BY Welcome123!
  DEFAULT TABLESPACE users
  QUOTA 10M ON users;
GRANT CREATE SESSION TO student_01_peer;
```

---

## Beispiel-Schemas installieren (`SCOTT/TIGER` + `HR`)

### 1. Klassisches `SCOTT/TIGER` Schema
Damit die Abfragen `FROM scott.emp` und `FROM scott.dept` in allen Übungen exakt wie im Handbuch funktionieren, lege einmalig als `SYSDBA` den Schema-User `SCOTT` an und erteile `SELECT`-Rechte:

```sql
-- Als SYSDBA in FREEPDB1 / PDB_TRAINING ausführen
CREATE USER scott IDENTIFIED BY tiger
  DEFAULT TABLESPACE users
  TEMPORARY TABLESPACE temp
  QUOTA UNLIMITED ON users;
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE, CREATE SYNONYM TO scott;
```

Lade anschließend [`scott_tiger.sql`](../schemas/scott_tiger.sql) herunter und führe es als `scott` aus:

```bash
sqlplus scott/tiger@localhost:1521/FREEPDB1 @scott_tiger.sql
```

Falls du über `student_01..student_06` arbeitest, erteile als `scott` (oder `SYSDBA`) Leserechte für alle 6 Kurs-Accounts:

```sql
BEGIN
  FOR i IN 1..6 LOOP
    FOR t IN (SELECT column_value AS tbl FROM sys.odcivarchar2list('DEPT','EMP','SALGRADE','BONUS')) LOOP
      EXECUTE IMMEDIATE 'GRANT SELECT ON scott.' || t.tbl || ' TO student_0' || i;
END LOOP;
END LOOP;
END;
/
```

> **Alternative (nur eigenes Schema):** Wenn du `scott_tiger.sql` direkt in deinem eigenen Schema (`student_01`) ausführst, lasse in den Abfragen der Phasen 1–6 den Präfix `scott.` weg (`FROM emp` statt `FROM scott.emp`).

### 2. Offizielles Oracle `HR` Sample Schema
Klone oder lade das offizielle Repository [Oracle Database Sample Schemas](https://github.com/oracle-samples/db-sample-schemas) herunter und installiere `HR` in `FREEPDB1`:

```bash
git clone https://github.com/oracle-samples/db-sample-schemas.git
sqlplus sys/Welcome123!@localhost:1521/FREEPDB1 as sysdba @db-sample-schemas/human_resources/hr_install.sql
```

Erteile anschließend Leserechte auf die `HR`-Tabellen für alle 6 Kurs-Accounts:

```sql
BEGIN
  FOR i IN 1..6 LOOP
    FOR t IN (SELECT column_value AS tbl FROM sys.odcivarchar2list(
                'EMPLOYEES','DEPARTMENTS','JOBS','JOB_HISTORY','LOCATIONS','COUNTRIES','REGIONS')) LOOP
      EXECUTE IMMEDIATE 'GRANT SELECT ON hr.' || t.tbl || ' TO student_0' || i;
END LOOP;
END LOOP;
END;
/
```

!!! tip "Setup überprüfen"
    Führe diesen kurzen Smoke-Test sowohl in VS Code als auch in `sqlcl`/`sqlplus` aus:
    ```sql
    SELECT d.dname
         , COUNT(e.empno) AS headcount
      FROM scott.dept d
      LEFT JOIN scott.emp e ON d.deptno = e.deptno
     GROUP BY d.dname
     ORDER BY d.dname
    ;
    ```
    Du solltest 4 Zeilen sehen, darunter `OPERATIONS` mit `0` als `headcount`.
