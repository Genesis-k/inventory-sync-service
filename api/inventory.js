// Shared state store fulfilling baseline support tool contract
global.inventoryStore = global.inventoryStore || {
  "SKU-4402": { sku: "SKU-4402", stock: 142, warehouse: "NA-East", lastUpdated: new Date().toISOString() },
  "SKU-9901": { sku: "SKU-9901", stock: 18, warehouse: "EU-Central", lastUpdated: new Date().toISOString() }
};

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed. Use GET.' });
  }

  const { sku } = req.query;

  if (sku) {
    const item = global.inventoryStore[sku];
    if (!item) {
      return res.status(404).json({ status: 'error', message: `SKU ${sku} not found.` });
    }
    return res.status(200).json({ status: 'success', data: item });
  }

  return res.status(200).json({ status: 'success', data: global.inventoryStore });
};