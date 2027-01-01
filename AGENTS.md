# AGENTS.md - OpenWarnDE 2.0

## 1. Geltungsbereich

Diese Anweisungen gelten verbindlich für das gesamte Repository und
alle darin arbeitenden KI- und Coding-Agents.

**Vor Beginn jeder Aufgabe ist die vollständige
[_PROJECT/AGENTS.md](_PROJECT/AGENTS.md) zu lesen.**

Diese Datei konkretisiert die repositoryweiten Anweisungen und gilt
auch für Arbeiten außerhalb des Verzeichnisses `_PROJECT/`.

Lies anschließend alle für den jeweiligen Auftrag relevanten
Projektdateien. Beginne keine Implementierung ohne ausreichenden
Projektkontext.

## 2. Verbindliche Projektgrundlagen

| Dokument                                                                 | Zweck                                           |
| ------------------------------------------------------------------------ | ----------------------------------------------- |
| [_PROJECT/AGENTS.md](_PROJECT/AGENTS.md)                                 | Detaillierte Arbeitsanweisungen                 |
| [_PROJECT/00_PROJEKTSTART.md](_PROJECT/00_PROJEKTSTART.md)               | Projektübersicht und Projektstatus              |
| [_PROJECT/01_GITHUB_SETUP.md](_PROJECT/01_GITHUB_SETUP.md)               | GitHub-Konfiguration und Entwicklungsworkflow   |
| [_PROJECT/02_ISSUES.md](_PROJECT/02_ISSUES.md)                           | Aufgaben, Abhängigkeiten und Akzeptanzkriterien |
| [_PROJECT/03_SOFTWAREARCHITEKTUR.md](_PROJECT/03_SOFTWAREARCHITEKTUR.md) | Architektur und technische Vorgaben             |
| [_PROJECT/04_CODEX_AUFTRAG.md](_PROJECT/04_CODEX_AUFTRAG.md)             | Übergeordneter Implementierungsauftrag          |
| [CONTRIBUTING.md](CONTRIBUTING.md)                                       | Entwicklungs- und Beitragsrichtlinien           |

Die Projektvorgaben bilden die verbindliche Grundlage für sämtliche
Arbeiten.

Die bereits eingereichte Analyse- und Planungsphase ist abgeschlossen.
Fachliche Anforderungen, Projektumfang und geplante Aufwandsschätzungen
dürfen nicht eigenmächtig verändert werden.

Bei widersprüchlichen Vorgaben ist der Konflikt offenzulegen, bevor
betroffene Änderungen vorgenommen werden.

## 3. Projektstatus und Meilensteine

| Milestone | Beschreibung                        |
| --------- | ----------------------------------- |
| M0        | Analyse und Planung - abgeschlossen |
| M1        | Technische Projektgrundlage         |
| M2        | MVP-Implementierung                 |
| M3        | Qualitätssicherung                  |
| M4        | Abnahme und Korrekturen             |
| M5        | Projektdokumentation                |

Der initiale Implementierungsfokus liegt auf **M1 - Technische
Projektgrundlage**.

Ermittle vor jeder Aufgabe den tatsächlichen Projektfortschritt anhand
der GitHub-Issues und der lokalen Projektdokumentation.

Beginne nachfolgende Meilensteine erst, wenn deren Voraussetzungen
erfüllt sind.

- Arbeite issuebezogen und inkrementell.
- Berücksichtige vorhandene Abhängigkeiten.
- Implementiere nicht eigenständig das gesamte MVP.
- Vermeide Änderungen außerhalb des beauftragten Umfangs.
- Erweitere den Projektumfang nicht ohne ausdrückliche Freigabe.

## 4. Issue-Management

GitHub Issues sind die zentrale Grundlage der Aufgabenverwaltung.

Vor Beginn einer Implementierung:

1. Lies das zugehörige GitHub-Issue vollständig.
2. Prüfe die Planungs-ID und den zugehörigen Milestone.
3. Prüfe Anforderungen, Abhängigkeiten und Akzeptanzkriterien.
4. Ermittle den aktuellen Implementierungsstand.
5. Leite daraus den konkreten Arbeitsumfang ab.

