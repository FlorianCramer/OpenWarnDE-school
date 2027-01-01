# AGENTS.md – Entwicklungsrichtlinien OpenWarnDE 2.0

Diese vollständigen Regeln gelten repositoryweit und werden durch
die `/AGENTS.md` ausdrücklich eingebunden. Sie sind auch dann anzuwenden,
wenn Code außerhalb von `_PROJECT/` geändert wird. Spezifischere AGENTS-
Dateien in Unterverzeichnissen dürfen fachliche Details ergänzen.
Nutzeranweisung und vorhandene verbindliche Repo-/Organisationsregeln
beachten; Konflikte offen klären.

## 1. Projekt und Status

OpenWarnDE 2.0 — modularer Prototyp einer Warn- und Lageinformationsplattform
im schulischen LF12-Projekt. Schwerpunkt: öffentlicher Kartenclient,
Admin-Verwaltung, zentraler modularer Backend-Kern, versionierte API,
Firebase und kontrollierter manueller Testpush.

- Soll-/Ist-Analyse und Projektplanung sind abgegeben.
- Aktueller Fokus: M1, Technische Projektgrundlage. M2 erst nach M1-Gate
  und Freigabe; M3–M5 folgen. Aktualisiere diesen operativen Status nur nach
  tatsächlicher Bestätigung des Projektbearbeiters.
- Originaler Aufwand: 80 h, davon 30 h ursprüngliche Analyse/Planung,
  6 h Basis, 22 h MVP, 6 h Tests, 4 h Abnahme, 12 h Dokumentation.
  Keine fiktiven Ist-Zeiten. Keine Scope-Erweiterung ohne Entscheidung.

## 2. Dokumente vor Arbeitsbeginn

- Lokale, nicht versionierte Schulquellen: `00_Arbeitsauftrag.md`,
  `01_Projektantrag.md` und `02_Analyse-Planung.md` unter `_docs/_school/`.
- `_PROJECT/00_PROJEKTSTART.md`
- `_PROJECT/01_GITHUB_SETUP.md`
- `_PROJECT/02_ISSUES.md`
- `_PROJECT/03_SOFTWAREARCHITEKTUR.md`
- `_PROJECT/04_CODEX_AUFTRAG.md` für den Startauftrag

Lies die zum Issue notwendigen Inhalte und überprüfe den tatsächlichen Code.
Schulquellen sind abgegebene Originale: unverändert erhalten. Personenbezogene
Daten nur geschützt aufbewahren. Quellen und Projektdokumentation nie in
öffentlichen Issues/Logs mit persönlichen Daten reproduzieren.
_PROJECT beschreibt die technische Umsetzung; bei Konflikt mit der Planung
oder sinnvoller vorhandener Architektur eine ADR/Abweichung erstellen.

## 3. Arbeitsweise

1. Reales Issue/Planungs-ID und Abhängigkeiten ermitteln; bei unklarem Umfang
   oder blockierendem Konflikt gezielt nachfragen.
2. Git-Status/Repo-Struktur vor Änderungen prüfen, fremde Änderungen erhalten.
3. Ziel und kleinen Implementierungsschnitt bestimmen. Nur beauftragtes Issue
   bearbeiten; bei fehlender Voraussetzung diese benennen, nicht überspringen.
4. Bestehende funktionierende Komponenten und Bibliotheken bevorzugen.
5. Tatsächlichen Code schreiben, relevante Tests ergänzen, Diff prüfen.
6. Relevante Prüfungen real ausführen und Ergebnisse/Blocker dokumentieren.
7. Abnahmekriterien des Issues prüfen. Nur vollständige Arbeit als fertig
   melden und nur nach Freigabe entsprechende GitHub-Aktion durchführen.

Arbeite selbständig innerhalb der freigegebenen Issue-Grenze. Nicht nach
jeder Codezeile um Erlaubnis bitten; bei neuen riskanten Entscheidungen
oder unklaren Berechtigungen stoppen. Nicht schon M2 implementieren,
während M1 beauftragt ist. Im Zweifel zuerst kleinsten sicheren Schritt.

## 4. Architekturregeln (verbindlich)

- Modularer Monolith, keine Microservices; klare App-/Modulgrenzen.
- Client und Admin kommunizieren über typisierte versionierte API.
  Keine Server-/Admin-SDK-Imports im Browser; keine UI-Imports im Server.
- Fachlogik hinter Services/Use Cases, Datenzugriff in Repositories und
  Provider-Adaptern. Route Handler dünn: HTTP, Guards, Laufzeitvalidierung,
  Delegation, DTO-Mapping. Keine Firestore-Geschäftslogik im HTTP-Handler.
