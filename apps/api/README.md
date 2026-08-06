# @solert/api

Standalone REST API service.

## Status

Not part of the MVP. This app is scaffolded now so the workspace boundary
(`apps/api`) and its planned API surface (see `docs/api-design.md`) are
established from day one, ahead of the "REST API" Future Feature.

## Why separate from `apps/web`

Next.js route handlers in `apps/web` are sufficient for the MVP dashboard.
A dedicated API service becomes necessary once Solert needs to serve
third-party integrations or a public API independent of the web app's
release cycle and auth model — at that point this app graduates from
scaffold to implementation without disrupting `apps/web`.
