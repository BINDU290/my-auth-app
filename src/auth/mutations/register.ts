// src/auth/mutations/register.ts
import { resolver } from "blitz"
import db from "db"
import { sendEmail } from "src/email/sendEmail"
import { z } from "zod"

const RegisterInput = z.object({
  email: z.string().email(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
})

function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36)
}

export default resolver.pipe(
  resolver.zod(RegisterInput),
  async ({ email, firstName, lastName }, ctx) => {
    const existingUser = await db.user.findFirst({ where: { email } })
    if (existingUser) {
      throw new Error("User already exists")
    }

    const activationToken = generateToken()
    const activationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000)

    const user = await db.user.create({
      data: {
        email: email.toLowerCase(),
        firstName,
        lastName,
        activationToken,
        activationExpires,
      },
    })

    const activationUrl = "http://localhost:3000/activate?token=" + activationToken

    await sendEmail({
      to: user.email,
      subject: "Activate your account",
      html:
        "Welcome! Please click the link below to activate your account: " +
        activationUrl +
        " This link will expire in 24 hours.",
    })

    return { success: true }
  }
)