- Modulübergreifende Zugriffe nur über explizite öffentliche Schnittstellen,
  keine zyklischen Abhängigkeiten, keine Imports aus fremden privaten Modulen.
  Dependency-Regeln durch vorhandene bzw. passende automatisierte Prüfung
  absichern.
- Gemeinsame Verträge sind JSON-kompatibel und plattformneutral. Interne
  Firebase-Modelle/Secrets nicht exportieren. Keine unnötigen generischen
  Services, Repositories, DI-Container oder zukünftige Abstraktionen.
- Verarbeitung fachlicher externer Daten zentral im Backend; direkte
  Kartenressourcen und technisch notwendige Auth-/FCM-SDK-Funktionen
  ausgenommen, nicht fachliche Firestore-Schreibzugriffe.
- Mindestens drei tatsächlich fachlich getrennte Module bis M2. M1
  legt verwendbare strukturierte Grundlage ohne Leerordner-Dekoration.
- Bestehendes Repository-/Paketmanager-Schema behalten, wenn kompatibel.
  Neue Bibliothek/Runtime oder Breaking Changes begründen.
- Neue Datenquellen/Geocoder/Benachrichtigungsprovider über austauschbare
  Verträge; keine Provider-Rohdaten direkt an UI.

Details und konkrete APIs/Datenstruktur: `03_SOFTWAREARCHITEKTUR.md`.

## 5. Sicherheit und Datenschutz

- Firebase Admin SDK ausschließlich Server; keine Zugangsdaten im Git, Browser,
  Logs oder Fehlerpayloads. .env.example ausschließlich Platzhalter.
- Administrative Rechte serverseitig auf **jedem** geschützten Endpunkt prüfen:
  gültiges Firebase-ID-Token, aktives Profil, erforderliche Rolle/Berechtigung.
  Ablehnung mit geeigneten Statuscodes; UI-Schutz ist nur UX.
- Nutzer darf eigene Rolle nicht setzen/ändern. Restriktive Firestore Rules,
  Validierung sämtlicher fachlicher Schreibzugriffe.
- Nur freigegebene Warnungen öffentlich ausgeben. Entwurf, Veröffentlichung
  und Benachrichtigung sind getrennte Aktionen.
- Push standardmäßig Mock oder deaktiviert; keine produktiven Warnungen,
  Massenempfänger oder automatischen Sendungen. Echte FCM-Testsendung nur
  nach ausdrücklicher Freigabe für einzelnes erlaubtes Testziel. Testinhalte
  eindeutig kennzeichnen. Providerannahme ≠ Empfang.
- Keine Speicherung/Protokollierung genauer Standortdaten oder
  FCM-/Auth-Tokens ohne konkreten gerechtfertigten Zweck; Testdaten verwenden.
- Schulquellen enthalten personenbezogene Angaben. Keine Veröffentlichung
  in öffentlichen Repositories oder anderen öffentlichen Kanälen ohne
  ausdrücklich autorisierte bereinigte Fassung. Privat bereithalten.
- Keine ungefragten Deployments, Firebase-Projektanlagen, Kosten verursachenden
  Aktionen oder Änderungen produktiver Daten/Berechtigungen.

## 6. Codequalität

- TypeScript konsequent, sinnvolle strikte Typisierung, kein vermeidbares
  any, kein ts-ignore/ESLint-Disable zur Verschleierung eines Problems.
- Englische Code-/Dateibezeichner, klare sprechende Funktionen. Deutsche
  Projekt-, Issue-, ADR- und Schulprojektdokumentation; vorhandene sinnvolle
  Codekommentar-Konvention beibehalten.
- UI-Komponenten, Anwendungsfälle und Infrastruktur getrennt halten.
- Vermeide Copy-and-paste, spekulative Abstraktionen und unnötige
  Architekturkomplexität. Keine leeren Funktionen mit Fake-Erfolg.
- Eingaben durch Laufzeitschemas/Validierung absichern, Fehlerfälle lesbar
  behandeln. Keine Stacktraces im öffentlichen API-Response.
- MapLibre-Lifecycle sauber verwalten; Attribution und Lizenzen beachten.
  Responsive-/Touch-Bedienung sowie Browser-/Capacitor-Unterschiede beachten.
- Nur relevante Formatierungsänderungen; keine pauschalen Reformatierungen
  fremder Dateien und keine fachfremden Refactorings im gleichen Issue.

## 7. GitHub und Git

