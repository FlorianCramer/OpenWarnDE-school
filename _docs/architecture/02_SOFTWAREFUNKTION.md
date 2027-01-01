# VORHANDENE SOFTWAREFUNKTIONEN (IST-STAND)

**Planungsbezug:** B01 – Repository und Architekturgrenzen vorbereiten

**Stand der Aufnahme:** 2027-01-01

## Anwendungsstatus

Das Repository enthält derzeit keine Client-, Admin- oder Backend-Anwendung.
Es gibt daher noch keine implementierten Produkt-Use-Cases, HTTP-Endpunkte,
Fachservices, Datenbankzugriffe oder Laufzeit-Aufrufketten zu dokumentieren.
Die geplanten Warnungs-, Karten-, Authentifizierungs- und Push-Abläufe stehen
als Zielvorgaben in [`_PROJECT/03_SOFTWAREARCHITEKTUR.md`](../../_PROJECT/03_SOFTWAREARCHITEKTUR.md);
sie werden hier nicht als aktuelle Softwarefunktion dargestellt.

## Vorhandener Ablauf: Repository formatieren

Derzeit ist `npm run format` der einzige definierte npm-Befehl, der Dateien im
Repository bearbeitet. Das folgende Sequenzdiagramm zeigt diesen aktuellen
Entwicklungswerkzeug-Ablauf.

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
