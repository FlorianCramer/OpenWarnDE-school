# REPOSITORYÜBERSICHT (IST-STAND)

**Planungsbezug:** B01 – Repository und Architekturgrenzen vorbereiten

**Stand der Aufnahme:** 2027-01-01

Dieses Diagramm beschreibt Dateien und Bereiche, die im aktuellen Repository
vorhanden sind. Es nimmt keine Zielordner als implementiert vorweg.

## B01 – Inventar und Architekturorte

Ausgangsstand der B01-Arbeit: Commit
`ead23485c94042cf819fef6b02d8c4c03aa4732c` auf
`chore/1-repository-foundation`, Tracking-Branch
`origin/chore/1-repository-foundation`. Das Remote lautet
`https://github.com/FlorianCramer/OpenWarnDE-school.git`. Das Root-Lockfile ist
`package-lock.json`; `package.json` enthält derzeit Prettier sowie `format` und
`format:check`, aber keine App-, Test-, Lint- oder Build-Skripte.

Im aktuellen Branch gibt es noch keinen Produktcode und keine Verzeichnisse
`client/`, `admin/`, `server/` oder `packages/`. Das ist der dokumentierte
Ausgangsstand für B02, keine Behauptung, dass solche Module bereits
implementiert sind. Für die spätere Struktur gelten die Zielpfade in
[`_PROJECT/03_SOFTWAREARCHITEKTUR.md`](../../_PROJECT/03_SOFTWAREARCHITEKTUR.md):

| Zielort            | Verantwortung und Grenze                                                                                                       |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `client/`          | Öffentliche Kartenoberfläche und nutzerinitiierte Funktionen; keine Server- oder Admin-SDK-Imports.                            |
| `admin/`           | Verwaltungsoberfläche; geschützte Fachzugriffe ausschließlich über die versionierte API.                                       |
| `server/`          | Versionierte HTTP-Routen, Guards, Anwendungsfälle und Infrastrukturadapter im modularen Monolithen; keine UI-Imports.          |
| `packages/shared/` | Plattformneutrale, JSON-kompatible öffentliche DTOs und Verträge; keine Firebase-Modelle, Secrets oder Laufzeitabhängigkeiten. |

Fachmodule im Server verwenden andere Module nur über öffentliche Verträge.
Route Handler bleiben Transportgrenzen; Fachlogik und Datenzugriff liegen in
Services beziehungsweise passenden Adaptern. Die Ordner werden erst mit B02
und tatsächlich benötigtem Code angelegt, nicht als leere Platzhalter.

Der lokale Git-Verweis `origin/HEAD` zeigt auf `main`; GitHub bestätigt per
Repository-Lesezugriff `master` als Default-Branch. Der lokale Verweis ist damit
nicht maßgeblich und wurde nicht verändert. Auf dem Arbeitsbranch waren vor
B01 acht lokale Löschungen unter `.codex/skills/graphify/references/` vorhanden;
sie wurden bei dieser Bestandsaufnahme nicht verändert.
`npm run format` kann den verweigerten Verzeichniszugriff derzeit nicht
überspringen und endet mit `EPERM`; die geänderten B01-Dokumente wurden separat
mit Prettier formatiert und geprüft.

Ein separater, freigegebener OpenWarnDEV-Quellstand ist in diesem Checkout
nicht konfiguriert. Wiederverwendung daraus konnte daher nicht verifiziert
werden. Der historische Branch `main` enthält zwar Client-, Admin- und
Serverdateien, wird laut Projektregeln aber nicht geändert oder mit `master`
zusammengeführt und wurde nicht als OpenWarnDEV-Quelle eingestuft. Sein
Git-Baum enthält außerdem `_school/`-Dateien. Deren Inhalte wurden nicht
geöffnet. Da das Repository öffentlich ist, besteht hier ein zu prüfender
Datenschutz-/Veröffentlichungsbefund; Historienänderungen oder Änderungen an
`main` sind nicht Teil von B01.

GitHub-Issue #1 wurde lesend mit dem lokalen B01-Auftrag abgeglichen. Titel,
Planungs-ID, M1, Labels und offene Status stimmen. Der GitHub-Katalog ist laut
Lesezugriff bereits synchronisiert; es wurden keine Remote-Metadaten geändert.

