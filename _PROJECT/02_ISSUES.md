# Issue-Backlog – OpenWarnDE 2.0

## Verwendung

Die Issues sind ausführbare Arbeitsaufträge für Codex und den Projektbearbeiter.
Jedes Issue besitzt eine stabile Planungs-ID, eine Schätzung, Abhängigkeiten und
konkrete Abnahmekriterien. Die tatsächlichen GitHub-Issue-Nummern werden erst
bei Anlage in GitHub vergeben. Alle folgenden Aufgaben sind **geplant**, nicht
bereits umgesetzt. Bearbeitungsstand, Ist-Arbeitszeit und Tests später real
erfassen.

M0 (Phasen 1–4, 30 h) ist laut Projektbearbeiter abgegeben: keine fiktiven
Implementierungs- oder Analyse-Issues nachträglich erzeugen. Falls für den
Nachweis sinnvoll, M0 als historische Station mit Referenz auf die abgegebene
Analyse dokumentieren. M1 ist der aktuelle Meilenstein; M2 nach M1-Gate.

Quellen: [Arbeitsauftrag](../_docs/_school/00_Arbeitsauftrag.md),
[Projektantrag](../_docs/_school/01_Projektantrag.md),
[Analyse und Planung](../_docs/_school/02_Analyse-Planung.md) (besonders Kap. 5,
6, 8, 9, 12, 16). Architekturkonkretisierung:
[03_SOFTWAREARCHITEKTUR.md](03_SOFTWAREARCHITEKTUR.md).
Label-Katalog: [01_GITHUB_SETUP.md](01_GITHUB_SETUP.md).

Die Aufteilung folgt der **abgegebenen** 80-h-Planung. Querschnittsarbeit
(Backend, API, Tests im jeweiligen Issue) ist innerhalb der Schätzungen
berücksichtigt und wird nicht zusätzlich als fiktiver Zeitblock angesetzt.
Sollte diese Schätzung praktisch nicht ausreichen, tatsächliche Abweichung
dokumentieren, Aufwand mit Nutzer neu priorisieren und Muss-Anforderungen
nicht stillschweigend herabstufen. Inkrementelle technische Dokumentation ist
laufend Teil der jeweiligen Umsetzung; die 12 h Abschlussdokumentation bleiben
separat.

## Überblick und Zuordnung

| ID  | Titel                                         | Phase    |   h | Labels                                   | Abhängigkeiten |
| --- | --------------------------------------------- | -------- | --: | ---------------------------------------- | -------------- |
| B01 | Repository und Architekturgrenzen vorbereiten | 5.1      |   1 | type:chore, area:repo, priority:p0       | –              |
| B02 | Workspaces, Konfiguration und API-Grundgerüst | 5.2      |   2 | type:chore, area:backend, priority:p0    | B01            |
| B03 | Reproduzierbare lokale Entwicklungsumgebung   | 5.3, 5.5 |   2 | type:chore, area:repo, priority:p0       | B02            |
| B04 | CI und Qualitäts-Gate                         | 5.4      |   1 | type:chore, area:repo, priority:p0       | B03            |
| I01 | Client-Grundstruktur und Mobile-Basis         | 6.1      |   3 | type:feature, area:client, priority:p0   | B04            |
| I02 | Interaktive MapLibre-Karte                    | 6.2      |   4 | type:feature, area:map, priority:p0      | I01            |
| I03 | Standort ermitteln und darstellen             | 6.3      |   2 | type:feature, area:map, priority:p0      | I02            |
| I04 | Kartensuche und Geocoding                     | 6.4      |   2 | type:feature, area:map, priority:p0      | I02            |
| I05 | Kartendarstellung konfigurieren               | 6.5      |   2 | type:feature, area:map, priority:p0      | I02            |
| I06 | Admin-Grundstruktur und Dashboard             | 6.6      |   3 | type:feature, area:admin, priority:p0    | B04            |
| I07 | Firebase-Authentifizierung und Autorisierung  | 6.7      |   2 | type:feature, area:security, priority:p0 | I06            |
| I08 | Manuelle Warnungserstellung                   | 6.8      |   2 | type:feature, area:backend, priority:p0  | I07            |
| I09 | Kontrollierter manueller Push-Versand         | 6.9      |   2 | type:feature, area:backend, priority:p0  | I08, I01       |
| Q01 | Testfälle und Traceability                    | 7.1      |   1 | type:test, area:qa, priority:p0          | M2-Gate        |
| Q02 | Automatisierte Funktionstests ausführen       | 7.2      |   2 | type:test, area:qa, priority:p0          | Q01            |
| Q03 | Manuelle Geräte- und Funktionstests           | 7.3      |   1 | type:test, area:qa, priority:p0          | Q01            |
| Q04 | Festgestellte Fehler beheben                  | 7.4      |   1 | type:bug, area:qa, priority:p0           | Q02, Q03       |
| Q05 | Testergebnisse konsolidieren                  | 7.5      |   1 | type:docs, area:qa, priority:p0          | Q04            |
| A01 | MVP-Abnahme anhand der Kriterien              | 8.1      |   2 | type:test, area:qa, priority:p0          | Q05            |
| A02 | Abnahmeabweichungen korrigieren               | 8.2      |   1 | type:bug, area:qa, priority:p0           | A01            |
| A03 | Erneute Prüfung und Abnahmestand              | 8.3      |   1 | type:test, area:qa, priority:p0          | A02            |
| D01 | End-User-Dokumentation                        | 9.1      |   3 | type:docs, area:docs, priority:p1        | A03            |
| D02 | Entwicklerdokumentation                       | 9.2      |   4 | type:docs, area:docs, priority:p1        | A03            |
| D03 | Schulische Projektdokumentation               | 9.3      |   3 | type:docs, area:docs, priority:p0        | D01, D02       |
| D04 | Fazit, Ausblick und Abschluss                 | 9.4      |   2 | type:docs, area:docs, priority:p0        | D03            |

