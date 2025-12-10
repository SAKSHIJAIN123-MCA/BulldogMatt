import { AdminAuthProvider } from "@/contexts/admin-auth-context"

export default function SigninLayout({ children }) {
  return (
    <AdminAuthProvider>
      {children}
    </AdminAuthProvider>
  )
}
