'use client'
import { useState } from 'react'
import { useVapi } from '@/lib/useVapi'
import { tutorAssistants, TutorType } from '@/lib/tutorAssistants'

interface VoiceChatProps {
  tutorType: TutorType
  tutorName: string
  onClose: () => void
}

export default function VoiceChat({ tutorType, tutorName, onClose }: VoiceChatProps) {
  const [messages, setMessages] = useState<Array<{role: string, content: string, timestamp: Date}>>([])
  
  const assistant = tutorAssistants[tutorType]

  const {
    isSessionActive,
    isLoading, 
    isSpeaking,
    transcript,
    startCall,
    endCall
  } = useVapi({
    assistant,
    onCallStart: () => {
      setMessages(prev => [...prev, {
        role: 'system',
        content: 'Voice session started',
        timestamp: new Date()
      }])
    },
    onCallEnd: () => {
      setMessages(prev => [...prev, {
        role: 'system', 
        content: 'Voice session ended',
        timestamp: new Date()
      }])
    },
    onMessage: (message) => {
      if (message.type === 'transcript') {
        setMessages(prev => [...prev, {
          role: message.role,
          content: message.transcript,
          timestamp: new Date()
        }])
      }
    },
    onError: (error) => {
      console.error('Voice chat error:', error)
      setMessages(prev => [...prev, {
        role: 'system',
        content: `Error: ${error.message || 'Something went wrong'}`,
        timestamp: new Date()
      }])
    }
  })

  const handleStartCall = async () => {
    try {
      await startCall()
    } catch (error) {
      console.error('Failed to start voice call:', error)
    }
  }

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999]"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999
      }}
    >
      <div 
        className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl"
        style={{
          minHeight: '500px',
          maxHeight: '90vh'
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 flex-shrink-0">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              🎤 {tutorName}
            </h2>
            <p className="text-sm text-gray-600">
              AI Voice Learning Session
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl font-bold leading-none p-2"
            style={{ minWidth: '40px', minHeight: '40px' }}
          >
            ×
          </button>
        </div>

        {/* Status Indicator */}
        <div className="p-4 flex-shrink-0">
          <div className={`flex items-center gap-2 px-4 py-3 rounded-lg ${
            isSessionActive 
              ? 'bg-green-100 text-green-800' 
              : isLoading 
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-gray-100 text-gray-600'
          }`}>
            <div className={`w-3 h-3 rounded-full ${
              isSessionActive 
                ? 'bg-green-500 animate-pulse' 
                : isLoading
                ? 'bg-yellow-500 animate-spin'
                : 'bg-gray-400'
            }`}></div>
            <span className="text-sm font-medium">
              {isSessionActive 
                ? isSpeaking 
                  ? '🎤 AI is speaking...' 
                  : '👂 Listening...'
                : isLoading 
                ? 'Connecting...'
                : 'Ready to start'
              }
            </span>
          </div>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 px-6 pb-4 overflow-hidden">
          <div className="bg-gray-50 rounded-lg p-4 h-full flex flex-col">
            <h3 className="font-semibold mb-3 text-gray-900">
              Conversation
            </h3>
            
            <div className="flex-1 overflow-y-auto">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <div className="text-4xl mb-4">🎙️</div>
                  <p className="text-lg mb-2">Ready to chat with {tutorName}?</p>
                  <p className="text-sm">Click "Start Voice Chat" to begin your learning session</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`p-3 rounded-lg ${
                      msg.role === 'user' 
                        ? 'bg-blue-100 ml-8' 
                        : msg.role === 'assistant'
                        ? 'bg-white border mr-8'
                        : 'bg-yellow-100 text-center'
                    }`}>
                      <div className="flex justify-between items-start">
                        <p className="text-sm text-gray-700">
                          {msg.content}
                        </p>
                        <span className="text-xs text-gray-400 ml-2 flex-shrink-0">
                          {msg.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="p-6 border-t border-gray-200 flex-shrink-0">
          <div className="flex gap-3 mb-4">
            {!isSessionActive ? (
              <button
                onClick={handleStartCall}
                disabled={isLoading}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 font-medium"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    Connecting...
                  </>
                ) : (
                  <>
                    🎤 Start Voice Chat
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={endCall}
                className="flex-1 bg-red-600 text-white py-3 px-6 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-medium"
              >
                🔴 End Conversation
              </button>
            )}
            
            <button
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Close
            </button>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              💡 <strong>Tips:</strong> Speak clearly, wait for the AI to finish before responding, and feel free to ask follow-up questions!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
