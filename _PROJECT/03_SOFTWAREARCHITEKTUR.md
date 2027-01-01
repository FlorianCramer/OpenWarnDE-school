# Softwarearchitektur – OpenWarnDE 2.0

## 1. Geltung und Architekturentscheidung

Diese technische Konkretisierung basiert auf der abgegebenen
[_docs/_school/02_Analyse-Planung.md](../_docs/_school/02_Analyse-Planung.md),
insbesondere Kap. 4, 5, 6, 8 und 9. Sie ersetzt die schulische Planung nicht.
Verbindliche Architekturentscheidung aus der Analyse: **modularer Monolith** mit
fachlich getrennten Bereichen, versionierter API und zentraler Verarbeitung
externer Daten. Keine Microservices im MVP.

Vorgeschlagene technische Details (Workspace-Struktur, Backend-Runtime,
konkretes Rollen-/Datenmodell, DTOs und Ports) sind mit dem realen Repository
abzugleichen. Sinnvolle vorhandene Architektur erhalten; Abweichungen
begründet als ADR dokumentieren. Eine saubere Architektur entsteht durch
nachgewiesene Verantwortlichkeiten und Abhängigkeitsgrenzen, nicht allein
durch viele Verzeichnisse.

### Qualitätsziele

- Wartbarkeit: eine fachliche Verantwortung pro Modul.
- Erweiterbarkeit: Datenquellen/Provider hinter stabilen Verträgen, keine
  Provider-DTOs in der App.
- Sicherheit: Server ist Autorisierungs- und Validierungsgrenze.
- Testbarkeit: Fachlogik ohne Netzwerk/Firestore testbar, Provider ersetzbar.
- Verständlichkeit: kleine Module, explizite Abhängigkeiten und nachvollziehbare
  Entscheidungen; keine generischen Abstraktionen auf Vorrat.
- Portabilität: öffentlicher Client für Web und Capacitor, ohne privilegierte
  Backend-Funktionen; Admin unabhängig von der öffentlichen App.

## 2. Systemkontext und Container

```mermaid
flowchart LR
  Citizen["Bürger / Testnutzer"] --> Web["Client<br/>Next.js / React / MapLibre<br/>Web / Capacitor"]
  Operator["Berechtigter Administrator"] --> Admin["Admin<br/>Next.js / React"]
  Web -->|"HTTPS /api/v1"| API["API / Route Handler"]
  Admin -->|"HTTPS /api/v1 + ID-Token"| API
  Web -->|"Kartengrundlage / Attribution"| Tiles["OSM / OpenFreeMap"]
  Admin -->|"Login"| Auth["Firebase Authentication"]
  Web -->|"Testempfang / Opt-in für Push"| FCM["Firebase Cloud Messaging"]
  subgraph Server["Backend: ein modularer Monolith"]
    API --> Authz["Auth / Users"]
    API --> Warnings["Warnings"]
    API --> Geocoding["Geocoding"]
    API --> Notifications["Notifications"]
    Notifications -->|"Freigabe prüfen"| Warnings
    Ingestion["Ingestion"] --> Processing["Processing"]
    Processing -. "zukünftig normalisierte Daten" .-> Warnings
  end
  Authz -->|"ID-Token verifizieren"| Auth
  Authz --> DB["Cloud Firestore"]
  Warnings --> DB
  Notifications -->|"nur freigegebenes Testziel"| FCM
  Geocoding --> Search["Geocoding-Provider"]
  Sources["DWD / Pegel / weitere Quellen"] -. "zukünftig" .-> Ingestion
```

DWD, Pegel und neue Datenquellen sind **zukünftige** Integrationen. In M1
sind ihre Verträge/Modulgrenzen relevant, kein produktiver Abruf. Kartentiles
und Kartenstile dürfen aus technischen Gründen direkt von der Kartenengine
geladen werden. Auch Firebase-Auth-Login und der technisch nötige
FCM-Testempfang laufen über das öffentliche SDK; administrative Fachzugriffe,
Warnungsdaten und externe fachliche Datenverarbeitung dagegen über das Backend.

