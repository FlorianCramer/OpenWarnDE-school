# GitHub – Repository vorbereiten

## 1. Ziel und Ausgangslage

GitHub dient als nachvollziehbarer Nachweis des Projektprozesses. Jede fachliche
Änderung ist einem Issue, einem Meilenstein, einem Pull Request und realen
Prüfergebnissen zuordenbar. Der Projektbearbeiter arbeitet allein; die Regeln
sollen Qualität sichern, nicht unnötige Bürokratie erzeugen.

Dieses Dokument definiert das Repository-Setup und die laufende
Projektverwaltung. Der aktuelle Stand und echte GitHub-IDs sind im
Issue-Mapping in `02_ISSUES.md` zu erfassen.

## 2. Repository-Basis

- Bestehendes Repository und Git-Historie zuerst prüfen: Remote, Default-Branch,
  offene PRs, bestehende Issues, Labels, Milestones, Worktree, Lockfile und
  vorhandene Workflows. Keine unüberlegte Neuinitialisierung und keine Löschung.
- `master` ist Entwicklungs- und PR-Zielbranch. `main` ist ein unabhängiger
  historischer Testbranch und bleibt vollständig unverändert.
- Keine Commits, Pushes, Merges, Löschungen oder Umbenennungen auf `main`;
  keine Zusammenführung der Historien. Arbeitsbranches ausschließlich von
  `master` ableiten.
- Issues aktivieren. Zugriff auf schulische Originaldokumente beschränken, da
  diese personenbezogene Daten enthalten. Keine persönlichen Angaben in Issues,
  Commits, PRs oder Logs. Öffentliches Repository erst nach Freigabe bereinigter
  Inhalte; bereits publizierte sensible Daten als Sicherheitsvorfall behandeln.
- Ergänzen: README (Zweck, aktueller Umfang und Projektstatus), .gitignore,
  AGENTS.md, _PROJECT/ (Schuloriginale bleiben lokal und unveröffentlicht),
  .github/ISSUE_TEMPLATE/, .github/pull_request_template.md.
- Lizenz nicht eigenmächtig festlegen oder ändern; vorhandene Lizenz sowie
  Rechte an übernommenen Komponenten und Kartenattribution beachten.
- Keine produktiven Firebase-Schlüssel, Service-Accounts, Tokens,
  privaten .env-Dateien, node_modules oder Build-Artefakte committen.
  .env.example mit Platzhaltern einchecken.

## 3. Labels (Soll-Katalog)

Einheitliche englische Labels, deutsche Issue-Beschreibungen. Je Issue genau ein
`type:`, ein `area:`, ein `priority:`; weitere Bereiche nur bei konkretem
Bedarf. Statuslabels sind Ausnahmen. Der Meilenstein wird als GitHub-Feld
gesetzt, nicht nochmals als Label. Farben sind Vorschläge ohne #.

| Label                 | Farbe  | Bedeutung                                              |
| --------------------- | ------ | ------------------------------------------------------ |
| type:feature          | 1D76DB | Neue fachliche Funktion                                |
| type:chore            | BFDADC | Projektkonfiguration, Infrastruktur, technische Arbeit |
| type:bug              | D73A4A | Nachgewiesener Fehler                                  |
| type:test             | 0E8A16 | Test- und Abnahmeaufgaben                              |
| type:docs             | 0075CA | Dokumentation                                          |
| area:repo             | 5319E7 | Repository, GitHub, CI, Workspace                      |
| area:client           | 0052CC | Öffentlicher Client, responsive/mobile Nutzung         |
| area:map              | 1D76DB | Kartenfunktionen, Standort, Suche                      |
| area:admin            | 7057FF | Verwaltungsoberfläche                                  |
| area:backend          | 0366D6 | Module, API, Datenhaltung, Provider                    |
| area:security         | B60205 | Authentifizierung, Rechte, Datenschutz                 |
| area:qa               | 0E8A16 | Übergreifende Qualitätssicherung und Abnahme           |
| area:docs             | C5DEF5 | Benutzer-, Entwickler- und Schulprojektdokumentation   |
| priority:p0           | B60205 | Kritisch / zwingend für nächsten Meilenstein oder MVP  |
| priority:p1           | FBCA04 | Wichtig / regulär geplanter Umfang                     |
| priority:p2           | D4C5F9 | Optional / nachrangig, keine Muss-Anforderung          |
| status:blocked        | E99695 | Bearbeitung durch konkreten Blocker verhindert         |
| status:needs-decision | F9D0C4 | Technische oder organisatorische Entscheidung nötig    |

