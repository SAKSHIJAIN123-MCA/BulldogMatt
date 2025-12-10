"use client"

import { usePathname } from "next/navigation"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"


export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAdminRoute = pathname?.startsWith("/admin")
 const isSigninRoute = pathname?.startsWith("/signin")

  const hideLayout = isAdminRoute || isSigninRoute 
 

  return (
    <>
     
      {!hideLayout && <Navigation />}
      <main className="flex-1">{children}</main>
      {!hideLayout && <Footer />}
    </>
  )
}