## 3. Technologie- und Projektentscheidungen

| Aufgabe                | Grundlage                                   | Konkretisierung / Bedingung                                                                                                                                                                 |
| ---------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Client/Admin           | Next.js, React, TypeScript (Analyse Kap. 9) | bestehende kompatible App-Router-/UI-Struktur bevorzugen                                                                                                                                    |
| Kartenengine           | MapLibre GL JS; OpenStreetMap / OpenFreeMap | vorhandene Styles/Komponenten mit korrekter Attribution                                                                                                                                     |
| Mobile                 | Capacitor                                   | exportierbare Web-Assets bzw. kompatible App-Buildform nachweisen; keine serverabhängigen Next.js-Funktionen in nativem Client voraussetzen                                                 |
| Backend                | zentraler modularer Monolith                | Node.js mit Next.js Route Handlern als Vorschlag, wenn bestehender Stand geeignet; Node-Runtime für Admin SDK, nicht Edge. Bestehende passende Node-Serverlösung zulässig, ADR erforderlich |
| Datenhaltung/Auth/Push | Firebase (technisches Umfeld der Analyse)   | Firestore, Firebase Authentication, Firebase Admin SDK, FCM; Emulator/Mock im Entwicklungsbetrieb                                                                                           |
| Styling/State          | Ist-Zustand Tailwind/Flowbite, Zustand      | übernehmen falls sinnvoll; keine zusätzliche Bibliothek ohne Nutzen                                                                                                                         |
| Shared Contracts       | TypeScript                                  | JSON-kompatible DTOs, Laufzeitvalidierung im Server; z. B. bestehende Schema-Library nutzen                                                                                                 |
| Tests/CI               | automatisiert und manuell, GitHub           | vorhandene Testlösung (z. B. Vitest) und GitHub Actions                                                                                                                                     |

Kein unnötiges Upgrade/Fork oder Framework-Wechsel. Keine neue Firebase-Produktiv-
Projektanlage, kein Deployment und keine externen Quoten-/Kostenentscheidungen
ohne Freigabe. Lockfile und dokumentierte Node-Version sind verbindlich.

## 4. Logische und physische Struktur

Die folgende Verzeichnisstruktur ist eine Zielstruktur. Nicht existente Module
nur anlegen, wenn tatsächlich Code/Vertrag benötigt wird; keine Leerordner zur
Erfüllung einer Zeichnung. Bestehendes Monorepo-Namensschema kann beibehalten
werden.

```text
/
├── AGENTS.md                  # Root-Einstieg in die vollständigen Regeln
├── _PROJECT/                  # Projektsteuerung, Issues, Codex-Aufträge
├── _docs/
│   ├── _school/               # unveränderte Schulquellen, geschützt
│   ├── architecture/          # tatsächliche Architekturdokumentation
│   ├── decisions/             # ADRs bei konkreten Entscheidungen
│   ├── testing/               # tatsächliche Testfälle und Ergebnisse
│   └── implementation-log.md
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── pull_request_template.md
│   └── workflows/
├── client/
│   └── src/
│       ├── app/               # Navigation/Komposition, öffentliche Seiten
│       ├── features/
│       │   ├── map/            # Kartenkomponente, Lifecycle, Einstellungen
│       │   ├── location/       # Browser-/Capacitor-Standortadapter
│       │   ├── search/         # Suchinteraktion und API-Client
│       │   └── warnings/       # optionale Anzeige freigegebener Warnungen
│       ├── components/        # gemeinsam genutzte lokale UI
│       └── lib/               # API- und Plattformintegration
├── admin/
│   └── src/
│       ├── app/               # /login, /admin, /admin/dashboard, /admin/warnings
│       ├── features/
│       │   ├── auth/
│       │   ├── dashboard/
│       │   └── warnings/
│       ├── components/        # Sidebar/Header/Form etc.
│       └── lib/               # API-Client, Firebase Web-SDK
├── server/
│   └── src/
│       ├── app/api/v1/        # HTTP-Routen, ausschließlich Transport
│       ├── modules/
│       │   ├── auth/          # Identität, Autorisierungsregeln
│       │   ├── users/         # aktives Benutzerprofil, Rolle
│       │   ├── warnings/      # fachliche Regeln, Status, Persistenz
│       │   ├── notifications/  # Push-Anwendungsfall, Provider
│       │   ├── geocoding/      # Anbieteradapter für Suche
│       │   ├── ingestion/     # Vertrag externer Datenquellen
│       │   └── processing/    # Normalisierung, Validierung
│       ├── config/            # env-Validierung, minimale Composition Root
│       └── shared/            # serverinterne technische Hilfen
├── packages/
│   └── shared/                # öffentliche, plattformneutrale DTOs/Verträge
├── firebase.json              # falls Emulator/Firebase-Konfiguration benötigt
├── firestore.rules
├── .gitignore
├── package.json               # Workspaces und übergreifende Skripte
└── README.md
```

