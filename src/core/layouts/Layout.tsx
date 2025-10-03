// src/core/layouts/Layout.tsx
import { ReactNode } from "react"
import Head from "next/head"
import Link from "next/link"

type LayoutProps = {
  title?: string
  children: ReactNode
}

export default function Layout({ title, children }: LayoutProps) {
  return (
    <>
      <Head>
        <title>{title || "My Auth App"}</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <nav className="bg-gray-800 text-white p-4">
        <div className="container mx-auto flex justify-between">
          <Link href="/" className="text-xl font-bold">
            My Auth App
          </Link>
          <div className="space-x-4">
            <Link href="/login" className="hover:text-gray-300">
              Login
            </Link>
            <Link href="/register" className="hover:text-gray-300">
              Register
            </Link>
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </>
  )
}
