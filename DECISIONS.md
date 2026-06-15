# Decisions

- Use Express for the HTTP API because the project only needs a small import endpoint.
- Keep the importer isolated in `importer.js` so CSV parsing and anomaly detection can be tested independently.
- Centralize data access in `db.js` so the storage layer can be replaced later without changing the route.
- Start with a lightweight scaffold instead of a full database package to keep the submission easy to run and review.