`usage/` und zusätzliche Betriebsmodi sind Zukunftsoptionen, kein eigenes
MVP-Modul. Keine leeren Service-Fassaden, umfassenden DI-Container,
Event-Busse oder CQRS-Architektur auf Vorrat. `packages/shared` ist **nicht**
identisch mit `server/src/shared`: ersteres nur öffentliche, sichere
Verträge; zweiteres serverinterne Infrastrukturhilfen.

## 5. Abhängigkeitsregeln

```mermaid
flowchart TD
  Public["client / admin UI und Features"] --> ClientAPI["Typisierter API-Client"]
  ClientAPI --> Contracts["packages/shared<br/>JSON DTOs / Schemas / Fehler"]
  HTTP["server: HTTP-Routen"] --> Contracts
  HTTP --> UseCase["Fachliche Services / Use Cases"]
  UseCase --> Domain["Fachtypen / Regeln / Ports"]
  Adapter["Repositories / Provider-Adapter"] --> Domain
  Composition["Server-Konfiguration / Composition Root"] --> Adapter
  Composition --> UseCase
  Adapter --> Infra["Firebase / Geocoder / weitere externe Systeme"]
```

- Frontends importieren weder `server/` noch Admin SDK, Repositories oder
  serverinterne Modelle; Server importiert keine UI.
- Shared Contracts importieren keine Anwendung, kein Firebase SDK und keine
  platform-/runtimeabhängigen Secrets. Keine internen Benutzerprofile,
  Firestore-Timestamps oder Service-Account-Konfiguration in öffentlichen DTOs.
- Route Handler: Request parsen, Authentifizierung/Autorisierung und
  Laufzeitvalidierung aufrufen, Service delegieren, Antwort/Fehler mappen.
  Keine direkte Firestore-Abfrage oder fachliche Warnlogik in Routen.
- Fachlogik hängt nicht von HTTP-Request, React, SDK-Implementierungen oder
  konkreten Datenquellen ab. Ports dort einsetzen, wo alternative
  Implementierungen/Testdoubles erforderlich sind.
- Konkrete Repositories/Provider implementieren Modulports. Konfiguration
  verdrahtet sie explizit (einfacher Factory-/Konstruktoransatz oder bestehender
  geeigneter Mechanismus).
- Module greifen auf andere Module ausschließlich über kleine öffentliche
  Services/Contracts zu; keine Cross-Module-Imports in deren private
  Dateien oder Datenbankmodelle. Keine zyklischen Module.
- Notifications darf den veröffentlichten Warning-Snapshot über den
  Warnings-Service lesen, nicht selbst Warning-Dokumente ändern.
