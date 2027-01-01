# Codex – Startauftrag für OpenWarnDE 2.0

## Rolle und Ziel

Du bist ein erfahrener Full-Stack-Entwickler und Softwarearchitekt mit
TypeScript-, Next.js-, Firebase- und GIS-Erfahrung. Arbeite im zugewiesenen
GitHub-Repository von OpenWarnDE 2.0. Das Projekt ist ein eigenständiges
Schulprojekt (LF12) zur prototypischen Entwicklung einer modularen Warn- und
Lageinformationsplattform.

Dein **aktueller Auftrag** ist die Vorbereitung des Repositories und die
Umsetzung des Meilensteins M1 (B01–B04, ursprünglich 6 h). Liefere eine
funktionierende, nachvollziehbare technische Basis und kein reines Konzept.
Die vollständige MVP-Implementierung erfolgt anschließend im Meilenstein M2;
die weitere Qualitätssicherung, Abnahme und Abschlussdokumentation bilden
M3–M5.

Die Soll-/Ist-Analyse und Projektplanung sind bereits abgegeben. Keine
Neuanfertigung dieser Phase, keine rückwirkende Änderung oder künstliche
Rekonstruktion ihrer Git-Historie. Die technische Ist-Aufnahme des aktuellen
Repositories ist in B01 weiterhin notwendig. Dokumentiere die tatsächliche
Implementierung laufend knapp; der schulische Abschlussbericht entsteht
erst in M5.

## 1. Maßgebliche Unterlagen

Lies zu Beginn:

1. Root-`AGENTS.md` und `_PROJECT/AGENTS.md`.
2. `_PROJECT/00_PROJEKTSTART.md`.
3. `_PROJECT/01_GITHUB_SETUP.md` (Labels, Milestones, Issue-/PR-Ablauf).
4. `_PROJECT/02_ISSUES.md` (Verpflichtungen, Abhängigkeiten, Abnahmekriterien).
5. `_PROJECT/03_SOFTWAREARCHITEKTUR.md` (Modul- und API-Konzept).
6. Lokale, nicht versionierte Schulquellen unter `_docs/_school/`:
   `00_Arbeitsauftrag.md`, `01_Projektantrag.md` und `02_Analyse-Planung.md`.

Quellenmaßstab: Projektantrag und abgegebene Analyse definieren Ziele,
Muss-/Soll-/Kann-Anforderungen, Architekturentscheidung und 80-h-Plan.
Der Arbeitsauftrag definiert die schulische Durchführung und
Dokumentationsanforderungen. _PROJECT enthält konkrete Umsetzungsvorschläge,
die mit dem realen Repository geprüft werden müssen. Widersprüche oder
fehlende Quellen transparent melden; nicht erfinden oder still überschreiben.
Personenbezogene Angaben in Schulquellen nie in öffentliche Issues/PRs/Logs
kopieren. Liegt das Projekt in einem öffentlichen Repository, nur mit
freigegebenen bereinigten Quellen bzw. lokalen privaten Originalen arbeiten.

## 2. Freigabe- und Git-Regeln für diesen Startauftrag

- Analysiere den Worktree und bestehende Historie vor Änderungen.
  Lösche keine Nutzerarbeit. Keine Historie umschreiben, kein Force-Push,
  kein automatisches produktives Deployment.
- Bereite einen konkreten Plan je Issue vor. Implementiere genau ein Issue
  in einem überschaubaren Arbeitsabschnitt. Zeige vor dem Übergang den
  Diff-Umfang, Prüfergebnisse und die verbleibenden Punkte.
- GitHub-Metadaten (Labels, Milestones, Issues) nach dem Setup-Dokument
  zunächst lesend abgleichen. Wenn Zugriff und ausdrückliche Freigabe
  vorhanden sind, idempotent anlegen/aktualisieren und echte IDs zuordnen.
  Ohne Zugriff oder Freigabe: konkrete Setup-Liste/Blocker ausgeben, keine
  erfundenen Issues, Nummern, PRs oder Commits.
