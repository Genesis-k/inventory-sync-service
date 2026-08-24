const crypto = require('crypto');

global.inventoryStore = global.inventoryStore || {};

module.exports = (req, res) => {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'plp_secret_key_12345';

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Signature-256');
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  const signature = req.headers['x-signature-256'];
  const payload = req.body;

  if (!signature) {
    return res.status(401).json({ status: 'rejected', error: 'Missing X-Signature-256 header' });
  }

  const rawBody = typeof payload === 'string' ? payload : JSON.stringify(payload);
  const expectedSignature = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  const signatureBuffer = Buffer.from(signature, 'hex');
  const expectedBuffer = Buffer.from(expectedSignature, 'hex');

  const isValid = signatureBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(signatureBuffer, expectedBuffer);

  if (!isValid) {
    return res.status(403).json({ status: 'rejected', error: 'Invalid HMAC signature.' });
  }

  const data = typeof payload === 'string' ? JSON.parse(payload) : payload;
  if (!data.sku || data.stock === undefined) {
    return res.status(400).json({ status: 'error', error: 'Payload requires sku and stock' });
  }

  global.inventoryStore[data.sku] = {
    sku: data.sku,
    stock: data.stock,
    warehouse: data.warehouse || 'Primary-Warehouse',
    lastUpdated: new Date().toISOString()
  };

  return res.status(200).json({
    status: 'success',
    message: `Inventory pushed & updated for SKU: ${data.sku}`,
    data: global.inventoryStore[data.sku]
  });
};