- Ingestion liefert normalisierte Eingaben über Processing an fachliche
  Services; Client sieht nur stabiles API-Format. Neue Quelle benötigt
  keinen Wechsel der Client-Logik.
- UI darf Berechtigung und Anzeigezustand abbilden, ersetzt nie die
  serverseitige Prüfung. Keine direkte fachliche Client-Schreiboperation
  auf Firestore.

Grenzen mit TypeScript-Workspace-Exports, ESLint no-restricted-imports oder
vorhandener Modulprüfung absichern, sobald sinnvoll. Mindestens eine prüfbare
Importgrenze (z. B. keine Serverimporte im Client) in B02/B04 festlegen,
statt lediglich das Organigramm zu liefern.

### Beispiel eines kleinen Fachmoduls

```text
warnings/
├── warning.types.ts           # interne Domänentypen
├── warning.schema.ts          # Laufzeitvalidierung der Eingaben
├── warning.repository.ts      # Port
├── firestore-warning.repository.ts
├── warning.service.ts         # Use Cases / Statusregeln
├── warning.service.test.ts
└── index.ts                   # öffentliche Modul-Schnittstelle
```

Bei kleinen Modulen Dateien bündeln, wenn Lesbarkeit besser ist. Vermeide
universelles BaseRepository oder ein Interface für jede triviale Funktion.
Port-Beispiel: WarningRepository mit findById, createDraft, list und
updateStatus. Der Service kennt das Interface, nicht das Firestore SDK.
Tests setzen ein InMemory-/Fake-Repository ein.

## 6. Verantwortlichkeiten und Datenfluss

| Modul         | Verantwortung                                                | Abhängigkeiten/Umfang                                   |
| ------------- | ------------------------------------------------------------ | ------------------------------------------------------- |
| api           | Versionierung, HTTP, Fehler-DTOs, Orchestration              | ruft Auth und Fachservices auf                          |
| auth          | Firebase-ID-Token-Validierung, Zugriffskontrolle             | User-Profil über Users-Port                             |
| users         | Aktive Profile und zugewiesene Rollen                        | Firestore-Adapter                                       |
| warnings      | Entwurf, Validierung, Speicherung, bewusste Veröffentlichung | eigenes Repository; keine Push-Verantwortung            |
| notifications | Bewusster kontrollierter Testversand, Providerstatus         | Warnings-Service liest freigegebenen Snapshot; FCM/Mock |
| geocoding     | Suche mit neutralem Ergebnisformat                           | austauschbarer Geocoder                                 |
| ingestion     | Externe Datenbeschaffung (Vertrag)                           | spätere Source-Adapter                                  |
| processing    | Normalisierung/Validierung fachlicher Rohdaten               | stabile normalisierte Daten; keine UI                   |
| shared        | technische Hilfen / öffentliche Verträge                     | keine fachliche Sammeldeponie                           |

Beispiel für zukünftige Datenquellen:

```typescript
interface DataSource<Raw> {
  readonly id: string;
  fetch(): Promise<Raw>;
}

interface Normalizer<Raw, Normalized> {
  normalize(input: Raw): Normalized;
}
```

In M1 darf ein Test/Fake diese Grenze demonstrieren; kein Live-DWD-Abruf.
Für I04 analog einen GeocodingProvider definieren, der ein neutrales
`SearchResultDto` ausgibt. Anbieterwechsel bleibt serverseitig.

### Fachlicher Ablauf: Warnung und Push