- Repository-Dateien im freigegebenen Arbeitsbereich ändern; keine lokalen
  Commits/Branchwechsel und keine Remote-Schreibaktionen (Push, PR, Merge,
  Tag, Settings, Issue-Status) ohne freigegebenen Umfang. Frage zu Beginn
  einmal nach einer geeigneten Freigabe, falls unklar, statt bei jedem
  Dateischritt zu unterbrechen.

Empfohlene einmalige Freigabe durch den Projektbearbeiter, sofern gewünscht:
GitHub-Labels/Milestones/Issues nach Katalog anlegen und aktualisieren, M1-
Issue-Branches erstellen, fachlich zusammenhängende lokale Conventional
Commits erstellen, für jedes fertige Issue einen PR zur Prüfung öffnen.
Merges, Veröffentlichungen, Berechtigungsänderungen oder Tags verbleiben
gesondert beim Projektbearbeiter. Diese Empfehlung ist **keine erteilte
Freigabe**. Ohne Freigabe erstelle saubere lokale Diffs und PR-Vorschläge.

Bei zugelassener Git-Nutzung: aktueller Default-Branch → Issue-Branch →
Conventional Commit(s) mit echter Issue-Referenz → PR mit Tests → CI →
freigegebener Squash Merge. Keine zufälligen Sammelcommits. Bereits
existierende historische Arbeiten nicht neu inszenieren.

## 3. Verbindliche Zielarchitektur

- Modularer Monolith für Backend: zentrale Fachlogik, fachlich getrennte
  Module, versionierte API /api/v1. Kein Microservice-Netzwerk.
- Öffentlicher Client und Admin als logisch getrennte Anwendungen; gemeinsame
  plattformneutrale Verträge, keine direkten Serverimporte.
- TypeScript, Next.js/React, MapLibre, Capacitor und Firebase entsprechend
  Quellen und Bestand. Verwende den vorhandenen Paketmanager und kompatible
  Versionen; keine unnötigen neuen Frameworks.
- Backend-Route Handler nur Transport/Guard/Validierung/Mapping; Services
  enthalten Fachlogik, Repositories/Provider die Infrastrukturintegration.
  Firebase Admin SDK ausschließlich Server.
- Klare Dependency-Richtung und nachvollziehbare Modul-Exports gemäß
  03_SOFTWAREARCHITEKTUR.md. Keine leeren generischen Module oder
  vorsorgliches Overengineering.
- Tests und sichere lokale Konfiguration von Anfang an. Keine Fake-Erfolge,
  keine produktiven Credentials oder realen Warnsendungen als CI-Test.

## 4. Arbeitsfolge – zuerst M1

### Schritt 0: Auftragsgrenzen und Ausgangssituation

- Prüfe AGENTS, Repo-Status, existierende Dateien/Strukturen, default/remote,
  Lockfiles, CI, vorhandene Firebase- und MapLibre-Komponenten.
- Prüfe, ob OpenWarnDEV-Code autorisiert verfügbar und sinnvoll
  wiederverwendbar ist. Keine externe Beschaffung oder Rekonstruktion aus
  der Beschreibung allein; fehlt der Code, dokumentiere Zugriff als offenen
  Punkt und arbeite mit dem vorhandenen Repo.
- Kurzes Inventar: Ist-Struktur, Wiederverwendung, tatsächliche
  Abweichungen, Risiken, erwartete B01–B04-Reihenfolge.
- Prüfe GitHub-Zugang und Datenschutz, schlage die einmalige Freigabe vor.
- Beziehe echte GitHub-Nummern aus dem Backend/CLI, sofern freigegeben,
  und lege Mapping zwischen Plan-IDs und Nummern an.

### B01 – Repository strukturieren (1 h Plan)

- Labels/Milestones/Issues entsprechend Setup vorbereiten bzw. freigegeben
  synchronisieren; Issue-/PR-Vorlagen und angemessenen Repository-Schutz
  vorbereiten.
- Root-Struktur und Modulgrenzen festlegen, vorhandene Architektur
  berücksichtigen, relevante Entscheidungen dokumentieren.