Während der Bearbeitung:

- Halte dich an den definierten Issue-Umfang.
- Berücksichtige die vorgesehenen Labels und Prioritäten.
- Dokumentiere relevante Entscheidungen und Abweichungen.
- Aktualisiere den Bearbeitungsstatus nachvollziehbar.
- Erfinde keine Fortschritte oder abgeschlossenen Arbeitsschritte.

Nach erfolgreicher Bearbeitung:

- Prüfe sämtliche Akzeptanzkriterien.
- Führe die erforderlichen Qualitätsprüfungen durch.
- Aktualisiere den Status in `_PROJECT/02_ISSUES.md`.
- Verknüpfe den zugehörigen Pull Request mit dem Issue.
- Verwende bei vollständig erfüllten Issues beispielsweise
  `Closes #<issue-number>` im Pull Request.

Ein Issue darf erst geschlossen werden, wenn sämtliche
Akzeptanzkriterien erfüllt sind, die erforderlichen Prüfungen bestanden
wurden und die zugehörigen Änderungen in `master` integriert sind.

Teilweise implementierte oder blockierte Issues bleiben offen.

Remote-Statusänderungen und das Schließen von Issues dürfen nur im
Rahmen einer erteilten Freigabe erfolgen.

## 5. Git- und GitHub-Regeln

### Branch-Strategie

| Branch      | Verwendung                                            |
| ----------- | ----------------------------------------------------- |
| `master`    | Primäre Entwicklungsbasis und Pull-Request-Ziel       |
| `feature/*` | Neue fachliche Funktionen                             |
| `fix/*`     | Fehlerkorrekturen                                     |
| `chore/*`   | Technische und organisatorische Aufgaben              |
| `docs/*`    | Dokumentationsänderungen                              |
| `main`      | Historischer Teststand - geschützt und unveränderlich |

Der Branch `master` ist die verbindliche Entwicklungsbasis für
OpenWarnDE 2.0.

Der historische Branch `main` bleibt vollständig unangetastet.

Insbesondere sind für `main` untersagt:

- Änderungen und Commits
- Merges und Rebases
- Löschungen und Umbenennungen
- Force-Pushs
- Übernahmen oder Rekonstruktionen seiner Historie

### Entwicklungsworkflow

1. Zugehöriges Issue prüfen.
2. Aktuellen Stand von `master` berücksichtigen.
3. Einen aufgabenbezogenen Arbeitsbranch verwenden.
4. Änderungen implementieren.
5. Formatierung und Qualitätsprüfungen durchführen.
6. Änderungen und Diff überprüfen.
7. Einen nachvollziehbaren Commit erstellen.
8. Einen Pull Request mit Zielbranch `master` vorbereiten.
9. Nach Freigabe per Squash Merge integrieren.
10. Issue-Status und Projektdokumentation aktualisieren.

