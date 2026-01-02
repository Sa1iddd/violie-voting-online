import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp-relay.brevo.com",
  port: 587,
  secure: false,
  auth: {
    user: "apikey",
    pass: "PASTE_API_KEY_BREVO_BARU_DI_SINI",
  },
});

async function test() {
  const info = await transporter.sendMail({
    from: "EMAIL_YANG_SUDAH_KAMU_VERIFIKASI@gmail.com",
    to: "EMAIL_YANG_SAMA@gmail.com",
    subject: "TEST SMTP BREVO",
    text: "Jika email ini masuk, SMTP berhasil",
  });

  console.log("SUCCESS:", info);
}

test().catch((err) => {
  console.error("SMTP TEST ERROR:", err);
});
