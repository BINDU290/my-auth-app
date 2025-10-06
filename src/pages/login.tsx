// src/pages/login.tsx
import { BlitzPage } from "blitz"
import { useRouter } from "next/router"
import Layout from "src/core/layouts/Layout"
import { useState } from "react"
import Link from "next/link"

const LoginPage: BlitzPage = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      const requestLoginOTP = (await import("src/auth/mutations/requestLoginOTP")).default
      await requestLoginOTP(email, {})
      setOtpSent(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")
    try {
      const verifyLoginOTP = (await import("src/auth/mutations/verifyLoginOTP")).default
      await verifyLoginOTP({ email, otp }, {})
      router.push("/")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}

      {!otpSent ? (
        <form onSubmit={handleRequestOTP} className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:bg-gray-400 w-full"
          >
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOTP} className="space-y-4 max-w-md">
          <p className="text-gray-600">We've sent a 6-digit code to {email}</p>
          <div>
            <label className="block text-sm font-medium mb-1">Enter OTP</label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              required
              className="w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-500 text-white px-4 py-2 rounded-md disabled:bg-gray-400 w-full"
          >
            {isLoading ? "Verifying..." : "Verify OTP"}
          </button>
          <button
            type="button"
            onClick={() => {
              setOtpSent(false)
              setError("")
            }}
            className="bg-gray-500 text-white px-4 py-2 rounded-md w-full"
          >
            Use different email
          </button>
        </form>
      )}
      <div className="mt-4">
        <Link href="/register" className="text-blue-500">
          Don't have an account? Register
        </Link>
      </div>
    </div>
  )
}

LoginPage.getLayout = (page) => <Layout title="Login">{page}</Layout>
export default LoginPage