Vorhandene passende Labels bevorzugt wiederverwenden oder nach Prüfung
umbenennen; keine beliebigen Standardlabels löschen. Status für offen/erledigt
über Issue-/PR-Zustand abbilden. Bei Nutzung eines optionalen GitHub Projects:
`Backlog → Ready → In Progress → In Review → Done`; kein zweites manuelles
Statussystem über Labels pflegen.

## 4. Meilensteine

| GitHub-Titel (exakt)             | Phase | Aufwand | Ziel/Zustand                                                                                         |
| -------------------------------- | ----- | ------: | ---------------------------------------------------------------------------------------------------- |
| M0 - Analyse und Planung         | 1–4   |    30 h | Abgegeben; Meilenstein als abgeschlossen dokumentieren, ohne rückwirkende Issues oder Zeitnachweise. |
| M1 - Technische Projektgrundlage | 5     |     6 h | **Aktuell.** Repo, Modulgerüst, Entwicklungsumgebung und CI sind nutzbar.                            |
| M2 - MVP-Implementierung         | 6     |    22 h | F01–F08 lauffähig; Soll-Anforderungen soweit geplant nachweisen.                                     |
| M3 - Qualitätssicherung          | 7     |     6 h | Testfälle, automatisierte/manuelle Tests, Fehlerbehebung, Protokolle.                                |
| M4 - Abnahme und Korrekturen     | 8     |     4 h | Abnahmekriterien geprüft, Korrekturen erneut getestet, Abweichungen offen dokumentiert.              |
| M5 - Projektdokumentation        | 9     |    12 h | End-User-, Entwickler- und Schulprojektdokumentation mit echten Nachweisen.                          |

Keine erfundenen Terminangaben. M1–M5 zunächst offen; nur M1 in Bearbeitung.
Meilenstein-Fälligkeiten durch den Projektbearbeiter anhand des bestätigten
Turnus und des tatsächlichen Stands festlegen. Projektantrag: Ende 24.01.2027.
Ein Meilenstein wird erst nach seinen Kriterien und tatsächlicher Prüfung
geschlossen, nicht nur wegen eines erreichten Datums.

## 5. Issues erstellen und verwalten

- Backlog aus `02_ISSUES.md` übernehmen, beginnend mit M1. Die Codes B01,
  I01 usw. sind stabile **Planungs-IDs**, keine GitHub-Issue-Nummern.
- Titel z. B. `[B01] Repository strukturieren und Architekturgrenzen festlegen`.
- Je Issue Beschreibung, Nicht-Ziele bei Bedarf, Quelle/Anforderungen,
  Abhängigkeiten, Schätzung und prüfbare Abnahmekriterien übernehmen.
- Milestone und Labels laut Issue-Katalog setzen. Vor Anlage nach Planungs-ID
  suchen; bestehende passende Issues aktualisieren, nicht duplizieren.
- Echte Nummern und URLs nach Anlage in einem Mapping in
  `_PROJECT/02_ISSUES.md` oder einer kleinen ergänzenden Mapping-Datei erfassen.
  Abhängigkeiten als echte Issue-Links in die Beschreibungen eintragen.
- Keine Jobs aus M2 vor freigegebenem M1-Gate. Ein Blocker erhält Ursache und
  nächste Handlung; nicht kommentarlos schließen. Neue Fehler als type:bug
  mit Reproduktion und Bezug zum betroffenen Anforderungs-/Implementierungsissue.

### Issue-Vorlage (`.github/ISSUE_TEMPLATE/task.md`)

