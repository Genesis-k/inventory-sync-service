const crypto = require('crypto');

module.exports = (req, res) => {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'plp_secret_key_12345';

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { payload, tamper } = req.body;
  const rawBody = typeof payload === 'string' ? payload : JSON.stringify(payload);

  let signature = crypto
    .createHmac('sha256', WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');

  if (tamper) {
    signature = 'tampered_' + signature.substring(9);
  }

  return res.status(200).json({ signature, payload: rawBody });
};