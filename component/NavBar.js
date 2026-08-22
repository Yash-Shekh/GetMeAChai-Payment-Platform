"use client"
import { useSession, signOut } from "next-auth/react"
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from "next/navigation"
import { useEffect } from "react"

const NavBar = () => {
  const pathname = usePathname()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const { data: session, status } = useSession()
  const [showdropdown, setShowdropdown] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <nav className="bg-gray-950 text-white flex justify-between items-center px-5  md:py-2 flex-col gap-y-3 md:flex-row">
      <Link href="/"><h1 className="hidden md:block text-2xl font-bold">Get Me A Chai</h1></Link>

      <ul className="flex justify-center items-center gap-5 md:gap-4  md:text-md font-semibold ">
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/Contact"><li>Contact</li></Link>
        {session && pathname !== "/dashboard" && (
          <Link href="/dashboard"><li>Dashboard</li></Link>
        )}
        {status === "unauthenticated" && (
          <Link
            href="/login"
            className="md:hidden text-white bg-linear-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-linear-to-br 
               focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 
               font-medium px-4 py-2.5 text-center leading-5 rounded-xl my-2 md:my-1"
          >
            Log In
          </Link>
        )}
      </ul>

      <div className="flex gap-4 items-center">

        {session && (
          <div className="relative">
            <button
              onClick={() => setShowdropdown(!showdropdown)}
              type="button"
              className="text-white bg-linear-to-r from-blue-500
                via-blue-600 to-blue-700 hover:bg-linear-to-br 
                focus:ring-4 focus:outline-none focus:ring-blue-300 
                dark:focus:ring-blue-800 font-medium 
                px-4 py-2.5 text-center leading-5 rounded-xl flex items-center text-sm my-2 md:my-1"
            >
              {session.user.email}
              <span className="flex items-center ml-2">
                <svg
                  className="w-4 h-4"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 9-7 7-7-7"
                  />
                </svg>
              </span>
            </button>

            {/* Dropdown */}
            {showdropdown && (
              <div
                id="dropdown"
                className="absolute top-12 z-50 rounded-2xl shadow-lg w-44 bg-gray-700"
              >
                <ul className="p-2 text-sm font-medium">
                  <li><Link href="/dashboard" className="block p-2 hover:bg-gray-600 rounded">Dashboard</Link></li>
                  <li><Link href={`/${session.user.username}`} className="block p-2 hover:bg-gray-600 rounded">Profile</Link></li>
                  <li><Link href={`/${session.user.username}`} className="block p-2 hover:bg-gray-600 rounded">Earnings</Link></li>
                  <li><button onClick={() => { signOut() }} className="w-full text-left p-2 hover:bg-gray-600 rounded">Sign out</button></li>
                </ul>
              </div>
            )}
          </div>
        )}

        {session && (
          <button
            onClick={() => signOut()}
            type="button"
            className="text-white bg-linear-to-r from-blue-500
              via-blue-600 to-blue-700 hover:bg-linear-to-br
              focus:ring-4 focus:outline-none focus:ring-blue-300
              dark:focus:ring-blue-800 font-medium 
              px-4 py-2.5 text-center leading-5 rounded-xl text-sm my-2 md:my-1"
          >
            Log Out
          </button>
        )}

        {status === "unauthenticated" && (
          <Link
            href="/login"
            className="hidden md:block text-white bg-linear-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-linear-to-br 
               focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 
               font-medium px-4 py-2.5 text-center leading-5 rounded-xl my-2 md:my-1"
          >
            Log In
          </Link>
        )}

      </div>
    </nav>
  )
}

export default NavBar
