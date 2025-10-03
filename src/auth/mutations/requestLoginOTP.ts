// src/auth/mutations/requestLoginOTP.ts
import { resolver } from "blitz"
import db from "db"
import { sendEmail } from "src/email/sendEmail"
import { z } from "zod"

export default resolver.pipe(resolver.zod(z.string().email()), async (email, ctx) => {
  const user = await db.user.findFirst({
    where: { email: email.toLowerCase() },
  })

  if (!user) {
    return { success: true }
  }

  if (!user.isActive) {
    throw new Error("Please activate your account first")
  }

  const otpCode = Math.floor(100000 + Math.random() * 900000).toString()
  const otpExpires = new Date(Date.now() + 5 * 60 * 1000)

  await db.user.update({
    where: { id: user.id },
    data: { otpCode, otpExpires },
  })

  await sendEmail({
    to: user.email,
    subject: "Your Login OTP",
    html: "Your Login Code: " + otpCode + " This code will expire in 5 minutes.",
  })

  return { success: true }
})
