// src/pages/activate.tsx
import { BlitzPage, useRouter } from "blitz"
import Layout from "src/core/layouts/Layout"
import { useEffect, useState } from "react"
import Link from "next/link"

const ActivatePage: BlitzPage = () => {
  const router = useRouter()
  const token = router.query.token as string
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    const activateAccount = async () => {
      if (token) {
        setIsLoading(true)
        try {
          const activateUser = (await import("src/auth/mutations/activateUser")).default
          await activateUser(token, {})
          setIsSuccess(true)
        } catch (err: any) {
          setError(err.message)
        } finally {
          setIsLoading(false)
        }
      }
    }

    activateAccount()
  }, [token])

  if (isSuccess) {
    return (
      <div className="container mx-auto p-4">
        <h1 className="text-2xl font-bold mb-4">Account Activated!</h1>
        <p className="mb-4">Your account has been successfully activated. You can now log in.</p>
        <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded-md">
          Go to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Activate Account</h1>
      {isLoading && <p>Activating your account...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!token && <p className="text-red-500">No activation token provided</p>}
    </div>
  )
}

ActivatePage.getLayout = (page) => <Layout title="Activate Account">{page}</Layout>
export default ActivatePage
