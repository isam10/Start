'use client'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useUser } from '@clerk/nextjs'

export default function HomePage() {
  const { isSignedIn, user, isLoaded } = useUser()

  return (
    <div className="main-content" style={{ color: '#111827' }}>
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#111827' }}>
            {isLoaded && isSignedIn ? `Welcome Back${user?.firstName ? `, ${user.firstName}` : ''}!` : 'Welcome to Your AI Learning Companion'}
          </h1>
          <p className="text-xl mb-8" style={{ color: '#374151' }}>
            Personalized, voice-driven education at your fingertips
          </p>
          {isLoaded ? (
            isSignedIn ? (
              <Link href="/companions">
                <Button size="lg" className="text-lg px-8 py-4">
                  Continue Learning
                </Button>
              </Link>
            ) : (
              <Link href="/sign-up">
                <Button size="lg" className="text-lg px-8 py-4">
                  Get Started Free
                </Button>
              </Link>
            )
          ) : (
            <div className="animate-pulse bg-gray-200 h-12 w-48 rounded-lg mx-auto"></div>
          )}
        </header>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-blue-600 rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: '#111827' }}>Voice Learning</h3>
            <p style={{ color: '#4b5563' }}>Interactive voice-powered lessons tailored to your learning pace</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-green-600 rounded"></div>
            </div>
            <h3 className="text-xl font-semibold mb-2" style={{ color: '#111827' }}>AI Tutors</h3>
            <p style={{ color: '#4b5563' }}>Personal AI companions specialized in different subjects</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-purple-600 rounded"></div>
            </div>
            <h3 className="text-xl font-semibent mb-2" style={{ color: '#111827' }}>Track Progress</h3>
            <p style={{ color: '#4b5563' }}>Monitor your learning journey with detailed analytics</p>
          </div>
        </div>
      </div>
    </div>
  )
}
