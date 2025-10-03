// app/email/sendEmail.ts
interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  // For development, just log the email
  console.log("📧 Sending email to:", to)
  console.log("📧 Subject:", subject)
  console.log("📧 HTML:", html)
  console.log("---")

  return { success: true }
}
