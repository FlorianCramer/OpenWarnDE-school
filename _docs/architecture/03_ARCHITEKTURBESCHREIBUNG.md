# ARCHITEKTURBESCHREIBUNG (IST-STAND)

**Planungsbezug:** B01 – Repository und Architekturgrenzen vorbereiten

**Stand der Aufnahme:** 2027-01-01

## Aktueller Systemstand

OpenWarnDE befindet sich im Meilenstein M1. Der aktuelle Stand enthält npm-
Workspaces, Next.js-Einstiegspunkte für Client, Admin und Server, plattform-
neutrale Shared-Verträge und eine versionierte Health-Route. Es gibt noch keine
fachlichen Produktabläufe, Firebase-Integration oder Live-Datenprovider.

Die geplante Produktarchitektur ist im
[`_PROJECT/03_SOFTWAREARCHITEKTUR.md`](../../_PROJECT/03_SOFTWAREARCHITEKTUR.md)
beschrieben. Dort festgelegte Technologien, Datenflüsse und Modulnamen sind
Zielvorgaben, solange sie nicht durch konkrete Dateien und ausführbaren Code
im Repository belegt sind.

## Repository-Schichten und Beziehungen

Die vorhandenen Dateien bilden diese Zuständigkeiten:

1. **Projektregeln und Auftrag:** Root-`AGENTS.md` bindet die verbindlichen
   Vorgaben aus `_PROJECT/AGENTS.md` ein. `_PROJECT/00_PROJEKTSTART.md`,
   `01_GITHUB_SETUP.md`, `02_ISSUES.md`,
   `03_SOFTWAREARCHITEKTUR.md` und `04_CODEX_AUFTRAG.md` legen Projektstatus,
   Arbeitsablauf, Backlog, Zielarchitektur und Implementierungsauftrag fest.
2. **Technische Ist-Dokumentation:** Die drei Dateien in
   `_docs/architecture/` beschreiben den aktuellen Repository-Baum, die
   vorhandenen Werkzeugfunktionen sowie die tatsächlichen Zuständigkeiten und
   Abhängigkeiten. `CODESTYLE.md` gibt projektweite Regeln für spätere
   Implementierung, Prüfung und Dokumentation vor.
3. **GitHub-Vorlagen:** `.github/ISSUE_TEMPLATE/` und
   `.github/pull_request_template.md` strukturieren Aufgaben und Änderungen.
   Ein CI-Workflow ist noch nicht vorhanden; er ist B04 zugeordnet.
4. **Projektbezogene Agentenwerkzeuge:** `.codex/skills/graphify/SKILL.md`
   enthält die Graphify-Anleitung. `.codex/hooks.json` registriert den
   Graphify-Hook für Codex. Die acht Referenzdateien unter
   `.codex/skills/graphify/references/` sind im aktuellen Worktree als lokale
   Löschungen ausgewiesen und wurden in B01 nicht verändert. Diese Dateien
   konfigurieren Entwicklungswerkzeuge und gehören nicht zu einer
   OpenWarnDE-Anwendung.
5. **Root-Werkzeuge:** `package.json` definiert vier npm-Workspaces, einen
   gemeinsamen Start mit `concurrently`, einzelne App-Startkommandos sowie
   Lint-, Typecheck-, Test-, Build- und Formatierungsskripte.
   `package-lock.json` bindet die Abhängigkeiten.
   ESLint verbietet Imports zwischen UI-Workspaces und Server in beide
   Architektur-fremden Richtungen.
6. **Laufzeit und Shared-Verträge:** `packages/shared/src/index.ts` definiert
   die neutralen API-Erfolgs-/Fehlerformen und den Health-Status. `server/src/`
   enthält den HTTP-Transport für Health und getrennte Typverträge für
   Ingestion, Processing, Warnings und Notifications.
