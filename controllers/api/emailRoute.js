const router = require('express').Router();
const nodemailer = require('nodemailer');
const asyncHandler = require('../../middleware/asyncHandler');

const { EMAIL_USERNAME, PASSWORD_USERNAME } = process.env;

router.post('/contact', asyncHandler(async (req, res) => {
  const [name, email, subject, message] = ['name', 'email', 'subject', 'message']
    .map((field) => String(req.body[field] ?? '').trim());

  if (!name || !subject || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Fill in every box, with a working email address.' });
  }
  if (!EMAIL_USERNAME || !PASSWORD_USERNAME) {
    return res.status(503).json({ message: "Email isn't set up on this site, so nothing was sent." });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: EMAIL_USERNAME, pass: PASSWORD_USERNAME },
  });

  try {
    // Gmail only sends as its own account; replyTo is what reaches the visitor.
    await transporter.sendMail({
      from: EMAIL_USERNAME,
      to: EMAIL_USERNAME,
      replyTo: { name, address: email },
      subject: `Starby's Cup Corner: ${subject}`,
      text: `${name} (${email}) says:\n\n${message}`,
    });
  } catch (err) {
    console.error('Could not send a contact email:', err.message);
    return res.status(502).json({ message: "Your message couldn't be sent. Try again later." });
  }
  return res.json({ message: 'Message sent.' });
}));

module.exports = router;
