const schema = {
  imports: `CREATE TABLE IF NOT EXISTS imports (
    id TEXT PRIMARY KEY,
    rows_processed INTEGER NOT NULL,
    anomaly_count INTEGER NOT NULL,
    created_at TEXT NOT NULL
  )`,
  anomalies: `CREATE TABLE IF NOT EXISTS anomalies (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    import_id TEXT NOT NULL,
    row_number INTEGER NOT NULL,
    field_name TEXT NOT NULL,
    issue TEXT NOT NULL,
    raw_value TEXT,
    created_at TEXT NOT NULL
  )`,
};

const state = {
  imports: [],
  anomalies: [],
};

function initializeDatabase() {
  state.imports = [];
  state.anomalies = [];
  return state;
}

function saveImport(report) {
  const entry = {
    id: String(state.imports.length + 1),
    rowsProcessed: report.rowsProcessed,
    anomalyCount: report.anomalyCount,
    createdAt: new Date().toISOString(),
  };

  state.imports.push(entry);
  return entry;
}

function saveAnomalies(importId, anomalies) {
  const savedAnomalies = anomalies.map((anomaly, index) => ({
    id: String(state.anomalies.length + index + 1),
    importId,
    rowNumber: anomaly.rowNumber,
    fieldName: anomaly.fieldName,
    issue: anomaly.issue,
    rawValue: anomaly.rawValue ?? null,
    createdAt: new Date().toISOString(),
  }));

  state.anomalies.push(...savedAnomalies);
  return savedAnomalies;
}

function listImports() {
  return state.imports.slice();
}

function listAnomalies(importId) {
  return state.anomalies.filter((anomaly) => anomaly.importId === importId);
}

module.exports = {
  schema,
  initializeDatabase,
  saveImport,
  saveAnomalies,
  listImports,
  listAnomalies,
};