| Meilenstein                      | Issues        |   Gesamt |
| -------------------------------- | ------------- | -------: |
| M1 – Technische Projektgrundlage | B01–B04       |      6 h |
| M2 – MVP-Implementierung         | I01–I09       |     22 h |
| M3 – Qualitätssicherung          | Q01–Q05       |      6 h |
| M4 – Abnahme und Korrekturen     | A01–A03       |      4 h |
| M5 – Projektdokumentation        | D01–D04       |     12 h |
| **Phasen 5–9**                   | **25 Issues** | **50 h** |

M0 30 h + Phasen 5–9 50 h = 80 h Projektplanung. M2 umfasst 9 Aufgaben.
Die Einträge Q04/A02 sind geplante Korrektur-Slots, keine Behauptung über
existierende Fehler. Gibt es keine Fehler, Ergebnis und nachvollziehbare
Nicht-Erforderlichkeit dokumentieren; tatsächliche Bugs als eigene verlinkte
Issues mit reproduzierbarem Sachverhalt erfassen. Den Slot gegebenenfalls
schließen, ohne einen Fix zu erfinden.

---

## M1 – Technische Projektgrundlage (6 h) · AKTUELL

### B01 – Repository strukturieren und Architekturgrenzen festlegen

**Phase:** 5.1 · **Schätzung:** 1 h · **Bezug:** NF01, NF06; Analyse Kap. 4, 8.

**Auftrag:** Vorhandenen Code, offene Änderungen, Lockfiles, Git-Remotes und
wiederverwendbare Teile von OpenWarnDEV inventarisieren. Github-Setup aus
`01_GITHUB_SETUP.md` abgleichen; echte Issue-Verknüpfungen nach Anlage
erfassen. App- und Paketstruktur an der Zielarchitektur ausrichten, ohne
funktionierende Implementierungen ungeprüft zu löschen. Abweichungen zur
vorgeschlagenen Struktur in einer kurzen ADR festhalten.

**Abnahmekriterien:**

- [x] Repository-Inventar, Ausgangscommit (falls vorhanden) und Wiederverwendung
      bzw. konkrete Zugriffsblocker dokumentiert.
- [x] Client, Admin, Backend und geteilte Verträge haben klare Orte und Grenzen.
- [x] AGENTS.md, \_PROJECT/, README und Quellenablage korrekt berücksichtigt.
- [x] GitHub-Label-/Milestone-/Issue-Katalog ist bereit; bei freigegebenem
      Zugang tatsächlich synchronisiert, sonst explizit offen/blockiert.
- [x] Kein Verlust von bestehender Git-Historie oder Nutzeränderungen.

**Bearbeitungsstand (2027-01-01):** Die lokalen B01-Abnahmekriterien sind
erfüllt und in `_docs/architecture/01_REPOSITORY.md` belegt. PR #27 wurde in
`master` gemergt; GitHub-Issue #1 bleibt offen und ist nicht per PR geschlossen.

### B02 – Workspace, Konfiguration, Modul- und API-Grundgerüst

**Phase:** 5.2 · **Schätzung:** 2 h · **Bezug:** F10, F11, F12; NF01, NF02,
NF04, NF06, NF08; Analyse Kap. 4, 9.

**Auftrag:** Kompatiblen bestehenden Paketmanager verwenden, ggf. Workspaces
einrichten. TypeScript, Lint, App-Startpunkte, gemeinsame DTO-Verträge und
Backend-Modulgrenzen konfigurieren. Health-Route unter /api/v1/health
implementieren. Separaten Ingestion-/Processing-Vertrag für spätere
Datenquellen, Warning- und Notification-Grenzen so weit wie für M2 nötig;
keine externen Live-Integrationen. Definiere die API-Fehlerstruktur.

**Abnahmekriterien:**

- [x] Einheitliche Konfiguration und nachvollziehbare App-/Modulgrenzen.
- [x] API-Health liefert einen echten definierten Status (keine vorgetäuschte
      Firestore-/FCM-Verfügbarkeit).
- [x] Shared-Paket enthält nur plattformneutrale Verträge, keine Server-Secrets.
- [x] Mindestens drei fachlich getrennte, tatsächlich genutzte Module spätestens
      in M2; in M1 sinnvolle Startpunkte und überprüfbare Importgrenzen.
- [x] Ein Test prüft mindestens die API-Basis oder einen zentralen Vertrag.

