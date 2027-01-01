# Repository instructions — OpenWarnDE 2.0

Diese Anweisungen gelten für das gesamte Repository.

**Verbindlich:** Lies vor jeder Implementierung die vollständigen Regeln in
[`_PROJECT/AGENTS.md`](_PROJECT/AGENTS.md). Diese Datei konkretisiert die
repositoryweiten Regeln; sie ist auch für Arbeiten außerhalb von `_PROJECT/`
anzuwenden. Lies anschließend die zum Auftrag passenden Projektdateien.

- Arbeite issuebezogen und inkrementell; keine Sammelimplementierung des gesamten MVP.
- Erhalte vorhandene Git-Historie und Nutzeränderungen. Kein Force-Push, keine
  künstliche Rekonstruktion historischer Aktivitäten und keine Remote-Schreibzugriffe ohne Freigabe.
- Die abgegebene Soll-/Ist-Analyse ist abgeschlossen. Die Originalquellen in
  `_docs/_school/` sind unverändert zu erhalten.
- Aktueller Fokus: M1 – Technische Projektgrundlage. M2 folgt nach erfülltem M1.
- Beachte die Modulgrenzen, Tests und Sicherheitsregeln aus `_PROJECT/03_SOFTWAREARCHITEKTUR.md`.
- Verwende keine produktiven Warnungen, echten Push-Zielgruppen oder Secrets in Tests.
- Dokumentiere tatsächlich ausgeführte Prüfungen und offene Blocker; keine erfundenen Nachweise.

Einstieg: [Projektübersicht](_PROJECT/00_PROJEKTSTART.md) |
[Issue-Backlog](_PROJECT/02_ISSUES.md) |
[Codex-Auftrag](_PROJECT/04_CODEX_AUFTRAG.md).

## GitHub-Branch-Regeln

Für OpenWarnDE 2.0 ist `master` die Entwicklungsbasis und das Ziel aller
Pull Requests. Der historische Branch `main` bleibt unangetastet; keine
Änderungen, Merges, Löschungen, Umbenennungen oder Historienübernahmen.

## Code Formatierung (muss immer ausgeführt werden nach Änderungen)

Führe "npm run format" aus um den Code in das gewünchte Format zu bringen.

