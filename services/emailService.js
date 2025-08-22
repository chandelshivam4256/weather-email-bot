const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  auth: {
    user: process.env.BREVO_USER,
    pass: process.env.BREVO_PASS
  }
});

const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({
    from: '"Daily Weather Bot" <chandelshivam4256@gmail.com>', // Your verified Gmail in Brevo
    to,
    subject,
    text
  });
};

module.exports = sendEmail;