```mermaid
flowchart TB
  subgraph Repo["OpenWarnDE-school – aktueller Repository-Stand"]
    RootRules["AGENTS.md<br/>Root-Regeln und Architektur-Dokumentationspflicht"]
    Contributing["CONTRIBUTING.md<br/>Beitragsworkflow"]
    Readme["README.md<br/>Projektübersicht und Dokumentationslinks"]
    Package["package.json + package-lock.json<br/>npm / Prettier"]
    Prettier[".prettierrc + .prettierignore"]
    Gitignore[".gitignore<br/>Ausschlüsse und lokale Dateien"]
    License["LICENSE.md"]

    subgraph ProjectDocs["_PROJECT/ – verbindliche Projektplanung"]
      ProjectRules["AGENTS.md"]
      Start["00_PROJEKTSTART.md"]
      Github["01_GITHUB_SETUP.md"]
      Issues["02_ISSUES.md<br/>B01–D04 Backlog"]
      TargetArchitecture["03_SOFTWAREARCHITEKTUR.md<br/>verbindliche Zielarchitektur"]
      CodexOrder["04_CODEX_AUFTRAG.md"]
    end

    subgraph Docs["_docs/ – technische Dokumentation"]
      RepoDiagram["architecture/01_REPOSITORY.md"]
      FunctionFlow["architecture/02_SOFTWAREFUNKTION.md"]
      ArchitectureText["architecture/03_ARCHITEKTURBESCHREIBUNG.md"]
      CodeStyle["CODESTYLE.md"]
      SchoolSources["_school/ (lokal, privat)<br/>Originalquellen; nicht veröffentlichen"]
    end

    subgraph GitHubFiles[".github/ – GitHub-Vorlagen"]
      IssueTemplates["ISSUE_TEMPLATE/*"]
      PullTemplate["pull_request_template.md"]
    end

    subgraph CodexTools[".codex/ – projektbezogene Agentenwerkzeuge"]
      GraphifySkill["skills/graphify/SKILL.md<br/>Referenzdateien im Worktree gelöscht"]
      GraphifyHook["hooks.json<br/>Graphify PreToolUse hook-check"]
    end

    MissingApps["client/ · admin/ · server/ · packages/<br/>aktuell nicht vorhanden"]
  end

  RootRules --> ProjectRules
  RootRules --> RepoDiagram
  RootRules --> FunctionFlow
  RootRules --> ArchitectureText
  RootRules --> CodeStyle
  Readme --> RepoDiagram
  Readme --> FunctionFlow
  Readme --> ArchitectureText
  RepoDiagram --> TargetArchitecture
  FunctionFlow --> TargetArchitecture
  ArchitectureText --> TargetArchitecture
  Issues --> Github
  Issues --> TargetArchitecture
  ProjectRules --> Issues
  ProjectRules --> TargetArchitecture
  CodexOrder --> Issues
  CodexOrder --> TargetArchitecture
  Package --> Prettier
  GraphifyHook --> GraphifySkill
  GraphifySkill -. "Analysewerkzeug; aktuell kein Projektgraph" .-> MissingApps
  SchoolSources -. "lokal geschützt; ausgeschlossen aus öffentlichen Artefakten" .-> Docs
```

## Vorhandene Bereiche

| Bereich                  | Aktueller Inhalt und Verantwortung                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Root-Dateien             | Agentenregeln, Projektübersicht, Beitragsworkflow, Lizenz und npm-/Prettier-Konfiguration.                                                       |
| `_PROJECT/`              | Projektstatus, GitHub-Workflow, Issues, Zielarchitektur und Implementierungsauftrag.                                                             |
| `_docs/architecture/`    | Diese drei Dokumente zum tatsächlichen Repository, zu vorhandenen Softwarefunktionen und zur aktuellen Architektur.                              |
| `_docs/CODESTYLE.md`     | Vorgaben zu Code, Struktur, Sicherheit, Tests und Dokumentation.                                                                                 |
| `_docs/_school/`         | Private lokale Originalquellen, sofern vorhanden. Sie sind unverändert zu erhalten und dürfen nicht in öffentliche Artefakte aufgenommen werden. |
| `.github/`               | Issue-Vorlagen und Pull-Request-Vorlage. Ein CI-Workflow ist aktuell nicht vorhanden.                                                            |
| `.codex/`                | Projektbezogene Graphify-Skill, Referenzen und Hook-Konfiguration; keine Anwendungslaufzeit.                                                     |
| `package.json`           | Privates npm-Paket mit Prettier und `format`/`format:check`. Es gibt keine Anwendungs-, Test-, Lint- oder Build-Skripte.                         |
| `.git/`, `node_modules/` | Lokale Git-Metadaten bzw. installierte npm-Abhängigkeiten; keine fachlichen Module.                                                              |

Die Verzeichnisse `client/`, `admin/`, `server/` und `packages/` existieren im
aktuellen Arbeitsstand nicht. Die verbindliche Zielstruktur und fachlichen
Grenzen stehen in [`_PROJECT/03_SOFTWAREARCHITEKTUR.md`](../../_PROJECT/03_SOFTWAREARCHITEKTUR.md).