```markdown
---
name: Projektaufgabe
about: Implementierungs-, Infrastruktur-, Test- oder Dokumentationsauftrag
title: "[PLAN-ID] "
labels: ""
---

## Ziel / Kontext

## Umfang / Nicht-Ziele

## Anforderungen / Quelle

## Abhängigkeiten

## Planaufwand

- Schätzung: ___ h

## Abnahmekriterien

- [ ] ...

## Prüfung / Nachweise

- Erwartete Prüfungen:
- Tatsächliche Ergebnisse (bei Abschluss ergänzen):

## Abweichungen / Offene Punkte
```

Eine Bug-Vorlage kann Reproduktion, Erwartung, Ist-Verhalten, Umgebung und
Prüfnachweis enthalten. Keine vertraulichen Logdaten einfügen.

## 6. Branch- und Commit-Strategie

Leichtgewichtiger GitHub Flow: ein kurzlebiger Branch pro Issue, `master` bleibt
möglichst jederzeit buildbar. `main` bleibt historisch und unangetastet. Kein
langlebiger develop-Branch ohne konkreten Nutzen.

| Zweck         | Branch-Beispiel               |
| ------------- | ----------------------------- |
| Feature       | `feat/123-map-view`           |
| Fehler        | `fix/124-location-permission` |
| Einrichtung   | `chore/125-workspace-setup`   |
| Tests         | `test/126-auth-guards`        |
| Dokumentation | `docs/127-api-guide`          |

123–127 sind reine Beispiele. Immer echte GitHub-Nummer verwenden.
Ohne GitHub-Zugriff kann lokal mit Planungs-ID gearbeitet werden, z. B.
`chore/B01-repository-structure`; nicht behaupten, es existiere ein Issue #B01.

**Conventional Commits** mit englischer Kurzbeschreibung:
`<type>(<scope>): <imperative summary>`. Typen: feat, fix, chore, refactor,
test, docs, ci, build. Scope fachlich wählen (repo, map, client, admin, auth,
warnings, notifications, api, docs). Reale Issue-Verknüpfung im Commit-Body:
`Refs #123`. Keine Schein-Referenzen.

```text
chore(repo): configure workspace and shared TypeScript settings

Refs #125
```

- Ein Commit umfasst einen abgeschlossenen, nachvollziehbaren Änderungsschritt.
  Bei Migrationen z. B. mechanische Übernahme von fachlichen Änderungen trennen.
- Vor Commit: Diff, Status, Secrets prüfen; nur passende Dateien stagen.
- Keine WIP-/Debug-Commits in `master`, keine „update“, „fix stuff“ oder leeren
  Nachweis-Commits. Nicht für jede einzelne Datei künstlich committen.
- Keine fremde Historie umschreiben, keine Backdating- oder Force-Push-Aktionen.
  KI-Unterstützung wahrheitsgemäß kennzeichnen, falls für das Schulprojekt
  erforderlich; nie fremde Urheberschaft oder menschliche Reviews vortäuschen.
- Lokale Commits und Branchwechsel nur, wenn der Projektbearbeiter sie
  ausdrücklich autorisiert hat; Remote-Push, PR-Anlage, Merge und
  Einstellungsänderungen ebenfalls nur im freigegebenen Umfang. Keine anderen
  Issues nebenbei bearbeiten.

## 7. Pull Requests und lineare Historie

1. Issue auswählen, Abhängigkeiten prüfen, ggf. Bearbeitungsstatus setzen.
2. Von aktuellem `master` Issue-Branch erstellen, Funktion und Tests implementieren.
3. Lokale Prüfungen ausführen, nachvollziehbare Commits erstellen.
4. PR mit Conventional-Commit-Titel und echter Issue-Verknüpfung öffnen.
   `Closes #123` nur wenn der PR das vollständige Issue erfüllt. Ansonsten
   `Refs #123`; das Issue bleibt offen. Der Abschluss erfolgt beim Merge in
   den Default-Branch bzw. nach zusätzlicher manueller Abnahme.