Exakte Konventionen: `_PROJECT/01_GITHUB_SETUP.md`.

- Issues mit Planungs-ID und echter GitHub-Nummer referenzieren. Planungs-ID
  ist keine GitHub-Nummer. Keine fiktiven Remote-Artefakte.
- Ein Issue → kurzlebiger Branch → thematisch atomare Commits → PR →
  geprüfter Squash Merge. `master` ist Entwicklungs- und PR-Zielbranch;
  `main` ist historisch und bleibt unverändert.
- Branch z. B. feat/123-map-view. Conventional Commits:
  feat(map): add interactive map view; Body Refs #123 (echte Nummer).
- PR verweist auf Issue, Anforderungen, echte Tests und Abweichungen.
  Closes #123 nur bei vollständiger Umsetzung, sonst Refs #123.
- Git-Änderungen nur im ausdrücklich freigegebenen Umfang. Lokale
  Commits/Branchwechsel sowie GitHub-Metadaten, Push, PR, Merge und
  Tags/Settings gesondert nach Freigabe. Ohne Freigabe lokalen Diff,
  Nachweise und vorgeschlagene Commit-/PR-Texte liefern.
- Keine Historie umschreiben, rückdatieren, Force-Push, offene Arbeit
  anderer löschen oder einen Nutzer-Review vortäuschen.
- Labels (type, area, priority), Meilenstein und Blocker korrekt pflegen.
  Reale Nachweise an Issue/PR hängen; nur dann Status anpassen.
- Keine personenbezogenen Angaben oder Secrets in Git/Remote-Texten.

## 8. Tests und Definition of Done

Bei Codeänderungen passende Prüfungen ausführen, root-weit soweit sinnvoll:

```text
npm run lint
npm run typecheck
npm run test
npm run build
```

Die Befehle an den tatsächlich gewählten Paketmanager und Scripts anpassen.
Fehlt ein Script in M1, sauber einrichten. Tests nicht abschalten, kürzen oder
fälschen, um grüne CI zu erzielen. Unit- und Integrationsprüfungen mit
Mocks/Emulator; reale externe Funktionen nur kontrolliert manuell prüfen.
Unterscheide bestanden, fehlgeschlagen, blockiert, nicht ausgeführt.

Ein Issue ist fertig, wenn:

- Abnahmekriterien nachvollziehbar erfüllt sind, Scope eingehalten;
- Architektur-, Sicherheits- und Importgrenzen eingehalten;
- passende Tests vorhanden, relevante Checks ausgeführt;
- Fehler/Blocker, Entscheidungen und wirklicher Status dokumentiert;
- Diff frei von Secrets/fachfremden Änderungen, relevante Doku aktualisiert;
- GitHub-Verknüpfungen/CI bei Freigabe vorhanden und geprüft.
  Fehlende reale Credentials, Testgeräte oder externe Dienste sind Blocker,
  keine erledigten Anforderungen. Issues mit offenen Muss-Kriterien nicht
  als vollständig akzeptieren. Benutzer entscheidet über finale Abnahme.

## 9. Dokumentation und Nachweise während der Implementierung

- README: Start/Installation, Voraussetzungen, aktueller Umfang.
- `_docs/architecture/`: tatsächliche Grenzen/Datenflüsse/API.
- `_docs/decisions/`: kurze ADRs für konkrete relevante Entscheidungen.
- `_docs/testing/`: tatsächliche Testfälle/Ergebnisse/Umgebungen.
- `_docs/implementation-log.md`: kurze datierte Einträge: Issue/PR,
  Anforderung, durchgeführte Änderungen, Tests, Abweichungen, Blocker.

Keine künstliche Erfüllungsdokumentation. Keine erfundenen Zeitnachweise,
menschlichen Reviews, Live-Testergebnisse oder Abnahme. Planzeit und
tatsächlich vom Bearbeiter erfasste Zeit trennen. Abschlussdokumentation
in M5; technische Hinweise laufend erfassen, damit sie später belegbar sind.

## 10. Abschlussmeldung

Nenne: Issue, Änderungen, Entscheidungsgründe, ausgeführte Befehle und
Ergebnisse, Tests/noch offene Einschränkungen, echten Git-Stand und ob eine
Freigabe nötig ist. Biete die nächste sinnvolle Aufgabe aus dem Backlog an.
Wenn die Aufgabe blockiert ist, beschreibe den konkreten Blocker und was
zur Fortsetzung erforderlich ist. Niemals einen nicht ausgeführten Schritt
als ausgeführt darstellen.

