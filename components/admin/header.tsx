"use client"

import { useAdminAuth } from "@/contexts/admin-auth-context"
import { Button } from "@/components/ui/button"
import { LogOut, User } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export function AdminHeader() {
  const { user, logout } = useAdminAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push("/admin/login")
  }

  return (
  <header className="bg-white border-b border-gray-200 flex">
  {/* Agar sidebar fixed width w-64 hai */}
  <div className="flex-1 flex items-stretch justify-end py-4 px-5">
    {/* <div className="flex items-stretch gap-5">
      <Image 
        src="/images/bull-logo.jpg" 
        alt="BulldogMatt Logo" 
        width={120} 
        height={64} 
        className="object-contain h-full"
      />
      <h1 className="text-xl font-semibold text-gray-800 flex items-center">
        BulldogMatt Admin
      </h1>
    </div> */}

    <div className="container mx-auto flex items-center justify-end h-full gap-4">
      <div className="flex items-center gap-2 text-black">
        <User className="w-7 h-7 p-[5px] bg-gray-200 rounded-full text-black" />
        <span className="text-sm text-black font-medium tracking-wide">{user?.name || user?.email}</span>
      </div>

      <Button onClick={handleLogout}   size="sm" className="tracking-wide flex items-center gap-1 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white py-5 hover:text-white hover:from-bluedarklogocolor hover:to-redlogocolor transition-all">
        <LogOut className="w-4 h-4" />
        Logout
      </Button> 
    </div>
  </div>
</header>

  )
}
