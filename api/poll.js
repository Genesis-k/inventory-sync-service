/**
 * @deprecated
 * DEPRECATION AUDIT - MERIDIAN PIVOT (DAY 4)
 * The 5-minute warehouse polling mechanism was permanently decommissioned per client spec.
 * Migration Path: Use POST /api/webhook for event-driven updates.
 */
module.exports = async (req, res) => {
  res.setHeader('X-Deprecated', 'true');
  res.setHeader('Warning', '299 - "Polling architecture decommissioned. Migrate to /api/webhook"');
  
  return res.status(410).json({
    status: 'deprecated',
    error: 'HTTP 410 Gone: 5-minute polling service decommissioned.',
    replacement: 'POST /api/webhook',
    pivotSprint: 'Day 4 Meridian Pivot'
  });
};