Commits müssen der
[Conventional Commits](https://www.conventionalcommits.org/)
Spezifikation entsprechen.

Beispiele:

- `feat(client): implement location search`
- `fix(backend): validate warning payload`
- `chore(repo): configure development workspace`
- `docs(project): update implementation status`
- `test(api): add authorization tests`

### Schutz bestehender Änderungen

- Erhalte die vorhandene Git-Historie.
- Prüfe vor Änderungen den aktuellen Git-Status.
- Überschreibe keine fremden oder uncommitteten Nutzeränderungen.
- Verwende keine destruktiven Git-Befehle ohne Freigabe.
- Führe keine Force-Pushs durch.
- Rekonstruiere keine künstlichen historischen Aktivitäten.
- Umgehe keine Branch-Schutzregeln oder Rulesets.
- Führe keine Remote-Schreibzugriffe ohne entsprechende Freigabe aus.

Eine ausdrückliche Beauftragung zur Durchführung eines konkreten
Remote-Arbeitsschritts gilt als Freigabe für diesen Schritt, nicht
jedoch für darüber hinausgehende Änderungen.

## 6. Architektur und Implementierung

Die Architekturvorgaben aus
`_PROJECT/03_SOFTWAREARCHITEKTUR.md` sind verbindlich.

Beachte insbesondere:

- Definierte Modulgrenzen und Verantwortlichkeiten.
- Trennung von Client, Administration und Backend.
- Versionierte API-Schnittstellen.
- Wiederverwendbare Typen und Schnittstellen.
- Serverseitige Authentifizierung und Autorisierung.
- Wartbarkeit, Erweiterbarkeit und Testbarkeit.
- Austauschbarkeit externer Datenquellen.

Vermeide:

- Unnötige Abhängigkeiten.
- Duplizierte Geschäftslogik.
- Unbegründete Architekturänderungen.
- Unnötige Abstraktionen und Overengineering.
- Nicht beauftragte Refactorings.
- Provisorische Lösungen ohne nachvollziehbare Begründung.

Neue technische Entscheidungen müssen mit den bestehenden
Projektanforderungen vereinbar sein.

## 7. Codequalität und Formatierung

### Verbindliche Formatierungspflicht

Nach jeder Änderung an Repository-Dateien ist die vorgesehene
Formatierung auszuführen.

```bash
npm run format
```

Führe diesen Befehl spätestens vor dem Abschluss einer Aufgabe und
vor der Erstellung eines Commits aus.

Überprüfe anschließend den entstandenen Diff, damit keine
unbeabsichtigten Änderungen übernommen werden.

Falls der Formatierungsbefehl noch nicht eingerichtet ist oder
technisch fehlschlägt:

- Ermittle die konkrete Ursache.
- Behebe sie, sofern dies zum beauftragten Umfang gehört.
- Dokumentiere andernfalls den Blocker.
- Behaupte nicht, dass die Formatierung erfolgreich war.

### Weitere Qualitätsprüfungen

Führe abhängig vom Änderungsumfang alle relevanten und bereits
eingerichteten Prüfungen durch:

- Formatierungsprüfung
- Linting
- TypeScript-Typechecking
- Unit-Tests
- Integrationstests
- Funktionstests
- Build-Prüfung
- `git diff --check`

Verwende die tatsächlich vorhandenen Repository-Skripte.
Erfinde keine nicht existierenden npm-Skripte oder Testergebnisse.

Deaktiviere keine Qualitätsprüfungen, um Fehler zu umgehen.

## 8. Sicherheit und Datenschutz

OpenWarnDE 2.0 ist ein schulischer Prototyp und kein produktives
oder offizielles Warnsystem.

Für Entwicklung und Tests gelten folgende Einschränkungen:

- Keine produktiven Warnmeldungen versenden.
- Keine echten Push-Zielgruppen verwenden.
- Keine unbeabsichtigten externen Benachrichtigungen auslösen.
- Keine produktiven Zugangsdaten verwenden.
- Keine Secrets oder API-Schlüssel im Quellcode speichern.
- Keine personenbezogenen Daten veröffentlichen.
- Keine vertraulichen Informationen protokollieren.
- Keine Sicherheitsmechanismen zur Vereinfachung von Tests umgehen.

Verwende geeignete Testdaten, Mocks und isolierte Testumgebungen.

Das Repository ist öffentlich. Die schulischen Originalunterlagen
unter `_docs/_school/` sind private lokale Referenzmaterialien.

Diese Unterlagen sind:

- unverändert zu erhalten,
- nicht öffentlich zu veröffentlichen,
- nicht in Git aufzunehmen,
- nicht in öffentliche Issues oder Pull Requests zu kopieren.

Bereits vorhandene vertrauliche Inhalte in der Git-Historie sind
als Sicherheits- oder Datenschutzproblem zu melden. Eine eigenmächtige
Historienumschreibung ist nicht zulässig.

## 9. Dokumentation und Nachvollziehbarkeit

Dokumentiere relevante technische Änderungen zeitnah und
nachvollziehbar.

Halte insbesondere folgende Informationen aktuell:

- Implementierungsstatus
- Issue-Status
- Architekturentscheidungen
- Technische Voraussetzungen
- Entwicklungsbefehle
- Durchgeführte Tests
- Bekannte Einschränkungen
- Offene Blocker

Die schulische Projektdokumentation muss auf tatsächlich
durchgeführten Arbeiten basieren.

Untersagt sind:

- Erfundenen Testergebnisse und Nachweise.
- Erfundenen Zeitaufwände.
- Nachträglich konstruierte Projektaktivitäten.
- Unzutreffende Fortschrittsangaben.
- Nicht durchgeführte Prüfungen als erfolgreich darzustellen.

Geplante Aufwandsschätzungen und tatsächliche Zeitaufwände sind
klar voneinander zu unterscheiden.

## 10. Arbeitsweise für Coding-Agents

Ein Implementierungsauftrag ist grundsätzlich als Ausführungsauftrag
zu behandeln, sofern nicht ausdrücklich nur eine Analyse oder
Beratung verlangt wird.

- Analysiere den relevanten Kontext.
- Führe die beauftragten Änderungen tatsächlich durch.
- Prüfe und verifiziere die Ergebnisse.
- Behebe auftretende Fehler innerhalb des beauftragten Umfangs.
- Verwende bei technischen Problemen geeignete Alternativen.
- Bearbeite unabhängige Aufgaben trotz einzelner Blocker weiter.
- Vermeide wiederholte Analysen ohne tatsächlichen Fortschritt.
- Beende eine Aufgabe nicht vorzeitig ohne nachvollziehbaren Grund.

Frage nach, wenn eine Entscheidung außerhalb des autorisierten
Umfangs erforderlich ist oder ein tatsächlicher Blocker besteht.

## 11. Definition of Done

Eine Aufgabe gilt erst als vollständig abgeschlossen, wenn:

- [ ] Die relevanten Projektvorgaben berücksichtigt wurden.
- [ ] Die Anforderungen des zugehörigen Issues erfüllt sind.
- [ ] Sämtliche Akzeptanzkriterien überprüft wurden.
- [ ] Die Architekturvorgaben eingehalten werden.
- [ ] Sicherheits- und Datenschutzvorgaben eingehalten werden.
- [ ] `npm run format` erfolgreich ausgeführt wurde.
- [ ] Alle relevanten Qualitätsprüfungen bestanden wurden.
- [ ] Der vollständige Git-Diff überprüft wurde.
- [ ] Keine unbeabsichtigten Änderungen enthalten sind.
- [ ] Die relevante Dokumentation aktualisiert wurde.
- [ ] Der tatsächliche Issue-Status dokumentiert wurde.
- [ ] Offene Einschränkungen und Blocker transparent benannt wurden.

Für den endgültigen Abschluss eines GitHub-Issues gilt zusätzlich:

- [ ] Der zugehörige Pull Request wurde nach Freigabe gemergt.
- [ ] Die Änderungen sind in `master` enthalten.
- [ ] Das GitHub-Issue wurde geschlossen.
- [ ] `_PROJECT/02_ISSUES.md` enthält den korrekten Abschlussstatus.

Nicht erfüllte Kriterien dürfen nicht als abgeschlossen markiert
werden.

## 12. Abschlussbericht

Liefere nach jeder bearbeiteten Aufgabe eine kompakte Zusammenfassung
mit folgenden Informationen:

- Zugehöriges Issue und Planungs-ID
- Tatsächlich implementierte Änderungen
- Relevante geänderte Dateien
- Durchgeführte Qualitätsprüfungen und deren Ergebnisse
- Erfüllte und offene Akzeptanzkriterien
- Aktueller Issue-Status
- Commit und Pull Request, sofern vorhanden
- Bekannte Einschränkungen und offene Blocker

Unterscheide eindeutig zwischen implementiert, getestet, verifiziert,
offen und blockiert.

Beginne keine weiteren Issues oder Meilensteine außerhalb des
beauftragten Umfangs.

---

**OpenWarnDE 2.0 - Repository-wide Agent Instructions**
