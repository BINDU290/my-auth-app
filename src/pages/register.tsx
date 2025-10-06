import { BlitzPage } from "blitz" // ❌ old way, remove this
import { useState } from "react"
import Layout from "src/core/layouts/Layout"
import { useMutation } from "@blitzjs/rpc" // ✅ correct
import createUser from "src/auth/mutations/createUser"

const RegisterPage = () => {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const [registerMutation] = useMutation(createUser)

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    try {
      await registerMutation({ firstName, lastName, email, isActive: false })
      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    }
  }

  if (success) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold">Registration Successful!</h1>
        <p>Please check your email to activate your account.</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      {error && <p className="text-red-500">{error}</p>}
      <form onSubmit={handleRegister} className="space-y-4 max-w-md">
        <div>
          <label>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Register
        </button>
      </form>
    </div>
  )
}

RegisterPage.getLayout = (page) => <Layout title="Register">{page}</Layout>

export default RegisterPage
