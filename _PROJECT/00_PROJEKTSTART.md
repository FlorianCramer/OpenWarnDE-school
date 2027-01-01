# OpenWarnDE 2.0 – Projektstart für die Implementierung

## Zweck

OpenWarnDE 2.0 ist ein eigenständig entwickelter Prototyp einer modularen Warn-
und Lageinformationsplattform im Rahmen des Lernfelds LF12. Der öffentliche
Client stellt eine interaktive Karte, Standort, Suche und Karteneinstellungen
bereit. Eine Verwaltungsoberfläche ermöglicht berechtigten Nutzern das
Erstellen von Warnungen und den kontrollierten manuellen Push-Versand.
Das Backend verarbeitet fachliche Daten zentral und stellt eine versionierte API
bereit. Geeignete Bestandteile von OpenWarnDEV werden übernommen.

## Aktueller Projektstand

- Projektantrag: laut Arbeitsauftrag abgegeben.
- Soll-/Ist-Analyse und Projektplanung: laut Projektbearbeiter bereits abgegeben.
- Technische Einrichtung und Implementierung: aktueller Schwerpunkt.
- Qualitätssicherung, Abnahme und Abschlussdokumentation: folgen.
- Technischer Ist-Zustand des **aktuellen** Repositories: noch von Codex zu prüfen.
  Die eingereichten Dokumente beschreiben auch das Vorgängerprojekt und sind kein
  Nachweis über bereits vorhandenen Code in der neuen Version.

| Meilenstein                      | Planungsbezug | Soll-Aufwand im ursprünglichen Plan | Status                     |
| -------------------------------- | ------------- | ----------------------------------: | -------------------------- |
| M0 – Analyse und Planung         | Phasen 1–4    |                                30 h | abgegeben (Nutzerauskunft) |
| M1 – Technische Projektgrundlage | Phase 5       |                                 6 h | als nächstes / aktuell     |
| M2 – MVP-Implementierung         | Phase 6       |                                22 h | geplant                    |
| M3 – Qualitätssicherung          | Phase 7       |                                 6 h | geplant                    |
| M4 – Abnahme und Korrekturen     | Phase 8       |                                 4 h | geplant                    |
| M5 – Projektdokumentation        | Phase 9       |                                12 h | geplant                    |
| **Gesamt**                       |               |                            **80 h** |                            |

50 h sind der **ursprünglich geplante** Aufwand der Phasen 5–9, nicht automatisch
die verbleibende Ist-Arbeitszeit. Erfasse tatsächliche Aufwände separat. Änderungen
gegenüber der abgegebenen Planung dokumentieren, nicht rückwirkend umschreiben.

Der Projektantrag nennt den Zeitraum 28.09.2026–24.01.2027. Der schulische
Arbeitsauftrag nennt abweichende Abgabetermine für A-/B-Turnus; Turnus und
verbindliche Frist vor der Terminierung der GitHub-Meilensteine bestätigen.
Zwischenabgabe M0 ist abgeschlossen. Keine rückdatierten Issues.

## Dateien

| Datei                                                           | Verwendung                                                         |
| --------------------------------------------------------------- | ------------------------------------------------------------------ |
| [01_GITHUB_SETUP.md](01_GITHUB_SETUP.md)                        | Labels, Milestones, Regeln, Issue-/PR-Ablauf                       |
| [02_ISSUES.md](02_ISSUES.md)                                    | Umsetzungsaufträge mit Schätzungen und Abnahmekriterien            |
| [03_SOFTWAREARCHITEKTUR.md](03_SOFTWAREARCHITEKTUR.md)          | Zielarchitektur und verbindliche Modulgrenzen                      |
| [04_CODEX_AUFTRAG.md](04_CODEX_AUFTRAG.md)                      | Startauftrag für Codex; zunächst Repository-Setup und M1           |
| [AGENTS.md](AGENTS.md)                                          | Dauerhafte Richtlinien für Codex (geladen über die Root-AGENTS.md) |
| [00_Arbeitsauftrag.md](../_docs/_school/00_Arbeitsauftrag.md)   | Schulische Vorgaben und Bewertung                                  |
| [01_Projektantrag.md](../_docs/_school/01_Projektantrag.md)     | Projektziel und 80-h-Plan                                          |
| [02_Analyse-Planung.md](../_docs/_school/02_Analyse-Planung.md) | Abgegebene Architekturplanung, Anforderungen und Abnahme           |

## Einstieg

1. Inhalte des Pakets in den Root des vorgesehenen Repositories übernehmen; vorhandene
   Dateien vorher vergleichen. Das Paket enthält keinen Implementierungscode.
2. Repository-Sichtbarkeit prüfen. Die schulischen Originale enthalten personenbezogene
   Angaben. Sie dürfen nur in einem entsprechend zugriffsgeschützten Repository
   liegen oder lokal gehalten werden. Für öffentliche Repositories erst eine
   ausdrücklich freigegebene, anonymisierte Kopie bereitstellen; nicht versehentlich
   in der Git-Historie veröffentlichen.
3. Codex das Repository zuweisen und den Auftrag aus `04_CODEX_AUFTRAG.md` starten.
4. GitHub-Metadaten nach `01_GITHUB_SETUP.md` einrichten und echte Nummern des
   Issue-Backlogs zuordnen. Zunächst M1 bearbeiten.
5. M1 anhand seiner Abschlusskriterien prüfen. Danach M2 separat starten.
   Während der Entwicklung Entscheidungen, Problemlösungen und Testnachweise
   aufzeichnen; die formale Dokumentation folgt später.

## Quellenstatus

Die drei schulischen Markdown-Dateien wurden bytegleich aus den bereitgestellten
Quellen übernommen. Sie bleiben unverändert. Dieses Projektpaket ist eine
operative Konkretisierung der Planung (keine neue Zwischenabgabe). Bezeichner,
Git-Konventionen, Datenmodelle, Schnittstellen und Issue-Schnitt sind ergänzende
technische Empfehlungen. Bei einem Konflikt die Quellen und den tatsächlichen
Repository-Zustand prüfen und eine Entscheidung dokumentieren.
