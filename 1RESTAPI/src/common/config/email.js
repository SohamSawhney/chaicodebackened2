import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  // host: "smtp.example.com",
  port: 587,
  secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});


const sendMail=async(to,subject,html)=>{
  await transporter.sendMail({
    from:`"${process.env.SMTP_FROM_NAME}"<${process.env.SMTP_FROM_EMAIL}>`,
    to,
    subject,
    html,

  });
};




const sendVerificationEmail=async(email,token)=>{
  const subject = "Verify your email";
  const html = `<p>Your verification token is: <strong>${token}</strong></p>`;

  await transporter.sendMail({
    from:`${process.env.SMTP_FROM_EMAIL}`,
    to: email,
    subject,
    html,

  });
};

export {sendMail,sendVerificationEmail}
