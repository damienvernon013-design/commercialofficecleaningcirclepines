// Vercel serverless function — proxies quote-form submissions to the CRM-QM API.
// Keeps the CRM bearer token server-side (CRM_API_TOKEN env var); never expose it to the client.

const CRM_ENDPOINT = 'https://thequotemasters.com/crm_api/api.php?action=push_lead';
const MAX_FIELD_LENGTH = 2000;
const ZIP_RE = /^\d{5}(-\d{4})?$/;
const PHONE_DIGITS_RE = /^\d{10}$/;

function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, MAX_FIELD_LENGTH);
}

function splitName(fullName) {
  const parts = fullName.trim().split(/\s+/);
  const first_name = parts.shift() || '';
  const last_name = parts.join(' ');
  return { first_name, last_name };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    console.error('submit-lead: CRM_API_TOKEN is not configured');
    return res.status(500).json({ error: 'Server is not configured to accept submissions right now.' });
  }

  const body = req.body || {};

  const name = sanitizeText(body.name);
  const company = sanitizeText(body.company);
  const phoneRaw = sanitizeText(body.phone);
  const phoneDigits = phoneRaw.replace(/\D/g, '');
  const email = sanitizeText(body.email);
  const city = sanitizeText(body.city);
  const sqft = sanitizeText(body.sqft);
  const frequency = sanitizeText(body.frequency);
  const notes = sanitizeText(body.notes);
  const utmSource = sanitizeText(body.utm_source);
  const zip = sanitizeText(body.zip);

  if (!name || !company || !phoneDigits) {
    return res.status(400).json({ error: 'Name, company, and phone are required.' });
  }
  if (!PHONE_DIGITS_RE.test(phoneDigits)) {
    return res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
  }
  if (zip && !ZIP_RE.test(zip)) {
    return res.status(400).json({ error: 'Please enter a valid ZIP code.' });
  }

  const { first_name, last_name } = splitName(name);

  const detailLines = [];
  if (city) detailLines.push(`City/Town: ${city}`);
  if (sqft) detailLines.push(`Approx. sq ft: ${sqft}`);
  if (frequency) detailLines.push(`Frequency needed: ${frequency}`);
  if (notes) detailLines.push(`Notes: ${notes}`);
  const combinedNotes = detailLines.join(' | ');

  const payload = {
    zip: zip || '',
    customer: {
      company_name: company,
      first_name,
      last_name: last_name || first_name,
      position: '',
      phone: phoneDigits,
      email: email || '',
      email2: '',
      address: '',
      service_address: city || '',
      notes: combinedNotes,
    },
    number_of_quotes: '1',
    utm_source: utmSource || 'commercialofficecleaningcirclepines.com',
  };

  try {
    const crmResponse = await fetch(CRM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const responseText = await crmResponse.text();

    if (!crmResponse.ok) {
      console.error('submit-lead: CRM rejected request', crmResponse.status, responseText);
      return res.status(502).json({ error: 'We could not submit your request. Please call us instead.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('submit-lead: request to CRM failed', err);
    return res.status(502).json({ error: 'We could not submit your request. Please call us instead.' });
  }
};
