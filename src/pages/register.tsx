// src/pages/register.tsx
import { BlitzPage } from "blitz"
import Layout from "src/core/layouts/Layout"
import Link from "next/link"
import { useState } from "react"

const RegisterPage: BlitzPage = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    const formData = new FormData(e.currentTarget)
    const data = {
      email: formData.get("email") as string,
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
    }

    try {
      // Import and call the mutation directly
      const register = (await import("src/auth/mutations/register")).default
      await register(data, {})
      setIsSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Check Your Email</h1>
        <p>We've sent an activation link to your email address.</p>
        <Link href="/login" className="text-blue-500 mt-4 inline-block">
          Go to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm font-medium mb-1">First Name</label>
          <input
            type="text"
            name="firstName"
            required
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Last Name</label>
          <input
            type="text"
            name="lastName"
            required
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:bg-gray-400 w-full"
        >
          {isLoading ? "Registering..." : "Register"}
        </button>
      </form>
      <div className="mt-4">
        <Link href="/login" className="text-blue-500">
          Already have an account? Login
        </Link>
      </div>
    </div>
  )
}

RegisterPage.getLayout = (page) => <Layout title="Register">{page}</Layout>
export default RegisterPage
