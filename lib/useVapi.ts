'use client'
import { useState, useCallback, useRef } from 'react'
import Vapi from '@vapi-ai/web'

interface UseVapiOptions {
  assistant: any
  onSpeechStart?: () => void
  onSpeechEnd?: () => void
  onCallStart?: () => void
  onCallEnd?: () => void
  onMessage?: (message: any) => void
  onError?: (error: any) => void
}

export const useVapi = ({
  assistant,
  onSpeechStart,
  onSpeechEnd,
  onCallStart,
  onCallEnd,
  onMessage,
  onError
}: UseVapiOptions) => {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [transcript, setTranscript] = useState('')
  
  const vapiRef = useRef<Vapi | null>(null)

  // Initialize Vapi
  const initVapi = useCallback(() => {
    if (!vapiRef.current) {
      const apiKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY
      
      if (!apiKey) {
        console.error('Vapi API key is missing')
        onError?.(new Error('Vapi API key is missing'))
        return null
      }

      console.log('Initializing Vapi with key:', apiKey.substring(0, 10) + '...') // Log first 10 chars for debugging
      
      try {
        vapiRef.current = new Vapi(apiKey)
        
        // Set up event listeners
        vapiRef.current.on('call-start', () => {
          console.log('Vapi call started')
          setIsSessionActive(true)
          setIsLoading(false)
          onCallStart?.()
        })

        vapiRef.current.on('call-end', () => {
          console.log('Vapi call ended')
          setIsSessionActive(false)
          setIsLoading(false)
          setIsSpeaking(false)
          onCallEnd?.()
        })

        vapiRef.current.on('speech-start', () => {
          console.log('Speech started')
          setIsSpeaking(true)
          onSpeechStart?.()
        })

        vapiRef.current.on('speech-end', () => {
          console.log('Speech ended')
          setIsSpeaking(false)
          onSpeechEnd?.()
        })

        vapiRef.current.on('message', (message: any) => {
          console.log('Vapi message:', message)
          if (message.type === 'transcript' && message.transcriptType === 'final') {
            setTranscript(prev => prev + '\n' + message.transcript)
          }
          onMessage?.(message)
        })

        vapiRef.current.on('error', (error: any) => {
          console.error('Vapi error in event listener:', error)
          setIsLoading(false)
          setIsSessionActive(false)
          onError?.(error)
        })

      } catch (error) {
        console.error('Failed to initialize Vapi:', error)
        onError?.(error)
        return null
      }
    }
    return vapiRef.current
  }, [onSpeechStart, onSpeechEnd, onCallStart, onCallEnd, onMessage, onError])

  // Start conversation
  const startCall = useCallback(async () => {
    try {
      setIsLoading(true)
      console.log('Starting Vapi call with assistant:', assistant)
      
      const vapi = initVapi()
      if (!vapi) {
        throw new Error('Failed to initialize Vapi')
      }
      
      await vapi.start(assistant)
      console.log('Vapi call start requested')
      
    } catch (error) {
      console.error('Failed to start call:', error)
      setIsLoading(false)
      onError?.(error)
    }
  }, [assistant, initVapi, onError])

  // End conversation
  const endCall = useCallback(() => {
    if (vapiRef.current && isSessionActive) {
      console.log('Ending Vapi call')
      vapiRef.current.stop()
    }
  }, [isSessionActive])

  return {
    isSessionActive,
    isLoading,
    isSpeaking,
    transcript,
    startCall,
    endCall
  }
}
