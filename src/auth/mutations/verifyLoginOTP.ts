// src/auth/mutations/verifyLoginOTP.ts
import { resolver, AuthenticationError } from "blitz"
import db from "db"
import { z } from "zod"

const VerifyOTPInput = z.object({
  email: z.string().email(),
  otp: z.string().length(6),
})

export default resolver.pipe(resolver.zod(VerifyOTPInput), async ({ email, otp }, ctx) => {
  const user = await db.user.findFirst({
    where: {
      email: email.toLowerCase(),
      otpCode: otp,
      otpExpires: { gt: new Date() },
    },
  })

  if (!user) {
    throw new AuthenticationError("Invalid OTP")
  }

  await db.user.update({
    where: { id: user.id },
    data: { otpCode: null, otpExpires: null },
  })

  await ctx.session.$create({
    userId: user.id,
    role: "user",
  })

  return { success: true, userId: user.id }
})
