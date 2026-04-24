import { useState } from 'react'
import axios from 'axios'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const register = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name,
        email,
        password,
      })

      localStorage.setItem('token', res.data.token)
      window.location.href = '/dashboard'
    } catch (error) {
      console.log(error)
      alert('Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-[#07070a] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-10">
        <h1 className="text-4xl font-bold text-white mb-8">
          Create Account
        </h1>

        <div className="space-y-4">
          <input
            placeholder="Name"
            className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Email"
            className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Password"
            type="password"
            className="w-full bg-black/30 border border-white/10 rounded-2xl p-4 text-white"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          onClick={register}
          className="mt-6 w-full bg-gradient-to-r from-purple-500 to-cyan-500 py-4 rounded-2xl text-white font-semibold hover:scale-[1.02] transition"
        >
          Create Account
        </button>

        <p className="text-white/40 mt-6 text-center">
          Already have an account?
        </p>
      </div>
    </div>
  )
}