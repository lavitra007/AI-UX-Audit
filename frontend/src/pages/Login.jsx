import { useState } from 'react'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = async () => {
    const res = await axios.post('http://localhost:5000/api/auth/login', {
      email,
      password,
    })

    localStorage.setItem('token', res.data.token)
    window.location.href = '/dashboard'
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#07070a]">
      <div className="bg-white/5 border border-white/10 rounded-3xl p-10 w-[400px]">
        <h1 className="text-3xl font-bold mb-6 text-white">Login</h1>

        <input
          placeholder="Email"
          className="w-full p-4 rounded-xl bg-black/30 text-white mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          placeholder="Password"
          type="password"
          className="w-full p-4 rounded-xl bg-black/30 text-white mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-4 rounded-2xl text-white"
        >
          Login
        </button>
      </div>
    </div>
  )
}