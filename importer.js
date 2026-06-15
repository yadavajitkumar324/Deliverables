const { parse } = require('csv-parse/sync');

const REQUIRED_FIELDS = ['id', 'name', 'email'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizeRecord(record) {
  return Object.fromEntries(
    Object.entries(record).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
  );
}

function parseCsv(csvText) {
  if (typeof csvText !== 'string' || csvText.trim() === '') {
    throw new Error('A CSV string is required.');
  }

  const rows = parse(csvText, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  });

  return rows.map(normalizeRecord);
}

function detectAnomalies(records) {
  const anomalies = [];
  const seenIds = new Set();

  records.forEach((record, index) => {
    const rowNumber = index + 2;

    REQUIRED_FIELDS.forEach((fieldName) => {
      if (!record[fieldName]) {
        anomalies.push({
          rowNumber,
          fieldName,
          issue: 'missing_value',
          rawValue: record[fieldName] ?? null,
        });
      }
    });

    if (record.id) {
      if (seenIds.has(record.id)) {
        anomalies.push({
          rowNumber,
          fieldName: 'id',
          issue: 'duplicate_value',
          rawValue: record.id,
        });
      }

      seenIds.add(record.id);
    }

    if (record.email && !EMAIL_PATTERN.test(record.email)) {
      anomalies.push({
        rowNumber,
        fieldName: 'email',
        issue: 'invalid_format',
        rawValue: record.email,
      });
    }
  });

  return anomalies;
}

function buildImportReport(csvText) {
  const records = parseCsv(csvText);
  const anomalies = detectAnomalies(records);

  return {
    rowsProcessed: records.length,
    anomalyCount: anomalies.length,
    records,
    anomalies,
  };
}

module.exports = {
  REQUIRED_FIELDS,
  parseCsv,
  detectAnomalies,
  buildImportReport,
};