```mermaid
sequenceDiagram
  participant A as Admin
  participant API as Versionierte API
  participant Auth as Auth / Users
  participant W as Warnings
  participant DB as Firestore
  participant N as Notifications
  participant P as Mock / FCM Test-Provider
  A->>API: Entwurf erstellen + ID-Token
  API->>Auth: Token, aktives Profil, Recht prüfen
  Auth-->>API: autorisiert
  API->>W: validierte Eingabe
  W->>DB: draft speichern
  W-->>A: Entwurf / DTO (über API)
  A->>API: bewusst veröffentlichen
  API->>Auth: erneut prüfen
  API->>W: Statusübergang
  W->>DB: published speichern
  W-->>A: veröffentlicht (über API)
  A->>API: separater, bestätigter Testversand
  API->>Auth: Versandrecht prüfen
  API->>N: freigegebene Warnungs-ID
  N->>W: veröffentlichten Snapshot prüfen
  N->>P: nur explizites Testziel
  P-->>N: Providerannahme oder Fehler
  N-->>A: tatsächlicher Providerstatus (über API)
```

Kein Schritt der Erstellung oder Veröffentlichung sendet automatisch eine
Nachricht. Doppelklick und Wiederholungsversuche dürfen nicht unbemerkt
Mehrfachsendungen verursachen: Button während Request sperren, serverseitig
ein eindeutiges Versandversuchs-/Idempotenzkonzept für den kontrollierten
Testversand vorsehen. Bei unklarem Providerstatus nicht automatisch erneut
senden. Providerannahme ist keine Zustellbestätigung.

## 7. API-Vertrag (MVP)

Versionierung `/api/v1`. Zentrale Laufzeitvalidierung für Body, Query und
Parameter, sinnvolle Längen/Größenlimits, passende Methoden und Statuscodes.
Im M1 implementieren wir nur die technische Basis; fachliche Endpunkte
entstehen im entsprechenden M2-Issue. Nicht implementierte Routen weglassen
oder klar als 501 dokumentieren, niemals Erfolg vortäuschen.

| Route                                   | Zugriff                                                | Umsetzungsissue                    |
| --------------------------------------- | ------------------------------------------------------ | ---------------------------------- |
| GET /api/v1/health                      | öffentlich; nur unkritischer Status                    | B02                                |
| GET /api/v1/geocoding/search?q=...      | öffentlich; kontrollierter Provider                    | I04                                |
| GET /api/v1/auth/me                     | gültiges, aktives Profil                               | I07                                |
| GET /api/v1/admin/warnings              | berechtigter Admin (optional dev lesend)               | I08                                |
| GET /api/v1/admin/warnings/:id          | berechtigter Admin (optional dev lesend)               | I08                                |
| POST /api/v1/admin/warnings             | admin                                                  | I08                                |
| PATCH /api/v1/admin/warnings/:id        | admin; nur Entwurf, falls Bearbeitung nötig            | I08 optional innerhalb des Umfangs |
| POST /api/v1/admin/warnings/:id/publish | admin, gültiger Entwurf                                | I08                                |
| GET /api/v1/warnings                    | öffentlich, nur freigegebene Warnungen; falls benötigt | I08                                |
| GET /api/v1/warnings/:id                | öffentlich, nur freigegebene Warnung; falls benötigt   | I08                                |
| POST /api/v1/admin/warnings/:id/notify  | admin, veröffentlicht, Testziel erlaubt                | I09                                |

Öffentliche Warnungsanzeige auf der Karte, vollständige geometrische Editoren,
umfangreiche CRUD-Administration und Dashboard-Statistiken sind keine
zusätzlichen Muss-Anforderungen aus den Schulquellen. Nicht auf Kosten von
F01–F08 ausbauen. Health bedeutet Server erreichbar; echte Readiness abhängig
von Konfiguration gesondert kenntlich machen.

Antwortformat:

```json
{ "success": true, "data": { "status": "ok" } }
```

```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Invalid request data" } }
```

HTTP-Codes: 200, 201, 400 (ungültige Daten), 401 (keine/ungültige
Authentifizierung), 403 (keine Berechtigung), 404, 409 (Statuskonflikt),
429 (Quoten/Rate-Limit, falls implementiert), 500/503 (interner Fehler/
nicht verfügbarer Dienst), 501 (nur falls expliziter Platzhalter).
Keine Stacktraces, internen Zugangsdaten, Provider-Schlüssel oder personenbezogene
Informationen in öffentlichen Fehlermeldungen. Fehlercodes stabil halten;
DTO-Änderungen nicht still breaking in v1 ausrollen.

