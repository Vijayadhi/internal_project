'use client'

import { useState, useEffect, useRef } from 'react'

import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'

import { Mic, MicOff, Send, Bot, User } from 'lucide-react'

const questions = [

  "What tasks did you complete today?",

  "Did you face any challenges?",

  "What are your plans for tomorrow?"

]

export default function Chat() {

  const [messages, setMessages] = useState<{ role: 'bot' | 'user', text: string }[]>([])

  const [currentQuestion, setCurrentQuestion] = useState(0)

  const [answers, setAnswers] = useState<string[]>([])

  const [input, setInput] = useState('')

  const [showForm, setShowForm] = useState(false)

  const { transcript, listening, resetTranscript } = useSpeechRecognition()

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {

    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })

  }

  useEffect(() => {

    if (messages.length === 0) {

      // Don't show initial question text, wait for user to start

    }

  }, [])

  useEffect(() => {

    if (transcript) {

      setInput(transcript)

    }

  }, [transcript])

  useEffect(() => {

    scrollToBottom()

  }, [messages])

  const sendMessage = () => {

    if (!input.trim()) return

    const newAnswers = [...answers]

    newAnswers[currentQuestion] = input

    setAnswers(newAnswers)

    setMessages([...messages, { role: 'user', text: input }, { role: 'bot', text: currentQuestion < questions.length - 1 ? questions[currentQuestion + 1] : 'Thank you! Now you can edit your answers.' }])

    setInput('')

    resetTranscript()

    if (currentQuestion < questions.length - 1) {

      setCurrentQuestion(currentQuestion + 1)

      // Speak the next question after a short delay

      setTimeout(() => {

        speak(questions[currentQuestion + 1])

      }, 1000) // Wait 1 second before speaking next question

    } else {

      setShowForm(true)

      // Speak completion message

      setTimeout(() => {

        speak('Thank you! Now you can edit your answers.')

      }, 1000)

    }

  }

  const startListening = () => {

    SpeechRecognition.startListening()

    // If this is the first time starting, begin the voice interview

    if (messages.length === 0) {

      setTimeout(() => {

        speak(questions[0])

        setMessages([{ role: 'bot', text: questions[0] }])

      }, 500) // Small delay to ensure speech recognition starts first

    }

  }

  const stopListening = () => {

    SpeechRecognition.stopListening()

  }

  const speak = (text: string) => {

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {

      const utterance = new SpeechSynthesisUtterance(text)

      window.speechSynthesis.speak(utterance)

    }

  }

  return (

    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">

        <div className="bg-gray-50 px-6 py-4 border-b">

          <h1 className="text-xl font-semibold text-gray-900">Daily Report Chat</h1>

          <p className="text-sm text-gray-600">Click the microphone to start the voice-guided interview</p>

        </div>

        <div className="h-96 overflow-y-auto p-6 space-y-4">

          {messages.map((msg, i) => (

            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>

              <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>

                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'bot' ? 'bg-blue-500' : 'bg-green-500'}`}>

                  {msg.role === 'bot' ? <Bot className="w-4 h-4 text-white" /> : <User className="w-4 h-4 text-white" />}

                </div>

                <div className={`rounded-lg px-4 py-2 ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'}`}>

                  <p className="text-sm">{msg.text}</p>

                </div>

              </div>

            </div>

          ))}

          <div ref={messagesEndRef} />

        </div>

        <div className="border-t px-6 py-4">

          <div className="flex items-center space-x-2">

            <input

              value={input}

              onChange={(e) => setInput(e.target.value)}

              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}

              className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"

              placeholder="Type your answer or use voice..."

            />

            <button

              onClick={listening ? stopListening : startListening}

              className={`p-2 rounded-lg ${listening ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}

            >

              {listening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}

            </button>

            <button

              onClick={sendMessage}

              className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"

            >

              <Send className="w-5 h-5" />

            </button>

          </div>

        </div>

      </div>

    </div>

  )

}

function Form({ answers, setAnswers }: { answers: string[], setAnswers: (a: string[]) => void }) {

  const submit = async () => {

    const res = await fetch('/api/reports', {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({ answers })

    })

    if (res.ok) {

      alert('Report submitted successfully!')

      window.location.href = '/reports'

    } else {

      alert('Failed to submit report')

    }

  }

  if (showForm) {

    return <Form answers={answers} setAnswers={setAnswers} />

  }

  return (

    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      <div className="bg-white shadow-lg rounded-lg p-6">

        <h1 className="text-2xl font-bold text-gray-900 mb-6">Review Your Answers</h1>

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

              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"

              rows={3}

            />

          </div>

        ))}

        <button onClick={submit} className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600">

          Submit Report

        </button>

      </div>

    </div>

  )

}