**Bearbeitungsstand (2027-01-01):** Die lokalen B02-Abnahmekriterien sind auf
Branch `chore/2-workspaces-api-foundation` umgesetzt und geprüft. `npm run lint`,
`npm run typecheck`, `npm test` (1 Test) und `npm run build` (Client, Admin,
Server) waren erfolgreich. GitHub-Issue #2 bleibt bis zum PR-Merge offen.

### B03 – Lokale Entwicklungsumgebung und Abhängigkeiten

**Phase:** 5.3, 5.5 · **Schätzung:** 2 h · **Bezug:** NF05, NF06, NF07.

**Auftrag:** Abhängigkeiten reproduzierbar installieren, ein gemeinsames
Startkommando und klare Ports/URLs definieren. Env-Beispiele, Firebase-
Emulator-/Mock-Strategie, getrennte Konfiguration für Browser und Backend
und sichere Fehlerbehandlung realisieren. Neue Abhängigkeiten begründen.
Firebase Auth, Firestore und FCM werden fachlich in I07–I09 integriert;
M1 soll auch ohne produktive Credentials startbar sein.

**Abnahmekriterien:**

- [x] Reproduzierbare Installation aus Lockfile und dokumentierter Node-Version.
- [x] Client, Admin und Server starten lokal; Health-Endpoint aufrufbar.
- [x] `.env.example` enthält nur Platzhalter und relevante Variablen.
- [x] Fehlende externe Konfiguration verursacht klare Hinweise, keinen
      Crash der gesamten Basis und keine falsche Erfolgsmeldung.
- [x] Befehle und bekannte Setup-Einschränkungen in README dokumentiert.

**Bearbeitungsstand (2027-01-01):** `npm run dev` startet Client, Admin und
Server mit `concurrently`; die lokalen Smoke-Tests lieferten HTTP 200 für beide
Web-Apps und den erwarteten Health-Payload. `npm ci` aus dem Lockfile war
erfolgreich; Node.js `>=22.13.0` ist dokumentiert. `.env.example` enthält nur
eine öffentliche lokale API-URL und nicht geheime Firebase-Emulator-Platzhalter.
Die aktuellen Apps benötigen und lesen keine dieser Variablen. Firebase,
Geocoding und FCM sind nicht integriert; README und Architektur-Dokumentation
weisen deshalb klar auf inaktive Provider und die begrenzte Bedeutung des
Health-Status hin. Die B03-Kriterien sind lokal umgesetzt; Issue #3 bleibt bis
zum Merge des B03-PR offen.

### B04 – CI, Tests und Qualitäts-Gate

**Phase:** 5.4 · **Schätzung:** 1 h · **Bezug:** NF06, NF07.

**Auftrag:** Root-Skripte für lint, typecheck, test und build sowie CI-Workflow
einrichten. Tests offline bzw. per Mocks/Emulator ausführen. Echte Prüfergebnisse
melden, GitHub-PR-Checks/Branchschutz nach erfolgreichem Lauf konfigurieren,
soweit freigegeben.

**Abnahmekriterien:**

- [x] CI installiert gelockte Abhängigkeiten und führt alle vier Prüfungen aus.
- [x] Root-Befehle tatsächlich lokal ausgeführt; Ergebnisse festgehalten.
- [x] Keine produktiven Secrets/Push-Aufrufe im Workflow.
- [x] Ein repräsentativer Test vorhanden, nicht nur leeres Testskript.
- [x] CI-Zustand und ggf. fehlende Remote-Berechtigungen transparent.

