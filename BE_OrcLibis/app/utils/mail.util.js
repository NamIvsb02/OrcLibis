require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendOverdueEmail(toEmail, readerName) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: "Thông báo quá hạn trả sách",
    html: `
      <h3>Xin chào ${readerName},</h3>
      <p>Bạn đã quá hạn trả sách.</p>
      <p>Tài khoản của bạn đã bị khóa tạm thời.</p>
      <p>Vui lòng đến thư viện để xử lý.</p>
    `,
  };

  await transporter.sendMail(mailOptions);
}

module.exports = { sendOverdueEmail };
