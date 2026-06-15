# Submission Project

Express-based import scaffold for CSV intake, anomaly detection, and import reporting.

## Structure

- `server.js` starts the Express app.
- `import.js` exposes the import API route.
- `importer.js` parses CSV input and flags anomalies.
- `db.js` centralizes the project data store and query helpers.
- `import-report.json` stores the latest generated import summary.

## Run

1. Install dependencies with `npm install`.
2. Start the server with `npm start`.
3. Send a `POST /import` request with a JSON body containing a `csv` string.

## Example

```json
{
  "csv": "id,name,email\n1,Ada,ada@example.com"
}
```
