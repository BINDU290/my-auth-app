// src/pages/index.tsx
import { BlitzPage } from "blitz"
import Layout from "src/core/layouts/Layout"
import Link from "next/link"

const HomePage: BlitzPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Welcome to My Auth App</h1>
      <div className="space-y-4">
        <p>This app demonstrates email-based registration, activation, and OTP login.</p>
        <div className="space-x-4">
          <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded-md">
            Login
          </Link>
          <Link href="/register" className="bg-green-500 text-white px-4 py-2 rounded-md">
            Register
          </Link>
        </div>
      </div>
    </div>
  )
}

HomePage.getLayout = (page) => <Layout title="Home">{page}</Layout>
export default HomePage
