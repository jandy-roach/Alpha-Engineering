// server.js
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const Twilio = require('twilio');
const winston = require('winston');

// ---- Load env ----
const {
  PORT = 4000,
  TWILIO_ACCOUNT_SID,
  TWILIO_AUTH_TOKEN,
  TWILIO_WHATSAPP_FROM,
  OWNER_WHATSAPP,
  CORS_ORIGIN,
  BASIC_AUTH_USER,
  BASIC_AUTH_PASS
} = process.env;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_WHATSAPP_FROM || !OWNER_WHATSAPP) {
  console.error('Missing required Twilio env vars. Copy .env.example -> .env and set values.');
  process.exit(1);
}

// Twilio client
const client = Twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);

// Logger
const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.Console({ format: winston.format.simple() })],
});

const app = express();
app.use(helmet());
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true }));

// CORS
const corsOptions = CORS_ORIGIN ? { origin: CORS_ORIGIN } : { origin: true };
app.use(cors(corsOptions));

// Rate limiting (protect from spam)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 8,
  message: { error: 'Too many requests, please try again later.' }
});
app.use('/api/', limiter);

// Optional basic auth middleware
if (BASIC_AUTH_USER && BASIC_AUTH_PASS) {
  app.use((req, res, next) => {
    const auth = req.headers.authorization || '';
    if (!auth.startsWith('Basic ')) {
      res.setHeader('WWW-Authenticate', 'Basic realm="Protected"');
      return res.status(401).json({ error: 'Unauthorized' });
    }
    const credentials = Buffer.from(auth.split(' ')[1], 'base64').toString().split(':');
    const [user, pass] = credentials;
    if (user === BASIC_AUTH_USER && pass === BASIC_AUTH_PASS) return next();
    res.setHeader('WWW-Authenticate', 'Basic realm="Protected"');
    return res.status(401).json({ error: 'Unauthorized' });
  });
}

// Helpers
const sanitize = (s = '') => String(s).trim().replace(/\r?\n/g, ' ').slice(0, 2000);

function composeMessage({ name, email, phone, subject, message }) {
  return [
    '📨 New website contact form message',
    `Name: ${name || 'N/A'}`,
    `Email: ${email || 'N/A'}`,
    `Phone: ${phone || 'N/A'}`,
    `Subject: ${subject || 'N/A'}`,
    '',
    'Message:',
    message || 'N/A'
  ].join('\n');
}

// POST endpoint
app.post('/api/send-whatsapp', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body || {};

    if (!message || !String(message).trim()) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    // Basic sanitization
    const safe = {
      name: sanitize(name),
      email: sanitize(email),
      phone: sanitize(phone),
      subject: sanitize(subject),
      message: sanitize(message)
    };

    const body = composeMessage(safe);

    logger.info('Sending WhatsApp via Twilio to owner...');

    const result = await client.messages.create({
      from: TWILIO_WHATSAPP_FROM, // e.g. 'whatsapp:+1415XXXXXXX'
      to: OWNER_WHATSAPP,         // e.g. 'whatsapp:+91YYYYYYYYYY'
      body
      // optional: mediaUrl: ['https://example.com/brochure.pdf']
    });

    logger.info('Twilio message SID: ' + result.sid);
    return res.json({ success: true, sid: result.sid });
  } catch (err) {
    logger.error('Error sending WhatsApp:', err);
    return res.status(500).json({ error: 'Failed to send message', details: err.message });
  }
});

// health
app.get('/_health', (req, res) => res.json({ ok: true }));

// error handler fallback
app.use((err, req, res, next) => {
  logger.error('Unhandled error', err);
  res.status(500).json({ error: 'Server error' });
});

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