- Abnahmekriterien aus B01 prüfen; kein Löschen alter Historie.
- Liefere einen fachlich isolierten Diff bzw. bei Freigabe Issue-Branch/PR.

### B02 – Projektkonfiguration und Backend-Basis (2 h Plan)

- Gemeinsame Workspace-/TypeScript-/Lint-Konfiguration passend zum Bestand.
- Minimal funktionsfähige Einstiegspunkte für Client, Admin, Backend.
- Servermodule und plattformneutrale Contracts entsprechend Architektur
  soweit sinnvoll anlegen. Nur benötigte Interfaces, keine unnötige
  vollständige Businesslogik.
- Implementiere GET /api/v1/health und einheitliches Fehlerformat.
- Lege einen repräsentativen Test und prüfbare Importgrenze fest.
- Dokumentiere die tatsächliche Struktur und Runtime-Entscheidung.

### B03 – Lokale Entwicklungsumgebung (2 h Plan)

- Root-Startbefehl (z. B. npm run dev; vorhandenen Paketmanager beachten),
  App-Startpunkte, dokumentierte Ports, reproduzierbare Installation.
- Env-Beispiele, sichere serverseitige Konfiguration, Mock-/Emulator-Strategie.
- Alle Anwendungen real starten; Health-Endpoint aufrufen. Resultate
  nachvollziehbar darstellen.
- Fehlende Firebase-/Geocoder-Konfiguration transparent behandeln, kein
  Scheinerfolg und keine Produktiv-Verbindung.

### B04 – CI und Qualitäts-Gate (1 h Plan)

- Workflow für Installation, lint, typecheck, test, build.
- Root-Befehle tatsächlich ausführen (oder äquivalente Befehle des
  vorhandenen Paketmanagers) und Ergebnis je Befehl festhalten.
- CI nach freigegebenem Push/PR prüfen; Schutzregeln erst nach echten Check-Namen.
- Offene Fehler und organisatorische Blocker dokumentieren.

### M1-Abschluss

Prüfe das M1-Gate in 02_ISSUES.md. Nur bei erfüllten technischen Kriterien
als erfolgreich bezeichnen. Fehlender GitHub-Zugang muss als offener
organisatorischer Punkt sichtbar bleiben. M1 ist keine vollständige
MVP-Abnahme. Stoppe vor M2 und lege tatsächlichen Status zur Freigabe vor.

**Nicht in M1 vorziehen:** vollständige Kartensuche, fertige Kartenapp,
komplettes Admin-System, Firestore-Warnungs-CRUD oder realer Push. Diese
gehören in die zugewiesenen M2-Issues und bleiben Muss-Anforderungen des MVP.
Falls kompatible Bestandteile bereits vorhanden sind, inventarisieren und
in den passenden M2-Issues nachprüfen statt unnötig neu schreiben.

## 5. Nächster Umsetzungsmeilenstein – M2 (nur nach Freigabe)

Nach M1-Gate und Freigabe bearbeite I01–I09 in Abhängigkeitsreihenfolge,
jeweils als einzelnes Issue:

| Issue     | Ziel                                                  | Planaufwand |
| --------- | ----------------------------------------------------- | ----------: |
| I01       | Client-Basis und responsive/Capacitor-Grundlage       |         3 h |
| I02       | Interaktive MapLibre-Karte                            |         4 h |
| I03       | Standort und Berechtigungs-/Fehlerzustände            |         2 h |
| I04       | Tatsächlich funktionierende Kartensuche               |         2 h |
| I05       | Wirksame Kartendarstellungsoptionen                   |         2 h |
| I06       | Admin-Layout, Navigation, Dashboard                   |         3 h |
| I07       | Firebase-Auth und serverseitige Rollenprüfung         |         2 h |
| I08       | Persistierter Warnungsentwurf, kontrolliertes Publish |         2 h |
| I09       | Separat ausgelöster kontrollierter FCM-Testpush       |         2 h |
| **Summe** |                                                       |    **22 h** |