5. CI und eigene Diff-Review durchführen. Falls keine zweite Person beteiligt
   ist, dies als Selbstprüfung benennen; keine zweite Review vortäuschen.
6. Nutzerfreigabe einholen, PR als **Squash Merge** in `master` integrieren.
   PR-Titel als sprechenden Squash-Commit-Titel verwenden; Issue-Referenz und
   relevante Entscheidung im Body behalten. So bleibt `master` linear und pro
   Issue nachvollziehbar; Details befinden sich im PR-Verlauf. Feature-Branch
   nach Merge löschen (nicht offene Arbeitsbranches).
7. Issue und Milestone überprüfen, Nachweise ergänzen. Teilweise umgesetzte
   Aufgaben nicht automatisch als erledigt schließen.

### PR-Vorlage (`.github/pull_request_template.md`)

```markdown
## Zusammenfassung

- ...

## Issue

Refs #___
<!-- Nur bei vollständiger Umsetzung durch Closes #___ ersetzen. -->

## Anforderungen / Architektur

- Betroffene F-/NF-IDs:
- Schnittstellen oder Entscheidungen:

## Tatsächlich ausgeführte Prüfungen

- [ ] lint
- [ ] typecheck
- [ ] test
- [ ] build
- Manuelle Prüfung / nicht ausgeführt mit Begründung:

## Abweichungen / Risiken / Nacharbeit

- ...

## Review

- [ ] Diff selbst geprüft; keine Secrets oder fachfremden Änderungen.
- [ ] Abnahmekriterien nachvollzogen.
```

## 8. Branch-Regeln / Schutz

Soweit Tarif, Repository und Berechtigungen dies unterstützen:

- Default-Branch per Ruleset oder Branch Protection schützen: Änderungen über
  PR; Force-Pushs und Branch-Löschung verhindern.
- Lineare Historie und Squash Merge bevorzugen; Merge-Commit- und Rebase-Merge-
  Optionen deaktivieren, falls das zur bestehenden Repo-Strategie passt.
- Required Status Checks erst aktivieren, **nachdem** der Workflow einmal
  erfolgreich gelaufen ist und die tatsächlichen Check-Namen feststehen.
  Typischer Check: `quality` für install/lint/typecheck/test/build.
- Keine obligatorische Fremdfreigabe in einem Einzelprojekt erzwingen, falls
  keine reviewerberechtigte Person verfügbar ist. Selbstprüfung dokumentieren;
  vorhandene strengere Organisationsregeln nicht eigenmächtig abschwächen.
- Nicht unnötig Administratoren aussperren. Ist eine Schutzfunktion nicht
  verfügbar, die Konvention als manuellen Prozess dokumentieren.

## 9. CI / Automatisierung

- Workflow `.github/workflows/ci.yml`: auf PRs gegen Default-Branch und Push
  auf Default-Branch; reproduzierbare Lockfile-Installation, lint, typecheck,
  test, build. Abgesicherte, kompatible Node-Version aus der Projektkonfiguration.
- Minimale Workflow-Berechtigungen (z. B. contents: read). Keine Secrets für
  untrusted PRs; keine produktive Firebase-Verbindung. Emulator/Mocks.
- Keine automatischen produktiven Deployments oder Push-Versände.
- Aktuelle CI-Check-Namen und Ergebnisse am Issue/PR nachvollziehbar halten.
- GitHub Actions-Ausfall / nicht verfügbare Credentials unterscheiden von
  fehlschlagenden Tests. Rote CI nicht als Erfolg ausgeben.

## 10. Projekt- und Versionsnachweis

Pro Issue: Anforderungen, Planaufwand, Ist-Aufwand soweit vom Bearbeiter erfasst,
Änderungsumfang, Entscheidung (ggf. ADR), Tests, PR und Blocker.
In `_docs/implementation-log.md` kurze Fakteneinträge mit Datum und realen Links.
Keine automatische Erfindung menschlicher Arbeitszeiten. Milestone-Übersicht
und PR-Verlauf bilden zusammen den prüfbaren Projektprozess.

