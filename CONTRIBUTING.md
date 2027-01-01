# Contributing

## Scope and planning

OpenWarnDE 2.0 is developed incrementally against the planning IDs in
[`_PROJECT/02_ISSUES.md`](_PROJECT/02_ISSUES.md). Work on one issue at a time,
check its dependencies, and keep changes within its acceptance criteria.
Do not begin M2 before the M1 gate and a separate implementation instruction.

## Branches and pull requests

- Create work branches from `master` and target pull requests at `master`.
- Keep `main` untouched: do not commit, push, merge, delete, rename, or combine
  its history with `master`.
- Use short-lived issue branches, for example `feat/123-map-view` or
  `chore/123-repository-setup`.
- Use Conventional Commit subjects such as
  `docs(repo): add contribution and issue templates`.
- Prefer squash merging. Do not merge a pull request without project-owner
  approval.

## Quality and privacy

Run the checks relevant to the change and report only commands that actually
ran. Do not add secrets, private environment files, personal data, or original
school source documents. Use `.env.example` with placeholders for documented
configuration. Never use production warning recipients or credentials in tests.

Issue and pull request forms collect requirements, acceptance criteria,
dependencies, effort, test evidence, decisions, and limitations. Keep school
source material local and use only approved anonymized content in public.

