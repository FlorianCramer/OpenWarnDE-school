# OpenWarnDE 2.0

![License](https://img.shields.io/github/license/FlorianCramer/OpenWarnDE-school?style=for-the-badge&color=007ec6)
![Project Status](https://img.shields.io/badge/Status-In_Development-orange?style=for-the-badge)
![Project Type](https://img.shields.io/badge/Project-School_Project-6366f1?style=for-the-badge)
![GitHub Issues](https://img.shields.io/github/issues/FlorianCramer/OpenWarnDE-school?style=for-the-badge)
![GitHub Pull Requests](https://img.shields.io/github/issues-pr/FlorianCramer/OpenWarnDE-school?style=for-the-badge)

**A modular warning and situation information platform.**

OpenWarnDE 2.0 is a school software engineering project focused on the
design and prototypical development of a modern warning and situation
information platform.

The project combines a public map-based client, an administrative
interface, and a versioned backend API within a modular and
maintainable software architecture.

---

## Project Status

![Planning](https://img.shields.io/badge/Planning-Completed-success?style=flat-square)
![Development](https://img.shields.io/badge/Development-In_Progress-orange?style=flat-square)
![Release](https://img.shields.io/badge/Release-Not_Available-lightgrey?style=flat-square)

The analysis and planning phase has been completed.

The project is currently entering its technical foundation phase (M1),
which establishes the architecture, development environment, and
technical infrastructure for the subsequent MVP implementation.

> [!IMPORTANT]
> OpenWarnDE 2.0 is an educational prototype. It is not an official
> warning system and must not be used as a replacement for official
> emergency information or public warning services.

## Planned Features

### Public Client

- Interactive map-based interface
- Location detection and visualization
- Location search and geocoding
- Customizable map presentation
- Mobile and web support

### Administration

- Administrative dashboard
- Authentication and authorization
- Manual warning creation
- Controlled push notification delivery

### Backend

- Versioned REST API
- Modular backend architecture
- Extensible data source integration
- Centralized warning management
- Server-side access control

## Planned Technology Stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MapLibre](https://img.shields.io/badge/MapLibre-396CB2?style=for-the-badge&logo=maplibre&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=for-the-badge&logo=firebase&logoColor=white)
![Capacitor](https://img.shields.io/badge/Capacitor-119EFF?style=for-the-badge&logo=capacitor&logoColor=white)

The technology stack is based on the completed project planning.
Technical dependencies and application infrastructure will be
established during implementation.

## Architecture

OpenWarnDE 2.0 follows a modular monolith architecture with clearly
defined responsibilities and interfaces.

| Component | Responsibility                                  |
| --------- | ----------------------------------------------- |
| Client    | Public map and warning interface                |
| Admin     | Administrative functions and warning management |
| Backend   | Business logic, data processing and API         |
| Shared    | Shared types, interfaces and utilities          |

The architecture is designed to support maintainability, extensibility,
testability, and a clear separation of concerns.

Further information is available in the
[architecture documentation](_PROJECT/03_SOFTWAREARCHITEKTUR.md).

## Project Roadmap

| Milestone | Description                  | Status    |
| --------- | ---------------------------- | --------- |
| M0        | Analysis and planning        | Completed |
| M1        | Technical project foundation | Current   |
| M2        | MVP implementation           | Planned   |
| M3        | Quality assurance            | Planned   |
| M4        | Acceptance and corrections   | Planned   |
| M5        | Project documentation        | Planned   |

Detailed tasks, dependencies, and acceptance criteria are tracked
through [GitHub Issues](https://github.com/FlorianCramer/OpenWarnDE-school/issues)
and [Milestones](https://github.com/FlorianCramer/OpenWarnDE-school/milestones).

## Project Documentation

| Document                                                    | Description                                        |
| ----------------------------------------------------------- | -------------------------------------------------- |
| [Project Overview](_PROJECT/00_PROJEKTSTART.md)             | Project scope, objectives and organization         |
| [GitHub Setup](_PROJECT/01_GITHUB_SETUP.md)                 | Repository configuration and development workflow  |
| [Issue Backlog](_PROJECT/02_ISSUES.md)                      | Planned tasks and acceptance criteria              |
| [Software Architecture](_PROJECT/03_SOFTWAREARCHITEKTUR.md) | Architecture and technical design                  |
| [Contribution Guidelines](CONTRIBUTING.md)                  | Development and contribution standards             |
| [Repository Instructions](AGENTS.md)                        | Repository-specific instructions for coding agents |

## Development

### Getting Started

Clone the repository:

```bash
git clone https://github.com/FlorianCramer/OpenWarnDE-school.git
cd OpenWarnDE-school
git switch master
```

The repository uses npm workspaces. Use Node.js 22.13 or later and install
dependencies from the committed lockfile with `npm ci`. Start all three apps
from the repository root with one command:

```bash
npm run dev
```

This starts the client, admin, and server together. Their ports are 3000, 3001,
and 3002. The server health route is at `http://localhost:3002/api/v1/health`.
Each app can also be started separately:

```bash
npm run dev:client # http://localhost:3000
npm run dev:admin  # http://localhost:3001
npm run dev:server # http://localhost:3002; health: /api/v1/health
```

No environment file or external credentials are needed to run the current M1
apps. The root `.env.example` records the public API URL for future browser
calls and non-secret Firebase emulator placeholders for later work. It is a
reference file: the current app entry points do not read these values, and no
Firebase emulator is installed or started by `npm run dev`.

Firebase Auth, Firestore, FCM, and geocoding are not integrated yet. Their
absence does not block local startup. The server health endpoint confirms only
that the API process responds; it does not report external service readiness or
successful warning delivery. When integrations are added, browser-visible
configuration must use `NEXT_PUBLIC_*` only for intentionally public values;
Firebase Admin configuration and credentials must remain server-side and must
not be copied from production.

Root quality commands are `npm run lint`, `npm run typecheck`, `npm test`,
`npm run build`, and `npm run format`. GitHub Actions runs the first four
commands after `npm ci` on pull requests targeting `master` and pushes to
`master`. The workflow uses read-only repository permissions and no secrets.

The repository does not yet contain a completed application
implementation.

### Branch Strategy

| Branch      | Purpose                                          |
| ----------- | ------------------------------------------------ |
| `master`    | Primary development and pull request base branch |
| `feature/*` | Feature development                              |
| `fix/*`     | Bug fixes                                        |
| `chore/*`   | Technical and organizational tasks               |
| `docs/*`    | Documentation changes                            |
| `main`      | Historical test branch - preserved unchanged     |

### Development Workflow

1. Select the corresponding GitHub Issue.
2. Create a dedicated branch from `master`.
3. Implement the defined requirements.
4. Execute the relevant quality checks.
5. Create a pull request targeting `master`.
6. Merge using Squash Merge.
7. Close the issue once its acceptance criteria are fulfilled.

All changes should follow the
[Conventional Commits](https://www.conventionalcommits.org/)
specification.

## Quality Assurance

The project aims to establish a reproducible and maintainable
development process through:

- Consistent code formatting
- Static code analysis
- Type checking
- Automated testing
- Manual functional testing
- Documented acceptance criteria
- Traceability between requirements, issues, and pull requests

Automated quality gates will be established during the technical
foundation milestone.

## Privacy and Security

This repository is public.

Original school documents are private local source material and must
not be added to the repository.

Do not publish:

- Personal or confidential information
- Original private school documents
- API keys, credentials, or access tokens
- Sensitive environment variables
- Production configuration

Security and privacy requirements must be considered throughout
development.

## Contributions

Please follow the repository's
[Contribution Guidelines](CONTRIBUTING.md) and
[Repository Instructions](AGENTS.md).

Project work is organized through GitHub Issues, milestones, labels,
and pull requests. No separate GitHub Project board is used.

## License

![MIT License](https://img.shields.io/badge/License-MIT-007ec6?style=for-the-badge)

This project is licensed under the [MIT License](LICENSE).

---

**OpenWarnDE 2.0** - School Software Engineering Project