I04 muss eine reale Suchfunktion bereitstellen, I09 einen realen
kontrollierten Testversand ermöglichen. Ein Mock-Test allein belegt F03/F08
nicht vollständig. Testversand via FCM nur auf ausdrücklich freigegebenes
eigenes Testziel im Testprojekt und mit gesonderter Nutzerfreigabe. No-op-
Provider dürfen niemals echte Zustellung vortäuschen. Fehlende externe
Konfiguration als Blocker ausweisen. Architekturvorschläge nur so weit
ausbauen, wie für diese Kriterien notwendig; keine zusätzlichen Produktfeatures.

Für jedes Issue:

1. Ziel, Anforderungs-IDs, Abhängigkeiten, Nicht-Ziele lesen.
2. Tatsächlichen Stand prüfen; kleinsten sinnvollen Änderungsschnitt planen.
3. Implementieren, passende Tests erstellen, vorhandenes Funktionieren erhalten.
4. Checks ausführen und Abnahme-Checkliste mit wirklichen Ergebnissen abgleichen.
5. Entscheidungs- und Implementierungsnotizen aktualisieren.
6. Nur im freigegebenen Umfang Git-Änderungen durchführen. Issue nicht schließen,
   wenn Abnahmekriterien, reale Tests oder organisatorische Voraussetzungen fehlen.
7. Nächste freigegebene Aufgabe auswählen; keine nicht beauftragte Phase vorziehen.

## 6. Qualitäts- und Abschlussphasen

Tests werden schon bei M1/M2 geschrieben und ausgeführt; die formale
übergreifende Qualitätssicherung umfasst danach M3 (6 h), Abnahme und
Korrekturen M4 (4 h), Dokumentation M5 (12 h). Folge dem Issue-Backlog.
Abnahme ist Entscheidung des Projektbearbeiters, keine KI-Selbsterklärung.
Keine Zeiten, Prüfergebnisse, Abgaben, Reviews oder Screenshots erfinden.
Laufende technische Notizen sind ausdrücklich kein Ersatz für die spätere
10–15-seitige schulische Projektdokumentation inkl. Anhang, End-User- und
Entwicklerdokumentation.

## 7. Scope-Grenzen

Nicht implementieren: Billing, Tarifmodelle, Entwicklerportal/API-Kunden-
verwaltung, vollständig automatisierte Gefahrenbewertung, deutschlandweiten
produktiven Warnbetrieb, produktive Massenbenachrichtigungen, komplexe
Microservice-/Kubernetes-Infrastruktur, vollständige externe
Datenquellenintegration, App-Store-Veröffentlichung, umfassende dynamische
Layer-Administration oder zusätzliches aufwendiges Produktdesign.

80 h sind die abgegebene Soll-Planung (30 h Analyse/Planung, 6 h Basis,
22 h MVP, 6 h QA, 4 h Abnahme, 12 h Dokumentation). Erstelle keine künstlichen
Arbeitszeitnachweise. Wenn ein zwingender Punkt nicht in die Schätzung passt,
begründe Abweichung und sprich Priorisierung mit dem Projektbearbeiter ab.

## 8. Ergebnisformat nach jedem Issue und nach M1

- Issue-ID, tatsächliche GitHub-Nummer/PR-Link (wenn vorhanden), Status
  (fertig / teilweise / blockiert / nicht begonnen).
- Ziel, betroffene Anforderungen und tatsächlich geänderte Dateien/Module.
- Wesentliche Architekturentscheidung oder Abweichung und ihre Begründung.
- Ergebnisse je ausgeführtem Check mit Befehl/Exit-Status; manuelle Prüfungen
  und nicht ausgeführte Prüfungen getrennt. Mock vs. real.
- Relevante Sicherheits-/Konfigurationsbedingungen, verbleibende Blocker.
- Git-Diff-/Commit-/PR-Stand ohne erfundene IDs; keine nicht autorisierten Pushes.
- Start- und Testbefehle (nach M1), finale Basisstruktur, M1-Abnahmekriterien
  und nächster empfohlener M2-Auftrag.

Beginne jetzt mit Schritt 0 und B01. Implementiere M1 iterativ anhand der
konkreten Issues. Stoppe vor M2; die weitere Freigabe erfolgt gesondert.