## 8. Datenmodell und Firebase

Firebase-Projekt für lokale Entwicklung/Test getrennt vom späteren Live-Betrieb.
Firestore-Datenmodell wird minimal gehalten. Beispiele sind technische
Vorschläge; interne Modelle, Persistenzformat und öffentliche DTOs trennen.

```typescript
type UserRole = 'admin' | 'dev'; // dev nur bei tatsächlichem Bedarf
type WarningStatus = 'draft' | 'published';
type Severity = 'minor' | 'moderate' | 'severe' | 'extreme';

interface UserProfile {
  uid: string;
  role: UserRole;
  active: boolean;
}

interface WarningDto {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: Severity;
  status: WarningStatus;
  source: 'manual';
  validFrom: string | null;
  validUntil: string | null;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}
```

- `users/{uid}`: Benutzerprofil mit Rolle und aktivem Status; ID entspricht
  verifizierter Firebase UID. Nur vertrauenswürdiger administrativer
  Provisionierungsprozess darf Profile/Rollen erstellen/ändern. Kein
  Selbstzuweisen von Rollen; deaktivierte Profile ablehnen.
- `warnings/{warningId}`: interne Warnung mit DTO-Feldern und internem
  `createdBy`. Firestore Server Timestamps für Erstellungs-/Änderungszeit.
  API erhält ISO-8601-Strings statt SDK-Timestamp. Validitätszeitraum logisch
  prüfen. Öffentliches DTO separat und ohne interne Benutzerbezüge; nur
  freigegebene und gültige Warnungen zeigen, sofern Endpunkt implementiert.
- GeoJSON ist eine spätere Erweiterung, sofern Kartenwarnflächen tatsächlich
  benötigt werden. Firestore-kompatible Serialisierung konkret prüfen;
  verschachtelte GeoJSON-Arrays nicht ungeprüft speichern. Keine komplexe
  räumliche Datenbank allein für den MVP.
- Optionaler minimaler Versandnachweis pro eindeutiger Testaktion mit Status
  (z. B. accepted/failed/unknown), Zeitpunkt und Warnungs-ID; keine
  FCM-Registrierungstokens im öffentlichen Datensatz oder Log. Keine komplexe
  Delivery Analytics.
- Statusregeln: Entwurf erstellen → publizieren; kein Update veröffentlichter
  Daten durch allgemeinen PATCH. Expired/cancelled erst bei konkretem Bedarf;
  Gültigkeitsende ggf. beim Lesen berücksichtigen. Keine automatische Sendung.
- Firebase Security Rules für direkte Zugriffe standardmäßig deny-by-default.
  Administrative Fachzugriffe nur über API; Admin SDK läuft mit privilegierten
  Berechtigungen und umgeht Rules, daher alle serverseitigen Prüfungen zwingend.

| Aktion                        | Öffentlich | admin | dev (falls genutzt) |
| ----------------------------- | ---------- | ----- | ------------------- |
| Karte / öffentliche Daten     | Ja         | Ja    | Ja                  |
| Geschützte Admin-Lesezugriffe | Nein       | Ja    | Ja (read-only)      |
| Entwurf erstellen/bearbeiten  | Nein       | Ja    | Nein                |
| Warnung veröffentlichen       | Nein       | Ja    | Nein                |
| Testpush explizit auslösen    | Nein       | Ja    | Nein                |

## 9. Sicherheit, Datenschutz, Betrieb

- Token aus `Authorization: Bearer ...` extrahieren, durch Admin SDK prüfen,
  Rolle/aktiv serverseitig aus vertrauenswürdiger Quelle bestimmen. Alle
  administrativen Route Handler müssen einheitliche Guards nutzen.