**Bearbeitungsstand (2027-01-01):** `.github/workflows/ci.yml` läuft für PRs
nach `master` und Pushes auf `master`. `npm ci`, Lint, Typecheck, Test und Build
bestanden lokal; der repräsentative Health-Route-Test bestand (1 Test). Der
GitHub-Actions-Lauf [#1](https://github.com/FlorianCramer/OpenWarnDE-school/actions/runs/53207679964)
für PR #30 und Commit `a43f5b3` ist ebenfalls erfolgreich. Der Workflow ist
aktiv, verwendet keine Secrets oder produktiven Dienste und hat nur
`contents: read`. Branchschutz wurde nicht geändert, da dafür keine gesonderte
Freigabe vorliegt. Issue #4 bleibt bis zum Merge von PR #30 offen.

### M1-Gate

Alle B-Issues geprüft; Anwendungen lokal startbar, Health-Route und Test vorhanden,
Modulgrenzen und sichere Konfiguration dokumentiert, tatsächliche Ergebnisse
für lint/typecheck/test/build vorliegend. GitHub-Setup bereit bzw. real
synchronisiert; ein fehlender Remote-Zugang wird ausdrücklich als organisatorischer
Blocker benannt und nicht als erledigt gewertet. **M1 ist keine MVP-Abnahme.**
Vor M2 einen kurzen Status mit offenen Blockern, Entscheidungen und Vorschlag
zur nächsten Aufgabe vorlegen. Neue Freigabe für M2 abwarten.

---

## M2 – MVP-Implementierung (22 h)

Die Muss-Anforderungen F01–F08 werden in M2 vollständig angestrebt. M1 ist
keine Entschuldigung, Suche oder Push im endgültigen MVP nur als Platzhalter
zu belassen. Zahlungsfunktionen, produktiver Warnbetrieb und Live-Ingestion
gehören nicht dazu.

### I01 – Client-Grundstruktur und Mobile-Basis

**Phase:** 6.1 · **Schätzung:** 3 h · **Bezug:** F09, NF05, NF06.

**Auftrag:** Öffentlichen Client strukturieren, responsive Layout und zentrale
API-Konfiguration aufbauen. Geeignete Vorgängerkomponenten übernehmen. Browser-
und Capacitor-spezifische Funktionen hinter klarer Schnittstelle halten; prüfen,
ob die Client-Buildform mit Capacitor kompatibel ist. Keine Next.js-Server-
Fachlogik im nativen Client voraussetzen.

**Abnahmekriterien:**

- [ ] Öffentlicher Client ohne Admin-Login erreichbar, sinnvolle Lade-/Fehlerzustände.
- [ ] Desktop und mobile Viewports nutzbar; Basis für Touch/Capacitor dokumentiert.
- [ ] Ein typisierter API-Client vorhanden, zentrale Backend-Basis-URL.
- [ ] Mobile Bereitstellung real geprüft, soweit Testgerät/Build verfügbar;
      andernfalls klar als noch nicht vollständig verifiziert markieren.

### I02 – Interaktive MapLibre-Karte

**Phase:** 6.2 · **Schätzung:** 4 h · **Bezug:** F01, NF05.

**Auftrag:** MapLibre-Kartenansicht mit Deutschland-Fokus, Zoom/Navigation,
Touch und korrekter Attribution integrieren. Bestehende Terrain-/Gebäude-
Funktionen nach Möglichkeit übernehmen, ansonsten MVP priorisieren.
Map-Instanz/Lifecycle isolieren; keine direkte fachliche Wetter-/Warndaten-
Verarbeitung im Client.

**Abnahmekriterien:**

- [ ] Karte wird angezeigt, kann verschoben/gezoomt und bedient werden.
- [ ] Korrekte Initialansicht und Attribution, responsive Darstellung.
- [ ] Fehler bei nicht verfügbarem Kartenstil/Tile-Dienst verständlich.
- [ ] Map-Instanz beim Komponentenwechsel korrekt aufgeräumt.

### I03 – Standort ermitteln und darstellen

**Phase:** 6.3 · **Schätzung:** 2 h · **Bezug:** F02, F09, NF05.

**Auftrag:** Standortadapter für Browser/Capacitor mit expliziter
Berechtigungsabfrage, Positionsmarker und Recenter-Funktion.
Kein unnötiges Speichern oder Protokollieren von Koordinaten.

**Abnahmekriterien:**

- [ ] Nutzer kann Standort auf Anfrage ermitteln und in Karte anzeigen.
- [ ] Recenter funktioniert; Ablehnung/Timeout/fehlende Unterstützung behandelt.
- [ ] Karte bleibt ohne Standort nutzbar.
- [ ] Erfolgs- und Fehlerpfad automatisiert oder nachvollziehbar manuell geprüft.

### I04 – Kartensuche und Geocoding

**Phase:** 6.4 · **Schätzung:** 2 h · **Bezug:** F03, NF02, NF08.

**Auftrag:** Suchfeld, Ergebnisliste und Auswahl (Kartenfokus) realisieren.
Austauschbarer Geocoder über serverseitigen Provider/Adapter, soweit kein
bereits zulässiger kompatibler Dienst vorhanden ist. Provider-Bedingungen,
Attribution, Quoten und Datenschutz berücksichtigen. Keine unkontrollierten
Requests pro Tastendruck; API-Fehler und leere Ergebnisse behandeln.

**Abnahmekriterien:**

- [ ] Reale Ortsabfrage liefert Treffer und Auswahl fokussiert die Karte.
- [ ] Leere Eingabe, keine Treffer, Zeitüberschreitung und Netzwerkfehler behandelt.
- [ ] Provider austauschbar; Test verwendet Fake-Provider, keine Live-API.
- [ ] Unkonfigurierter echter Dienst wird als Blocker für F03 dokumentiert,
      ein bloßer Mock gilt nicht als vollständiger Nachweis.

### I05 – Kartendarstellung konfigurieren

**Phase:** 6.5 · **Schätzung:** 2 h · **Bezug:** F04.

**Auftrag:** Typisierte Konfiguration für Kartendarstellung und mindestens
eine sinnvoll funktionsfähige Anpassung umsetzen, z. B. Wahl eines vorhandenen
Kartenstils oder Layer-Sichtbarkeit; bestehende 2D-/3D-Funktionen nutzen,
wenn stabil verfügbar. Keine komplette Layer-Verwaltungsplattform.

**Abnahmekriterien:**

- [ ] Anpassung ist in UI sichtbar und wirkt tatsächlich auf die Karte.
- [ ] Kartensteuerung bleibt danach bedienbar; Konfigurationsfehler behandelt.
- [ ] Map-Logik und UI sind getrennt, Optionen typisiert.

### I06 – Admin-Grundstruktur und Dashboard

**Phase:** 6.6 · **Schätzung:** 3 h · **Bezug:** F05, NF06.

**Auftrag:** Minimalistische Verwaltungs-App mit Login-Route, geschütztem
Layout (Schutz in I07), Dashboard und Warnungsbereich vorbereiten.
Wiederverwendbare Sidebar/Header, Formular- und Fehlerzustände.
Dashboard mit Backend-Status und angemeldetem Nutzer nach I07.

**Abnahmekriterien:**

- [ ] Admin-Oberfläche erreichbar, Navigation und Warnungsbereich vorhanden.
- [ ] Health-Anzeige unterscheidet erreichbares Backend von Fehler.
- [ ] Admin-Schreibfunktion bis I07 gesperrt; keine Platzhalter als echte Auth.
- [ ] Mobile/kleine Viewports grundsätzlich bedienbar.

### I07 – Firebase Authentication und serverseitige Zugriffskontrolle

**Phase:** 6.7 · **Schätzung:** 2 h · **Bezug:** F06, NF03.

**Auftrag:** Firebase-Auth-Login und Logout im Admin, ID-Token an Backend;
Firebase Admin SDK ausschließlich serverseitig. Serverseitig Token und
berechtigtes, aktives Benutzerprofil prüfen. Separates, nicht vom Nutzer
veränderbares Rollenmodell (admin; dev read-only nur falls erforderlich).
Restriktive Firestore Rules. Rechte niemals nur im UI prüfen.

**Abnahmekriterien:**

- [ ] Login/Logout und Behandlung ungültiger/abgelaufener Sitzung.
- [ ] Unauthentifiziert 401; authentifiziert ohne erforderliche Rechte 403.
- [ ] Berechtigter aktiver Admin kann geschützten Endpunkt nutzen.
- [ ] Admin-SDK/Secrets nicht im Browser; Benutzer kann Rolle nicht ändern.
- [ ] Tests für Erlaubnis, Denial und abgelaufenes/ungültiges Token;
      Emulator/Mocks kennzeichnen. Reale Firebase-Konfiguration separat prüfen.

### I08 – Warnungsentwurf erstellen und kontrolliert veröffentlichen

**Phase:** 6.8 · **Schätzung:** 2 h · **Bezug:** F07, F11, NF01, NF03, NF04.

**Auftrag:** Warning-Modul mit Service, Validierung und Firestore-Repository
real integrieren. Admin erfasst Titel, Text, Kategorie/Schweregrad und
optionale Gültigkeit; Entwurf wird gespeichert und angezeigt. Minimaler
bewusster Publish-Statusübergang für die spätere Push-Aktion;
Veröffentlichung und Versand sind getrennte Vorgänge. Öffentliche API (wenn
Warnungen dort genutzt werden) filtert veröffentlichte, freigegebene Warnungen.
Keine automatische Risikoeinstufung. Kein komplexes Geo-Editor-UI.

**Abnahmekriterien:**

- [ ] Berechtigter Admin erstellt gültigen Entwurf; persistiertes Dokument
      wird nach Neuladen geladen.
- [ ] Ungültige Eingaben und unberechtigte Schreibzugriffe abgelehnt.
- [ ] Entwurf bleibt intern; Veröffentlichung erfolgt ausschließlich
      bewusst durch berechtigten Nutzer.
- [ ] Erstellung/Veröffentlichung löst keinerlei automatische Push-Nachricht aus.
- [ ] Tests für Validierung, Speichern, Rechte und Status-/Sichtbarkeitsregeln.

### I09 – Kontrollierter manueller FCM-Push-Versand

**Phase:** 6.9 · **Schätzung:** 2 h · **Bezug:** F08, NF03, NF08 (analog
austauschbarer Benachrichtigungsprovider).

**Auftrag:** Notification-Service mit Mock- und FCM-Adapter. Admin kann eine
freigegebene Testwarnung bewusst nach Bestätigung auslösen. Erlaube ausschließlich
explizit konfigurierte einzelne Testempfänger (z. B. ein eigenes Testgerät mit
Einwilligung); kein Produktions-Topic, keine breite Zielgruppe. Opt-in und
Empfang im geeigneten Testclient nachweisen (Web-FCM benötigt kompatiblen
Browser, Berechtigung und Service Worker; andere Plattformen separat prüfen).
UI zeigt Anbieterstatus, nicht ungeprüfte Zustellung. Echte Sendung nur nach
ausdrücklicher Freigabe des Projektbearbeiters und mit Testprojekt.

**Abnahmekriterien:**

- [ ] Keine automatische Sendung, kein Push ohne gültige Admin-Rechte.
- [ ] Mock prüft den vollständigen fachlichen Ablauf ohne externe Sendung.
- [ ] Firebase-Provider kann mit freigegebener Testkonfiguration durch
      manuelle Aktion eine Testnachricht auslösen; tatsächlicher Empfang wird
      am Testgerät manuell belegt, Providerannahme allein genügt nicht.
- [ ] Fehlender/abgelehnter Versand und unkonfigurierte Testziele werden
      verständlich gemeldet; keine Geheimnisse/Tokens in Logs.
- [ ] Keine produktiven Zugangsdaten, keine Massenwarnungen, kein spontaner
      echter Versand durch Codex. Bei fehlenden Credentials/Empfang ist F08
      bis zur echten Verifikation offen oder nur teilweise nachgewiesen.

### M2-Gate

F01–F08 abgleichbar mit den ursprünglichen Anforderungen; keine stillen
Platzhalter oder als Erfolg dargestellten Mocks. NF01–NF08 anhand des
tatsächlichen Stands bewerten. F09/F10/F11 (Soll) und F12 (Kann) separat
bewerten, offene Integrationen und Risiken explizit nennen. Ist-Nachweise und
Abweichungen als Grundlage für M3 festhalten. Keine finale Abnahme behaupten.

---

## M3 – Qualitätssicherung (6 h)

### Q01 – Testfälle und Traceability (1 h, Phase 7.1)

**Auftrag:** Testmatrix für F01–F12, NF01–NF08 und Abnahmekriterien aus Kap. 16
erstellen; vorhandene automatisierte/manuelle Fälle zuordnen.

- [ ] Eindeutige Test-IDs, Voraussetzungen, Schritte, Soll-Ergebnis, Bezug
      zur Anforderung und erwartete Umgebung.
- [ ] Sicherheits-/Negativfälle sowie Geräte-/Konfigurationsgrenzen enthalten.

### Q02 – Automatisierte Funktionstests (2 h, Phase 7.2)

**Auftrag:** Relevante Tests vervollständigen und tatsächlich ausführen;
Auth, Warnungen, API, Provider, Architektur sowie vorhandene Frontend-Logik.

- [ ] Testlauf mit Ausführungsbefehl, Anzahl/Ergebnis und Commit/PR dokumentiert.
- [ ] Tests ohne produktive Daten, Fehler und nicht ausführbare Tests markiert.

### Q03 – Manuelle Geräte- und Funktionstests (1 h, Phase 7.3)

**Auftrag:** Karte, Standort, Suche, Darstellung, Admin/Login, Warnung,
Testpush und Geräte-/Viewport-Nutzung nach Testfällen prüfen.

- [ ] Browser/Gerät, Testfall, Ergebnis und Nachweis erfasst.
- [ ] Testempfang nur für vorher freigegebenes Ziel; nicht verfügbares Gerät
      bzw. Credential als nicht geprüft ausweisen.

### Q04 – Festgestellte Fehler beheben (1 h, Phase 7.4)

**Auftrag:** Reale Fehler anhand Bug-Issues priorisieren, beheben und retesten;
Muss-Anforderungen und Sicherheit zuerst.

- [ ] Reproduzierbarer Fehler verlinkt; Fix und Regressionstest bzw. erneute
      manuelle Prüfung dokumentiert.
- [ ] Nicht behobene Fehler mit Auswirkungen, Priorität und nächster Aktion.

### Q05 – Testergebnisse konsolidieren (1 h, Phase 7.5)

**Auftrag:** Tatsächliche Testnachweise in \_docs/testing/ oder vorhandener
Struktur zusammenführen.

- [ ] Bestanden, fehlgeschlagen, blockiert und nicht ausgeführt klar getrennt.
- [ ] Matrix verweist auf relevante Issues/PRs/CI und manuelle Belege.
- [ ] Keine aus Mocks abgeleiteten Behauptungen über Live-Systeme.

### M3-Gate

Testprotokoll liegt vor; reale Fehler behoben oder transparent offen, kritische
Risiken werden an A01 übergeben. Nicht geprüfte Kriterien gelten nicht als
bestanden.

## M4 – Abnahme und Korrekturen (4 h)

### A01 – Abnahmetests (2 h, Phase 8.1)

**Auftrag:** Kap. 16 der Analyse vollständig prüfen. Interne Abnahme mit dem
Projektbearbeiter vorbereiten (externe schulische Abnahme nicht vortäuschen).

- [ ] Jedes Kriterium besitzt Prüfergebnis und realen Nachweis.
- [ ] Abweichungen und offene Muss-Anforderungen sind benannt.
- [ ] Protokoll zur Entscheidung durch Projektbearbeiter bereit.

### A02 – Abnahmeabweichungen korrigieren (1 h, Phase 8.2)

**Auftrag:** Freigegebene Abnahmefehler beheben, Änderung auf Scope beschränken.

- [ ] Konkretes Abnahmekriterium und Bug-Issue verknüpft.
- [ ] Nachprüfung dokumentiert; neue Risiken/Seiteneffekte untersucht.
- [ ] Keine offenen kritischen Fehler stillschweigend akzeptiert.

### A03 – Erneute Prüfung und Abschlussstand (1 h, Phase 8.3)

**Auftrag:** Korrigierten Stand erneut testen, Build-/Commit-Stand bestimmen.

- [ ] Relevante Checks erneut ausgeführt und Ergebnisse dokumentiert.
- [ ] Finaler technischer Stand eindeutig referenziert.
- [ ] Abnahmeentscheidung vom Projektbearbeiter bestätigt oder noch offen,
      kein erfundener Abnahmevermerk. Optionaler Release-Tag nur nach Freigabe.

### M4-Gate

Abnahmeprotokoll mit tatsächlichem Status und Freigabeentscheidung.
Sind Muss-Kriterien offen, keine vollständige MVP-Abnahme deklarieren.

## M5 – Projektdokumentation (12 h)

### D01 – End-User-Dokumentation (3 h, Phase 9.1)

**Auftrag:** Karte, Suche, Standort, Darstellung, Admin-Bedienung sowie
Testwarn-/Push-Einschränkungen für Nutzer erklären.

- [ ] Echte Bedienabläufe, Hinweise zu Berechtigungen und Fehlerfällen.
- [ ] Prototypcharakter und keine offizielle aktive Gefahrenwarnung klar.

### D02 – Entwicklerdokumentation (4 h, Phase 9.2)

**Auftrag:** Architekturdiagramme, Installations-/Startanleitung, Env,
Module, API, Datenmodelle, Firebase, Tests und Entscheidungen vervollständigen.

- [ ] Beschreibt den implementierten Stand, nicht nur geplante Ordner.
- [ ] Reproduzierbarer Einstieg, Schnittstellen und bekannte Grenzen.

### D03 – Schulische Projektdokumentation (3 h, Phase 9.3)

**Auftrag:** Dokumentation gemäß Arbeitsauftrag (10–15 Seiten + Anhang)
auf Basis der eingereichten Planung und tatsächlichen Durchführung erstellen.

- [ ] Prozessschritte, fachlicher Hintergrund, Qualitätssicherung, Standards,
      Entscheidungen, Abweichungen, Tests und Abnahme nachvollziehbar.
- [ ] Geeignete Nachweise (Issues, PRs, ADRs, Diagramme, echte Zeitaufwände).
- [ ] End-User- und Entwicklerdokumentation sinnvoll referenziert; Datenschutz
      und schulische Regeln zur Eigenleistung/KI-Nutzung eingehalten.

### D04 – Fazit und Ausblick (2 h, Phase 9.4)

**Auftrag:** Technisches und wirtschaftliches Fazit, Zielerreichung, Grenzen,
Ausblick, formale Prüfung der Dokumentation.

- [ ] Ursprünglichen 80-h-Plan mit tatsächlich erfassten Ist-Zeiten vergleichen,
      keine Arbeitszeiten erfinden.
- [ ] Offene Folgefunktionen als Ausblick klar außerhalb MVP markieren.
- [ ] Formale und inhaltliche Endprüfung durch Projektbearbeiter.

### M5-Gate

Vollständige, tatsächlich belegte Dokumentation zur Prüfung/Abgabe bereit.
Abgabe und Präsentation nicht als erfolgt kennzeichnen, bevor bestätigt.
Präsentationstermin gesondert nach schulischen Vorgaben planen; keine zusätzliche
Zeit in den 80-h-Plan hineinrechnen.

---

## Anforderungs-Traceability (vorläufige Planung)

Die Zuordnung ist kein Erfüllungsstatus. Umfang und Priorität aus Analyse-Planung
Kap. 5 bleiben erhalten. Alle betroffenen Anforderungen in Issue und PR
referenzieren. Q01–Q05 und A01–A03 prüfen die gesamte Matrix.

| ID   | Priorität | Umsetzungsbezug   | Erwarteter Nachweis                                         |
| ---- | --------- | ----------------- | ----------------------------------------------------------- |
| F01  | Muss      | I02               | Interaktive Karte inkl. Fehlersituation                     |
| F02  | Muss      | I03               | Standort erfolgreich/verweigert                             |
| F03  | Muss      | I04               | Ergebnis einer echten Suche, Auswahl                        |
| F04  | Muss      | I05               | Sichtbar wirksame Darstellungseinstellung                   |
| F05  | Muss      | I06               | Funktionsfähige Admin-Oberfläche                            |
| F06  | Muss      | I07, I08, I09     | 401/403/erlaubter Zugriff, Regeln                           |
| F07  | Muss      | I08               | Persistierter Warnungsentwurf, Validierung                  |
| F08  | Muss      | I09               | Kontrollierter Testpush mit real belegtem Empfang           |
| F09  | Soll      | I01–I03           | Web/mobile Bedienbarkeit, ggf. native Prüfung               |
| F10  | Soll      | B02, I04          | Austauschbare Provider/normalisierte Verträge               |
| F11  | Soll      | B02, I07–I09      | /api/v1 und dokumentierte DTOs                              |
| F12  | Kann      | B02               | Erweiterbare Modulgrenzen, kein zusätzlicher Modus nötig    |
| NF01 | Muss      | B01, B02, I07–I09 | Mindestens drei fachliche Module und Importgrenzen          |
| NF02 | Muss      | B02, I04, I08     | Client nutzt normalisierten Vertrag unabhängig vom Provider |
| NF03 | Muss      | I07–I09           | Serverseitige Token-/Rollen-/Rechteprüfung                  |
| NF04 | Muss      | B02, I04, I07–I09 | Einheitliche versionierte API/Fehler                        |
| NF05 | Muss      | I01–I03, Q03      | Prüfung unterstützter mobiler/Web-Geräte                    |
| NF06 | Muss      | B01–B04, D02      | Struktur, ADRs, Entwickleranleitung                         |
| NF07 | Muss      | B04, Q01–Q05      | CI, automatisierte und manuelle Nachweise                   |
| NF08 | Muss      | B02, I04          | Austausch-/Erweiterungstest über Adapter                    |

## GitHub-Mapping

Verifiziert am 2027-01-01: Alle 25 Issues sind vorhanden, offen, `FlorianCramer` zugewiesen und dem vorgesehenen Meilenstein M1–M5 zugeordnet. Alle 18 Projektlabels existieren; jedes Issue trägt seine drei Soll-Labels.

Titel und Beschreibungen wurden kontrolliert aus der fehlerhaften Windows-1252/UTF-8-Darstellung bereinigt und anschließend einzeln von GitHub zurückgelesen. Für Titel, Body, Status, Assignees, Labels und Milestone stimmten Soll und Ist. Kommentare wurden nicht verändert. Alle 26 Abhängigkeitslinks verweisen auf vorhandene Issues.

| Planungs-ID | GitHub-Issue                                                        | Status / Metadaten                        |
| ----------- | ------------------------------------------------------------------- | ----------------------------------------- |
| B01         | [#1](https://github.com/FlorianCramer/OpenWarnDE-school/issues/1)   | offen; Labels und Meilenstein verifiziert |
| B02         | [#2](https://github.com/FlorianCramer/OpenWarnDE-school/issues/2)   | offen; Labels und Meilenstein verifiziert |
| B03         | [#3](https://github.com/FlorianCramer/OpenWarnDE-school/issues/3)   | offen; Labels und Meilenstein verifiziert |
| B04         | [#4](https://github.com/FlorianCramer/OpenWarnDE-school/issues/4)   | offen; Labels und Meilenstein verifiziert |
| I01         | [#5](https://github.com/FlorianCramer/OpenWarnDE-school/issues/5)   | offen; Labels und Meilenstein verifiziert |
| I02         | [#6](https://github.com/FlorianCramer/OpenWarnDE-school/issues/6)   | offen; Labels und Meilenstein verifiziert |
| I03         | [#7](https://github.com/FlorianCramer/OpenWarnDE-school/issues/7)   | offen; Labels und Meilenstein verifiziert |
| I04         | [#8](https://github.com/FlorianCramer/OpenWarnDE-school/issues/8)   | offen; Labels und Meilenstein verifiziert |
| I05         | [#9](https://github.com/FlorianCramer/OpenWarnDE-school/issues/9)   | offen; Labels und Meilenstein verifiziert |
| I06         | [#10](https://github.com/FlorianCramer/OpenWarnDE-school/issues/10) | offen; Labels und Meilenstein verifiziert |
| I07         | [#11](https://github.com/FlorianCramer/OpenWarnDE-school/issues/11) | offen; Labels und Meilenstein verifiziert |
| I08         | [#12](https://github.com/FlorianCramer/OpenWarnDE-school/issues/12) | offen; Labels und Meilenstein verifiziert |
| I09         | [#13](https://github.com/FlorianCramer/OpenWarnDE-school/issues/13) | offen; Labels und Meilenstein verifiziert |
| Q01         | [#14](https://github.com/FlorianCramer/OpenWarnDE-school/issues/14) | offen; Labels und Meilenstein verifiziert |
| Q02         | [#15](https://github.com/FlorianCramer/OpenWarnDE-school/issues/15) | offen; Labels und Meilenstein verifiziert |
| Q03         | [#16](https://github.com/FlorianCramer/OpenWarnDE-school/issues/16) | offen; Labels und Meilenstein verifiziert |
| Q04         | [#17](https://github.com/FlorianCramer/OpenWarnDE-school/issues/17) | offen; Labels und Meilenstein verifiziert |
| Q05         | [#18](https://github.com/FlorianCramer/OpenWarnDE-school/issues/18) | offen; Labels und Meilenstein verifiziert |
| A01         | [#19](https://github.com/FlorianCramer/OpenWarnDE-school/issues/19) | offen; Labels und Meilenstein verifiziert |
| A02         | [#20](https://github.com/FlorianCramer/OpenWarnDE-school/issues/20) | offen; Labels und Meilenstein verifiziert |
| A03         | [#21](https://github.com/FlorianCramer/OpenWarnDE-school/issues/21) | offen; Labels und Meilenstein verifiziert |
| D01         | [#22](https://github.com/FlorianCramer/OpenWarnDE-school/issues/22) | offen; Labels und Meilenstein verifiziert |
| D02         | [#23](https://github.com/FlorianCramer/OpenWarnDE-school/issues/23) | offen; Labels und Meilenstein verifiziert |
| D03         | [#24](https://github.com/FlorianCramer/OpenWarnDE-school/issues/24) | offen; Labels und Meilenstein verifiziert |
| D04         | [#25](https://github.com/FlorianCramer/OpenWarnDE-school/issues/25) | offen; Labels und Meilenstein verifiziert |

Es wurden keine doppelten Planungs-IDs oder Issue-Nummern festgestellt. M0 wurde über die verfügbare Integration nicht separat verifiziert.
