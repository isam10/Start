'use client'
import { useUser } from '@clerk/nextjs'
import { useState } from 'react'
import VoiceChat from '@/components/VoiceChat'
import { TutorType } from '@/lib/tutorAssistants'

interface Companion {
  id: TutorType
  name: string
  subject: string
  color: string
  description: string
  requiresPro: boolean
}

export default function CompanionsPage() {
  const { user } = useUser()
  const [activeChat, setActiveChat] = useState<{tutorType: TutorType, tutorName: string} | null>(null)
  
  console.log('activeChat state:', activeChat) // Debug log
  
  const currentPlan = 'free'
  
  const companions: Companion[] = [
    {
      id: 'math-mentor',
      name: "Math Mentor",
      subject: "Mathematics", 
      color: "bg-blue-500",
      description: "Master algebra, calculus, and more with interactive voice lessons",
      requiresPro: false
    },
    {
      id: 'code-coach',
      name: "Code Coach",
      subject: "Programming",
      color: "bg-green-500", 
      description: "Learn JavaScript, Python, and web development through voice coding sessions",
      requiresPro: true
    },
    {
      id: 'science-guide',
      name: "Science Guide",
      subject: "Science",
      color: "bg-purple-500",
      description: "Explore physics, chemistry, and biology with your AI science companion",
      requiresPro: true
    }
  ]

  const startVoiceChat = (companion: Companion) => {
    console.log('startVoiceChat called with:', companion) // Debug log
    setActiveChat({
      tutorType: companion.id,
      tutorName: companion.name
    })
    console.log('activeChat should now be set') // Debug log
  }

  return (
    <div className="main-content" style={{ color: '#111827' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>Learning Companions</h1>
            <p style={{ color: '#4b5563' }}>Choose your AI tutors and start voice-powered learning sessions</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Current Plan</p>
            <p className="font-medium text-gray-600">FREE</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {companions.map((companion) => (
            <div key={companion.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 ${companion.color} rounded-lg flex items-center justify-center mb-4`}>
                <div className="w-6 h-6 bg-white rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-2" style={{ color: '#111827' }}>{companion.name}</h3>
              <p className="text-sm mb-2" style={{ color: '#6b7280' }}>{companion.subject}</p>
              <p className="mb-4" style={{ color: '#4b5563' }}>{companion.description}</p>
              
              {companion.requiresPro ? (
                <div className="space-y-2">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                    <p className="text-sm text-yellow-800">
                      🔒 Coming Soon - Premium Feature
                    </p>
                  </div>
                  <button className="w-full bg-gray-300 text-gray-600 py-2 px-4 rounded-lg cursor-not-allowed">
                    Available Soon
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    console.log('Button clicked for:', companion.name) // Debug log
                    startVoiceChat(companion)
                  }}
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  🎤 Start Voice Session
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Debug info */}
        <div className="mt-8 p-4 bg-gray-100 rounded-lg">
          <p className="text-sm">
            <strong>Debug:</strong> activeChat = {activeChat ? `${activeChat.tutorName} (${activeChat.tutorType})` : 'null'}
          </p>
        </div>
      </div>

      {/* Voice Chat Modal - Make sure this is outside main-content */}
      {activeChat && (
        <VoiceChat
          tutorType={activeChat.tutorType}
          tutorName={activeChat.tutorName}
          onClose={() => {
            console.log('Closing voice chat') // Debug log
            setActiveChat(null)
          }}
        />
      )}
    </div>
  )
}
