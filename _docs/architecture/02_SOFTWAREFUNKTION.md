# VORHANDENE SOFTWAREFUNKTIONEN (IST-STAND)

**Planungsbezug:** B01 – Repository und Architekturgrenzen vorbereiten

**Stand der Aufnahme:** 2027-01-01

## Anwendungsstatus

Das Repository enthält technische Next.js-Einstiegspunkte für Client und Admin
und einen serverseitigen HTTP-Endpunkt. Es gibt noch keine implementierten
fachlichen Produkt-Use-Cases, Datenbankzugriffe oder Live-Provider-Aufrufe.
Die geplanten Warnungs-, Karten-, Authentifizierungs- und Push-Abläufe stehen
als Zielvorgaben in [`_PROJECT/03_SOFTWAREARCHITEKTUR.md`](../../_PROJECT/03_SOFTWAREARCHITEKTUR.md);
die Einstiegspunkte stellen diese Funktionen nicht als umgesetzt dar.

## Vorhandener Ablauf: API-Health

`GET /api/v1/health` antwortet mit HTTP 200 und dem Shared-Vertrag
`{ "success": true, "data": { "status": "ok" } }`. Der Status belegt nur,
dass der API-Prozess die Route ausführt; Firestore- oder FCM-Verfügbarkeit wird
nicht behauptet.

```mermaid
sequenceDiagram
  actor Caller as API-Aufrufer
  participant Route as server/src/app/api/v1/health/route.ts
  participant Shared as @openwarnde/shared
  Caller->>Route: GET /api/v1/health
  Route->>Shared: ApiSuccess<HealthData> typisieren
  Route-->>Caller: 200 + { success: true, data: { status: "ok" } }
```

Ein Vitest-Test ruft den Route Handler auf und prüft Status und JSON-Payload.
Die Root-Lint-Konfiguration weist außerdem Imports zwischen Browser-Apps und
Server in den definierten Richtungen zurück.

## Vorhandener Ablauf: Repository-Qualität und Formatierung

`npm run format` formatiert unterstützte Repository-Dateien; `lint`,
`typecheck`, `test` und `build` rufen die Workspace-Skripte auf. Das folgende
Sequenzdiagramm zeigt den Formatierungsablauf. `npm run dev` startet über
`concurrently` die npm-Skripte `dev:client`, `dev:admin` und `dev:server`;
`--kill-others` beendet die übrigen Entwicklungsserver, wenn einer endet.

| App    | Port | Adresse                               |
| ------ | ---: | ------------------------------------- |
| Client | 3000 | `http://localhost:3000`               |
| Admin  | 3001 | `http://localhost:3001`               |
| Server | 3002 | `http://localhost:3002/api/v1/health` |

Die Startpunkte benötigen keine Umgebungsvariablen oder Zugangsdaten. Die
Werte in `.env.example` sind derzeit nicht eingelesen: `NEXT_PUBLIC_API_BASE_URL`
ist für künftige Browser-API-Aufrufe vorgesehen; Firebase-Projekt-ID und
Emulator-Adressen sind Platzhalter für die späteren Firebase-Issues. Es läuft
kein Emulator und es gibt noch keinen Firebase-, FCM- oder Geocoder-Adapter.
Der Health-Aufruf bestätigt ausschließlich die Erreichbarkeit des Serverprozesses.

## Vorhandener Ablauf: CI

`.github/workflows/ci.yml` läuft für Pull Requests mit Ziel `master` und Pushes
auf `master`. Auf einem Ubuntu-Runner werden Node.js 22.13.0 und die gesperrten
Abhängigkeiten aus `package-lock.json` verwendet. Lint, Typecheck, Tests und
Build laufen in dieser Reihenfolge. Der Workflow erhält ausschließlich
`contents: read`; er verwendet keine Secrets, Firebase-Verbindungen oder
Benachrichtigungsaufrufe.

```mermaid
sequenceDiagram
  autonumber
  actor Developer as Projektbearbeiter
  participant Npm as npm
  participant Manifest as package.json
  participant Prettier as Prettier
  participant Files as Repository-Dateien

  Developer->>Npm: npm run format
  Npm->>Manifest: Script "format" lesen
  Manifest-->>Npm: prettier --write .
  Npm->>Prettier: Repository formatieren
  Prettier->>Files: Dateien finden und Ignore-Regeln lesen
  Note over Prettier,Files: .prettierignore schließt private Schulquellen und .codex-Werkzeugdateien aus
  Prettier->>Files: unterstützte Dateien formatieren und Änderungen schreiben
  Prettier-->>Npm: Ergebnis und Exit-Code
  Npm-->>Developer: Formatierungsergebnis
```

`npm run format:check` führt `prettier --check .` aus und prüft die Formatierung,
ohne die Dateien zu schreiben. Die tatsächlichen npm-Skripte sind in
[`package.json`](../../package.json) definiert.

## Vorhandene Analysehilfe: Graphify

Die projektbezogene Graphify-Codex-Skill liegt unter
`.codex/skills/graphify/SKILL.md`; `.codex/hooks.json` registriert den Aufruf
`graphify hook-check`. Die Referenzdateien unter
`.codex/skills/graphify/references/` sind im aktuellen Worktree als gelöscht
ausgewiesen und waren bereits vor der B01-Änderung lokale Änderungen. Sie
wurden nicht verändert. Im aktuellen Repository wurde kein Knowledge Graph
erzeugt. Es gibt keine Anwendungsquellen, deren Funktionsaufrufe Graphify
derzeit abbilden könnte.

Ein späterer Graphlauf ist eine Entwickleranalyse und keine Produktfunktion.
Vor einem solchen Lauf müssen private Dateien unter `_docs/_school/`
ausgeschlossen bleiben. Graph-Ausgaben sind keine Laufzeitkomponenten und
ersetzen keine Prüfung der tatsächlichen Quelltexte.
