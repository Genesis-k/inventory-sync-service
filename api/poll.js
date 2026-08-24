module.exports = (req, res) => {
  res.setHeader('X-Deprecated', 'true');
  res.setHeader('Warning', '299 - "Polling architecture decommissioned. Migrate to /api/webhook"');
  
  return res.status(410).json({
    status: 'deprecated',
    error: 'HTTP 410 Gone: 5-minute polling service decommissioned per Meridian Pivot.',
    replacement: 'POST /api/webhook'
  });
};