- Kein Admin SDK im Client, keine Service-Account-Schlüssel im Browser oder
  Git. `NEXT_PUBLIC_*` nur für absichtlich öffentliche Konfigurationen;
  serverseitige Env getrennt validieren.
- CORS nur für konkret erforderliche lokale/nach Freigabe produktive Origins;
  CORS ist keine Zugriffskontrolle. API unabhängig von UI-Autorisierung
  absichern.
- Eingaben serverseitig validieren, Fehler behandeln und keine internen Details
  leaken. Sinnvolle Timeouts und Limits für externe Provider. Keine passwörter,
  ID-Tokens, exakten Standorte oder FCM-Tokens loggen.
- Testpush default aus bzw. Mock. Realer FCM-Adapter ausschließlich über
  freigegebene Testkonfiguration und einzelne erlaubte eigene Testempfänger;
  kein Produktions-Topic oder automatischer Versand. Warnungsinhalte eindeutig
  als Test/Prototyp erkennbar. Plattform ist keine offizielle Warn-App.
- Standort nur nutzerinitiiert ermitteln und nicht ohne konkreten Bedarf
  persistieren; Browser-/Plattformberechtigungen und Providerbedingungen beachten.
- Quellen und Logs mit personenbezogenen Angaben schützen. Keine sensiblen
  Daten in öffentlichen GitHub-Inhalten.
- Lokale Entwicklung z. B. Client 3000, Server 3001, Admin 3002 (bestehende
  Ports bevorzugen). Dokumentiere Start, Env, Emulator-Konfiguration und
  welche Dienste real, mock oder nicht konfiguriert sind.

## 10. Tests und Architektur-Nachweise

| Ebene           | Prüfung                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------- |
| Unit            | Status-/Validierungsregeln, Rollen, Normalisierung, Provider-Vertrag                            |
| API/Integration | Health, Guards 401/403, Warnungs-CRUD-Teil, Entwurf-Sichtbarkeit, Fehler-DTOs                   |
| Infrastruktur   | Emulator-/Fake-Repository, Security Rules soweit genutzt, Test-Push-Adapter                     |
| UI / manuell    | Karte, Geolocation, Suche, Einstellungen, Admin, Login, Warnungsentwurf, freigegebener Testpush |
| Architektur     | mind. 3 fachliche Module, Importgrenzen, Providerwechsel ohne UI-Anpassung                      |
| Build           | reproduzierbare Installation, lint, typecheck, test, build                                      |

Tests in Nähe der Module oder gemäß vorhandener Struktur; CI offline mit
Mocks/Emulator. Live-Testempfang niemals aus Mock-Erfolg ableiten. Vor dem
MVP-Gate die Anforderungen F01–F12/NF01–NF08 anhand der Matrix in
`02_ISSUES.md` bewerten.

## 11. ADRs und tatsächliche Architektur

ADRs nur für entscheidungsrelevante Themen: vorhandene Repository-Struktur,
Backend-Runtime, Firebase-Zugriffskonzept, mobile Buildstrategie, Provider
und Sicherheits-/Versandgrenzen. Keine ADR als reine Füllaufgabe.
Ablage `_docs/decisions/NNNN-kurzer-titel.md`; Beispielstruktur:

```markdown
# ADR NNNN – Titel

Status: vorgeschlagen / akzeptiert / ersetzt
Datum: tatsächliches Entscheidungsdatum
Issue/PR: reale Referenz

## Kontext

## Optionen und Entscheidung

## Begründung / Konsequenzen

## Prüf- oder Migrationshinweise
```

Zum Abschluss M1/M2 tatsächliche Struktur, API-Vertrag, Grenzen und
Abweichungen unter `_docs/architecture/` und `_docs/implementation-log.md`
festhalten. Eine sauber dokumentierte Anpassung ist besser als eine
unbegründete Abweichung oder ein nachträglich geschönter Plan.
