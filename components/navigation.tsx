"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function Navigation() {
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<{ id: string; email: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await fetch("/api/auth/user", {
        credentials: "include",
      })

      if (response.ok) {
        const data = await response.json()
        setUser(data)
      }
    } catch (error) {
      console.error("Error fetching user:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    setIsLoggingOut(true)
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      })
      setUser(null)
      setMobileMenuOpen(false)
      router.push("/")
    } catch (error) {
      console.error("Logout error:", error)
      setIsLoggingOut(false)
    }
  }

  return (
    <header className="bg-gray-900 shadow-xl sticky top-0 z-50 border-b border-blue-400/20">
      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image src="/Bulldoglogo.png" alt="Life Framework Logo" width={60} height={60} className="rounded" />
            <span className="text-xl font-extrabold text-white">BullDog Matt.</span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex space-x-10">
            <Link href="/" className="text-white hover:text-blue-400 font-light transition duration-150">
              Home
            </Link>
            <Link href="/offerings" className="text-white hover:text-blue-400 font-light transition duration-150">
              Offerings
            </Link>
            <Link href="/blogs" className="text-white hover:text-blue-400 font-light transition duration-150">
              Blogs
            </Link>
            <Link href="/about-us" className="text-white hover:text-blue-400 font-light transition duration-150">
              About
            </Link>
            <Link href="/contact-us" className="text-white hover:text-blue-400 font-light transition duration-150">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            {!loading && user ? (
              <>
                <Link
                  href="/user/dashboard"
                  className="text-gray-400 hover:text-blue-400 font-medium transition duration-150"
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg overflow-hidden group disabled:opacity-50"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-[#FF416C] to-[#0072FF] opacity-90 group-hover:opacity-100 transition-all duration-500 blur-md"></span>
                  <span className="relative z-10 font-light">{isLoggingOut ? "Logging out..." : "Logout"}</span>
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white rounded-full transition duration-300 ease-in-out transform hover:scale-105 shadow-lg overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#FF416C] to-[#0072FF] opacity-90 group-hover:opacity-100 transition-all duration-500 blur-md"></span>
                <span className="relative z-10 font-light">Login</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-400 hover:text-blue-400 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-400"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
              Home
            </Link>
            <Link href="/courses" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
              Courses
            </Link>
            <Link href="/blogs" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
              Blogs
            </Link>
            <Link href="/about-us" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
              About
            </Link>
            <Link href="/contact-us" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
              Contact
            </Link>

            {!loading && user ? (
              <>
                <Link href="/user/dashboard" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="block w-full text-left text-gray-400 hover:text-blue-400 font-medium py-2 disabled:opacity-50"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </button>
              </>
            ) : (
              <Link href="/login" className="block text-gray-400 hover:text-blue-400 font-medium py-2">
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
