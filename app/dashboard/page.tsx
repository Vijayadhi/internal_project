'use client'

import { useSession } from 'next-auth/react'

import Link from 'next/link'

import { MessageSquare, FileText, Settings, BarChart3 } from 'lucide-react'

export default function Dashboard() {

  const { data: session } = useSession()

  if (!session) return <div className="flex items-center justify-center min-h-screen">Loading...</div>

  const cards = [

    {

      title: 'Start Daily Chat',

      description: 'Begin your daily task reporting conversation',

      href: '/chat',

      icon: MessageSquare,

      color: 'bg-blue-500'

    },

    {

      title: 'View Reports',

      description: 'Check your submitted daily reports',

      href: '/reports',

      icon: FileText,

      color: 'bg-green-500'

    },

    {

      title: 'Analytics',

      description: 'View team performance metrics',

      href: '/analytics',

      icon: BarChart3,

      color: 'bg-purple-500'

    }

  ]

  if (session.user.role === 'admin') {

    cards.push({

      title: 'Admin Panel',

      description: 'Manage users and reports',

      href: '/admin',

      icon: Settings,

      color: 'bg-red-500'

    })

  }

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {session.user.name}!</h1>

        <p className="mt-2 text-gray-600">Here's what you can do today</p>

      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {cards.map((card, index) => (

          <Link key={index} href={card.href} className="block">

            <div className="bg-white overflow-hidden shadow rounded-lg hover:shadow-lg transition-shadow duration-300">

              <div className="p-6">

                <div className="flex items-center">

                  <div className={`flex-shrink-0 ${card.color} rounded-md p-3`}>

                    <card.icon className="h-6 w-6 text-white" />

                  </div>

                  <div className="ml-5">

                    <h3 className="text-lg font-medium text-gray-900">{card.title}</h3>

                    <p className="mt-1 text-sm text-gray-500">{card.description}</p>

                  </div>

                </div>

              </div>

            </div>

          </Link>

        ))}

      </div>

    </div>

  )

}