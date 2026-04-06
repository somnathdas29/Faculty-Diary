import nodemailer from 'nodemailer';

const sendEmail = async (options) => {
  let transporter;

  // If the user has explicitly defined SMTP credentials in .env, use them.
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: process.env.SMTP_PORT == 465, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    // For development, automatically generate a test account via Ethereal Email
    // This allows testing email functionality without real credentials!
    const testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: testAccount.user, // generated ethereal user
        pass: testAccount.pass, // generated ethereal password
      },
    });
    console.log("⚠️ No SMTP credentials found in .env. Using ephemeral Ethereal test account.");
  }

  const message = {
    from: `${process.env.FROM_NAME || 'Faculty Diary'} <${process.env.FROM_EMAIL || 'noreply@facultydiary.edu'}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.htmlMessage || `<p>${options.message}</p>`,
  };

  const info = await transporter.sendMail(message);

  console.log('✅ Email sent: %s', info.messageId);
  
  // If using Ethereal, log the preview URL in the console so the developer can click it!
  if (!process.env.SMTP_HOST) {
     console.log('🔗 Preview URL: %s', nodemailer.getTestMessageUrl(info));
  }
};

export default sendEmail;