7. **Private Quellen:** `_docs/_school/` ist eine lokale Ablage für
   unveränderte Schuloriginale. Ihr Inhalt ist keine öffentliche
   Architekturkomponente und darf nicht in Git oder generierte öffentliche
   Diagramme aufgenommen werden.

## Tatsächliche Abhängigkeitsrichtung

Die aktuellen Laufzeitbeziehungen sind klein und explizit:

- Root-`AGENTS.md` verweist auf `_PROJECT/AGENTS.md`, die Projektgrundlagen,
  `_docs/architecture/` und `CODESTYLE.md`.
- README verlinkt auf Projektplanung und die Architektur- sowie Style-Dokumente.
- Issue-Backlog und Codex-Auftrag verweisen auf die verbindliche
  Zielarchitektur.
- `server/src/app/api/v1/health/route.ts` verwendet den `ApiSuccess`- und
  `HealthData`-Vertrag aus `@openwarnde/shared`.
- `client`, `admin` und `server` binden `@openwarnde/shared` über Workspace-
  Abhängigkeiten ein; Next.js transpiliert das Paket über die App-Konfiguration.
- `npm run dev` nutzt `concurrently` für `dev:client`, `dev:admin` und
  `dev:server` und beendet die übrigen Prozesse beim Ende eines Teilprozesses.
- `.env.example` hält eine zukünftige öffentliche API-Basis-URL und lokale
  Firebase-Emulator-Platzhalter fest. Kein aktuelles App-Modul liest diese
  Werte; lokale Entwicklung benötigt daher keine externe Konfiguration.
- `.github/workflows/ci.yml` führt nach `npm ci` Lint, Typecheck, Tests und
  Build für PRs nach `master` und Pushes auf `master` aus. Der Workflow hat
  ausschließlich Leserechte und benötigt keine Projektsecrets.
- Firebase, FCM und Geocoding sind nicht integriert. Der Health-Endpunkt
  beschreibt nur den laufenden API-Prozess und keine Provider-Bereitschaft.
- `package.json` orchestriert die Workspace-Skripte; ESLint prüft die
  Importgrenzen Client/Admin↔Server.
- Der Graphify-Codex-Hook ruft `graphify hook-check` auf; die Installation
  meldet diesen Hook für Codex Desktop als absichtlichen No-op.
- Es gibt derzeit keinen erzeugten `graphify-out/`-Graph. Der einzelne Health-
  Aufruf und der Shared-Import sind direkt im Quellcode überprüfbar.

## Dokumentations- und Änderungsregel

Die Dateien `01_REPOSITORY.md`, `02_SOFTWAREFUNKTION.md` und
`03_ARCHITEKTURBESCHREIBUNG.md` sind eine gemeinsame Beschreibung des
**implementierten Ist-Stands**. Jede Änderung oder Ergänzung an
Repositorystruktur, Laufzeitkomponenten, Modulgrenzen, Abhängigkeiten,
Aufrufpfaden oder verfügbaren Softwarefunktionen muss in demselben Issue
geprüft und in den betroffenen Dateien dieser drei Dokumente nachgeführt
werden. Nicht betroffene Diagramme dürfen unverändert bleiben, müssen aber
gegen den geänderten Stand geprüft werden.

Vor der Aktualisierung:

- tatsächliche Dateien, Imports, Konfigurationen und ausführbare Aufrufe prüfen;
- privaten Inhalt unter `_docs/_school/` ausschließen;
- Ist-Stand und nicht implementierte Zielvorgaben klar trennen;
- die drei Dokumente mit `_PROJECT/03_SOFTWAREARCHITEKTUR.md` abgleichen;
- bei Architekturabweichungen eine nach den Projektregeln erforderliche
  Entscheidung dokumentieren.

Die Zielarchitektur bleibt fachlich in `_PROJECT/03_SOFTWAREARCHITEKTUR.md`
verbindlich. Diese Ist-Dokumente beschönigen keine Abweichung und deklarieren
keine geplante Komponente als fertig.