Nach M1 optional `v0.1.0-alpha.1`, nach geprüfter MVP-Abnahme optional
`v0.1.0` als Tag/Pre-Release mit Release Notes; keine Veröffentlichung ohne
Freigabe. Ein Tag ist ein technischer Stand, kein Ersatz für die schulische Abnahme.

## 11. Setup-Abschlusscheck

- [ ] Sichtbarkeit und Umgang mit Schulquellen geprüft.
- [ ] Bestehende Historie und Einstellungen inventarisiert.
- [ ] Labels und Meilensteine vorhanden bzw. abgeglichen.
- [ ] Issue-Backlog ohne Duplikate erfasst und M1 zugeordnet.
- [ ] Reale Issues und Abhängigkeiten verlinkt.
- [ ] Issue-/PR-Vorlagen vorhanden.
- [ ] CI eingerichtet und Schutzregeln nach erfolgreichem Lauf geprüft.
- [ ] Merge-Strategie und Freigabeprozess festgelegt.
- [ ] M0 als abgegeben dokumentiert; keine fiktive historische Aktivität.

## 12. Projektverwaltung

Die Projektverwaltung erfolgt ausschließlich über GitHub Issues, Labels und
Milestones. Für dieses Repository wird ausdrücklich kein GitHub Project, Board,
Roadmap, benutzerdefiniertes Project-Feld oder Project-Automatisierung angelegt.

## 13. Zielkonfiguration und verifizierter Stand

- Ziel: Sichtbarkeit `public`; Issues aktiviert.
- Ziel: `master` als Default-Branch, geschützt gegen Force-Push und unbeabsichtigte
  Löschung. Pull Requests zielen ausschließlich auf `master`.
- Ziel: Squash als einzige Merge-Strategie; gemergte Feature-Branches werden
  automatisch gelöscht.
- Statusprüfungen werden erst nach Einrichtung und erfolgreichem Lauf der CI
  als erforderlich gesetzt.
- Projekt-Issues tragen einen Planungs-ID, vollen Auftrag, Anforderungen,
  Aufwand, Abhängigkeiten, Abnahmekriterien, Qualitätssicherung, Labels und
  Milestone und werden `FlorianCramer` zugewiesen.
- Schulische Originaldokumente bleiben lokal. Sie sind nicht Bestandteil
  öffentlicher Dateien oder Issue-/PR-Texte.

Verifizierter GitHub-Stand am 2027-01-01 (Read-only-Abgleich): Repository ist öffentlich, Issues sind aktiv und `master` ist Default-Branch. Squash ist erlaubt; Merge-Commit und Rebase-Merge sind deaktiviert. Die automatische Löschung gemergter Head-Branches ist aktiviert.

Das aktive Repository-Ruleset `master` verhindert Branch-Löschung und Force-Pushes, fordert aber eine Review-Freigabe und erlaubt laut API Merge, Squash und Rebase. Damit weicht es von der vorgesehenen Einzelprojekt-Konfiguration ab. Die klassische Branch-Protection-API war für die verbundene GitHub-Integration nicht lesbar (HTTP 403). Diese manuelle Regel wurde nicht geändert.

Alle Issues #1–#25 sind offen, `FlorianCramer` zugewiesen und den vorgesehenen Meilensteinen M1–M5 zugeordnet. Die 18 Projektlabels existieren; Issue #1 trägt seine drei Soll-Labels, Issues #2–#25 tragen derzeit keine Projektlabels. Die Issue-Titel und -Beschreibungen enthalten Encoding-Schäden (alle 25 Beschreibungen; Titel #2, #4, #14, #15, #16 und #21). Korrekturen und fehlende Label-Zuordnungen wurden durch die automatische Freigabeprüfung für öffentliche GitHub-Schreibaktionen blockiert.

Der Zustand von M0 und das Vorhandensein eines bestehenden GitHub Projects ließen sich über die verfügbare Leseintegration nicht verifizieren. In dieser Bearbeitung wurde kein Project angelegt. `main` blieb unverändert.
