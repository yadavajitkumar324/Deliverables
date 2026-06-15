const express = require('express');
const { buildImportReport } = require('./importer');
const { saveImport, saveAnomalies } = require('./db');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    message: 'Import endpoint is ready.',
    method: 'POST',
    body: {
      csv: 'id,name,email\\n1,Ada,ada@example.com',
    },
  });
});

router.post('/', (req, res, next) => {
  try {
    const csv = req.body?.csv ?? req.body?.text;
    const report = buildImportReport(csv);
    const savedImport = saveImport(report);
    const anomalies = saveAnomalies(savedImport.id, report.anomalies);

    res.status(201).json({
      import: savedImport,
      anomalies,
      report,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
