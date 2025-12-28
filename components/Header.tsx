'use client'

import { signOut, useSession } from 'next-auth/react'

import Link from 'next/link'

import { LogOut, User, BarChart3, MessageSquare, FileText, Settings } from 'lucide-react'

export default function Header() {

  const { data: session } = useSession()

  if (!session) return null

  return (

    <header className="bg-blue-600 text-white shadow-md">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex justify-between items-center h-16">

          <div className="flex items-center space-x-4">

            <h1 className="text-xl font-bold">Team Daily Report</h1>

          </div>

          <nav className="hidden md:flex space-x-4">

            <Link href="/dashboard" className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded">

              <BarChart3 size={18} />

              <span>Dashboard</span>

            </Link>

            <Link href="/chat" className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded">

              <MessageSquare size={18} />

              <span>Chat</span>

            </Link>

            <Link href="/reports" className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded">

              <FileText size={18} />

              <span>Reports</span>

            </Link>

            {session.user.role === 'admin' && (

              <Link href="/admin" className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded">

                <Settings size={18} />

                <span>Admin</span>

              </Link>

            )}

          </nav>

          <div className="flex items-center space-x-4">

            <div className="flex items-center space-x-2">

              <User size={18} />

              <span className="hidden sm:block">{session.user.name}</span>

            </div>

            <button onClick={() => signOut()} className="flex items-center space-x-1 hover:bg-blue-700 px-3 py-2 rounded">

              <LogOut size={18} />

              <span className="hidden sm:block">Logout</span>

            </button>

          </div>

        </div>

      </div>

    </header>

  )

}