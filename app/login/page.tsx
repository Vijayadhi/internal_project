'use client'

import { signIn } from 'next-auth/react'

import { useState } from 'react'

import { useRouter } from 'next/navigation'

import { LogIn, Eye, EyeOff } from 'lucide-react'

export default function Login() {

  const [email, setEmail] = useState('')

  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] = useState(false)

  const [loading, setLoading] = useState(false)

  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault()

    setLoading(true)

    const result = await signIn('credentials', {

      email,

      password,

      redirect: false

    })

    setLoading(false)

    if (result?.ok) {

      router.push('/dashboard')

    } else {

      alert('Invalid credentials')

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">

      <div className="max-w-md w-full space-y-8 p-8">

        <div className="text-center">

          <h2 className="text-3xl font-bold text-white-900">Welcome Back</h2>

          <p className="mt-2 text-sm text-gray-600">Sign in to your account</p>

        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>

          <div className="space-y-4">

            <div>

              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>

              <input

                id="email"

                name="email"

                type="email"

                autoComplete="email"

                required

                value={email}

                onChange={(e) => setEmail(e.target.value)}

                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"

                placeholder="Enter your email"

              />

            </div>

            <div>

              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>

              <div className="relative">

                <input

                  id="password"

                  name="password"

                  type={showPassword ? 'text' : 'password'}

                  autoComplete="current-password"

                  required

                  value={password}

                  onChange={(e) => setPassword(e.target.value)}

                  className="mt-1 block w-full px-3 py-2 pr-10 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"

                  placeholder="Enter your password"

                />

                <button

                  type="button"

                  onClick={() => setShowPassword(!showPassword)}

                  className="absolute inset-y-0 right-0 pr-3 flex items-center"

                >

                  {showPassword ? <EyeOff className="h-5 w-5 text-gray-400" /> : <Eye className="h-5 w-5 text-gray-400" />}

                </button>

              </div>

            </div>

          </div>

          <div>

            <button

              type="submit"

              disabled={loading}

              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"

            >

              {loading ? 'Signing in...' : (

                <>

                  <LogIn className="h-5 w-5 mr-2" />

                  Sign in

                </>

              )}

            </button>

          </div>

        </form>

      </div>

    </div>

  )

}