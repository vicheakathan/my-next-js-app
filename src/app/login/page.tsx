// app/login/page.js

import LoginForm from "@/components/login-component";


export default function LoginPage() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <LoginForm />
    </div>
  )
}