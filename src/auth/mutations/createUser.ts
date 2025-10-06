// src/users/mutations/createUser.ts
import db from "db"
import { z } from "zod"

const CreateUserInput = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string().email(),
  isActive: z.boolean().optional(),
})

export default async function createUser(input: z.infer<typeof CreateUserInput>) {
  const data = CreateUserInput.parse(input)
  return db.user.create({ data })
}
