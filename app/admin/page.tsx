'use client'

import { useEffect, useState } from 'react'

import jsPDF from 'jspdf'

import { Users, FileText, Download, UserPlus, UserMinus, Lock, Unlock } from 'lucide-react'

interface User {

  id: string

  email: string

  name: string

  role: string

  active: boolean

}

interface Report {

  id: string

  date: string

  answers: string

  frozen: boolean

  user: { name: string }

}

export default function Admin() {

  const [activeTab, setActiveTab] = useState<'users' | 'reports'>('users')

  const [users, setUsers] = useState<User[]>([])

  const [reports, setReports] = useState<Report[]>([])

  const [newUser, setNewUser] = useState({ email: '', name: '', password: '', role: 'user' })

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    Promise.all([

      fetch('/api/admin/users').then(res => res.json()),

      fetch('/api/admin/reports').then(res => res.json())

    ]).then(([userData, reportData]) => {

      setUsers(userData.users)

      setReports(reportData.reports)

      setLoading(false)

    })

  }, [])

  const addUser = async () => {

    const res = await fetch('/api/admin/users', {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify(newUser)

    })

    if (res.ok) {

      const data = await res.json()

      setUsers([...users, data.user])

      setNewUser({ email: '', name: '', password: '', role: 'user' })

    } else {

      alert('Failed to add user')

    }

  }

  const downloadPDF = () => {

    const doc = new jsPDF()

    reports.forEach((r, i) => {

      if (i > 0) doc.addPage()

      doc.text(`${r.user.name} - ${new Date(r.date).toLocaleDateString()}`, 10, 10)

      const answers = JSON.parse(r.answers)

      answers.forEach((a: string, j: number) => {

        doc.text(a, 10, 20 + j * 10)

      })

    })

    doc.save('team-reports.pdf')

  }

  if (loading) {

    return (

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex items-center justify-center">

          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>

        </div>

      </div>

    )

  }

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>

        <p className="mt-2 text-gray-600">Manage users and reports</p>

      </div>

      <div className="mb-6">

        <nav className="flex space-x-8" aria-label="Tabs">

          <button

            onClick={() => setActiveTab('users')}

            className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${

              activeTab === 'users'

                ? 'border-blue-500 text-blue-600'

                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'

            }`}

          >

            <Users className="w-5 h-5" />

            <span>Users</span>

          </button>

          <button

            onClick={() => setActiveTab('reports')}

            className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${

              activeTab === 'reports'

                ? 'border-blue-500 text-blue-600'

                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'

            }`}

          >

            <FileText className="w-5 h-5" />

            <span>Reports</span>

          </button>

        </nav>

      </div>

      {activeTab === 'users' && (

        <div className="space-y-6">

          <div className="bg-white shadow rounded-lg p-6">

            <h2 className="text-lg font-medium text-gray-900 mb-4">Add New User</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input

                type="email"

                placeholder="Email"

                value={newUser.email}

                onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}

                className="border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              />

              <input

                type="text"

                placeholder="Name"

                value={newUser.name}

                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}

                className="border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              />

              <input

                type="password"

                placeholder="Password"

                value={newUser.password}

                onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}

                className="border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              />

              <select

                value={newUser.role}

                onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}

                className="border border-gray-300 rounded-md px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              >

                <option value="user">User</option>

                <option value="admin">Admin</option>

              </select>

            </div>

            <button

              onClick={addUser}

              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"

            >

              <UserPlus className="w-4 h-4 mr-2" />

              Add User

            </button>

          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">

            <ul className="divide-y divide-gray-200">

              {users.map((user) => (

                <li key={user.id}>

                  <div className="px-4 py-4 sm:px-6">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center">

                        <div className="flex-shrink-0 h-10 w-10">

                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">

                            <span className="text-sm font-medium text-gray-700">{user.name.charAt(0)}</span>

                          </div>

                        </div>

                        <div className="ml-4">

                          <div className="flex items-center">

                            <p className="text-sm font-medium text-gray-900">{user.name}</p>

                            <span className={`ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>

                              {user.role}

                            </span>

                          </div>

                          <p className="text-sm text-gray-500">{user.email}</p>

                        </div>

                      </div>

                      <div className="flex items-center space-x-2">

                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>

                          {user.active ? 'Active' : 'Inactive'}

                        </span>

                      </div>

                    </div>

                  </div>

                </li>

              ))}

            </ul>

          </div>

        </div>

      )}

      {activeTab === 'reports' && (

        <div className="space-y-6">

          <div className="flex justify-between items-center">

            <h2 className="text-lg font-medium text-gray-900">Team Reports</h2>

            <button

              onClick={downloadPDF}

              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"

            >

              <Download className="w-4 h-4 mr-2" />

              Download PDF

            </button>

          </div>

          <div className="bg-white shadow overflow-hidden sm:rounded-md">

            <ul className="divide-y divide-gray-200">

              {reports.map((report) => (

                <li key={report.id}>

                  <div className="px-4 py-4 sm:px-6">

                    <div className="flex items-center justify-between">

                      <div className="flex items-center">

                        <div className="flex-shrink-0 h-10 w-10">

                          <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">

                            <span className="text-sm font-medium text-gray-700">{report.user.name.charAt(0)}</span>

                          </div>

                        </div>

                        <div className="ml-4">

                          <div className="flex items-center">

                            <p className="text-sm font-medium text-gray-900">{report.user.name}</p>

                            {report.frozen && <Lock className="ml-2 h-4 w-4 text-red-500" />}

                          </div>

                          <p className="text-sm text-gray-500">

                            {new Date(report.date).toLocaleDateString('en-US', {

                              weekday: 'long',

                              year: 'numeric',

                              month: 'long',

                              day: 'numeric'

                            })}

                          </p>

                        </div>

                      </div>

                      <div className="flex items-center">

                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${report.frozen ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>

                          {report.frozen ? 'Frozen' : 'Editable'}

                        </span>

                      </div>

                    </div>

                    <div className="mt-2">

                      <div className="text-sm text-gray-900">

                        {JSON.parse(report.answers).map((answer: string, index: number) => (

                          <div key={index} className="mb-1">

                            <strong>{['Tasks:', 'Challenges:', 'Plans:'][index]}</strong> {answer}

                          </div>

                        ))}

                      </div>

                    </div>

                  </div>

                </li>

              ))}

            </ul>

          </div>

        </div>

      )}

    </div>

  )

}