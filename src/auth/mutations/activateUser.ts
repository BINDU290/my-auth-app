// src/auth/mutations/activateUser.ts
import { resolver } from "blitz"
import db from "db"
import { z } from "zod"

export default resolver.pipe(resolver.zod(z.string()), async (token, ctx) => {
  const user = await db.user.findFirst({
    where: {
      activationToken: token,
      activationExpires: { gt: new Date() },
    },
  })

  if (!user) {
    throw new Error("Invalid or expired activation token")
  }

  await db.user.update({
    where: { id: user.id },
    data: {
      isActive: true,
      activationToken: null,
      activationExpires: null,
    },
  })

  return { success: true }
})
