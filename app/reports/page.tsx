'use client'

import { useEffect, useState } from 'react'

import { Calendar, FileText, Lock, Edit } from 'lucide-react'

interface Report {

  id: string

  date: string

  answers: string

  frozen: boolean

}

export default function Reports() {

  const [reports, setReports] = useState<Report[]>([])

  const [loading, setLoading] = useState(true)

  const [editing, setEditing] = useState<Report | null>(null)

  const [editAnswers, setEditAnswers] = useState<string[]>([])

  useEffect(() => {

    fetch('/api/reports')

      .then(res => res.json())

      .then(data => {

        setReports(data.reports)

        setLoading(false)

      })

  }, [])

  const startEdit = (report: Report) => {

    setEditing(report)

    setEditAnswers(JSON.parse(report.answers))

  }

  const cancelEdit = () => {

    setEditing(null)

    setEditAnswers([])

  }

  const saveEdit = async () => {

    if (!editing) return

    const res = await fetch('/api/reports', {

      method: 'PUT',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({ id: editing.id, answers: editAnswers })

    })

    if (res.ok) {

      const updated = { ...editing, answers: JSON.stringify(editAnswers) }

      setReports(reports.map(r => r.id === editing.id ? updated : r))

      setEditing(null)

      setEditAnswers([])

    } else {

      alert('Failed to update report')

    }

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

  if (editing) {

    return <EditForm report={editing} answers={editAnswers} setAnswers={setEditAnswers} onSave={saveEdit} onCancel={cancelEdit} />

  }

  return (

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="mb-8">

        <h1 className="text-3xl font-bold text-gray-900">My Reports</h1>

        <p className="mt-2 text-gray-600">View and manage your submitted daily reports</p>

      </div>

      {reports.length === 0 ? (

        <div className="text-center py-12">

          <FileText className="mx-auto h-12 w-12 text-gray-400" />

          <h3 className="mt-2 text-sm font-medium text-gray-900">No reports</h3>

          <p className="mt-1 text-sm text-gray-700">Get started by submitting your first daily report.</p>

          <div className="mt-6">

            <a

              href="/chat"

              className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"

            >

              Start Chat

            </a>

          </div>

        </div>

      ) : (

        <div className="bg-white shadow overflow-hidden sm:rounded-md">

          <ul className="divide-y divide-gray-200">

            {reports.map((report) => (

              <li key={report.id}>

                <div className="px-4 py-4 sm:px-6">

                  <div className="flex items-center justify-between">

                    <div className="flex items-center">

                      <Calendar className="flex-shrink-0 h-5 w-5 text-gray-400" />

                      <p className="ml-2 text-sm font-medium text-gray-900">

                        {new Date(report.date).toLocaleDateString('en-US', {

                          weekday: 'long',

                          year: 'numeric',

                          month: 'long',

                          day: 'numeric'

                        })}

                      </p>

                    </div>

                    <div className="flex items-center space-x-2">

                      {report.frozen && <Lock className="h-4 w-4 text-red-500" />}

                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${report.frozen ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>

                        {report.frozen ? 'Frozen' : 'Editable'}

                      </span>

                      {!report.frozen && (

                        <button

                          onClick={() => startEdit(report)}

                          className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"

                        >

                          <Edit className="h-4 w-4 mr-1" />

                          Edit

                        </button>

                      )}

                    </div>

                  </div>

                  <div className="mt-2 sm:flex sm:justify-between">

                    <div className="sm:flex">

                      <p className="flex items-center text-sm text-gray-700">

                        {JSON.parse(report.answers).map((answer: string, index: number) => (

                          <span key={index} className="mr-4">

                            <strong className="text-gray-900">{['Tasks:', 'Challenges:', 'Plans:'][index]}</strong> {answer}

                          </span>

                        ))}

                      </p>

                    </div>

                  </div>

                </div>

              </li>

            ))}

          </ul>

        </div>

      )}

    </div>

  )

}

function EditForm({ report, answers, setAnswers, onSave, onCancel }: { report: Report, answers: string[], setAnswers: (a: string[]) => void, onSave: () => void, onCancel: () => void }) {

  const questions = [

    "What tasks did you complete today?",

    "Did you face any challenges?",

    "What are your plans for tomorrow?"

  ]

  return (

    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="bg-white shadow-lg rounded-lg p-6">

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Report</h1>

        <p className="text-sm text-gray-600 mb-6">

          {new Date(report.date).toLocaleDateString('en-US', {

            weekday: 'long',

            year: 'numeric',

            month: 'long',

            day: 'numeric'

          })}

        </p>

        {questions.map((q, i) => (

          <div key={i} className="mb-6">

            <label className="block text-sm font-medium text-gray-700 mb-2">{q}</label>

            <textarea

              value={answers[i] || ''}

              onChange={(e) => {

                const newA = [...answers]

                newA[i] = e.target.value

                setAnswers(newA)

              }}

              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              rows={3}

            />

          </div>

        ))}

        <div className="flex justify-end space-x-3">

          <button onClick={onCancel} className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">

            Cancel

          </button>

          <button onClick={onSave} className="px-4 py-2 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-blue-600">

            Save Changes

          </button>

        </div>

      </div>

    </div>

  )

}