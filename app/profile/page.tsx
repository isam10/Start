'use client'
import { useUser } from '@clerk/nextjs'
import Link from 'next/link'

export default function ProfilePage() {
  const { isSignedIn, user, isLoaded } = useUser()
  
  // Show loading state
  if (!isLoaded) {
    return (
      <div className="main-content flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  // Redirect if not signed in
  if (!isSignedIn) {
    return (
      <div className="main-content flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p className="mb-4">Please sign in to view your profile.</p>
          <Link href="/sign-in">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
              Sign In
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="main-content" style={{ color: '#111827' }}>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#111827' }}>
            My Journey
          </h1>
          <p style={{ color: '#4b5563' }}>
            Welcome back, {user.firstName || user.fullName || 'there'}! Track your learning progress and achievements
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold mb-4" style={{ color: '#111827' }}>Learning Stats</h3>
            <p className="mb-4" style={{ color: '#4b5563' }}>View your learning statistics and progress</p>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: '#6b7280' }}>Sessions Completed</span>
                <span className="text-lg font-medium text-blue-600">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: '#6b7280' }}>Total Learning Time</span>
                <span className="text-lg font-medium text-green-600">12h 30m</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm" style={{ color: '#6b7280' }}>Current Streak</span>
                <span className="text-lg font-medium text-orange-600">7 days</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold mb-4" style={{ color: '#111827' }}>Recent Achievements</h3>
            <p className="mb-4" style={{ color: '#4b5563' }}>Your latest learning milestones</p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm" style={{ color: '#374151' }}>Completed JavaScript Basics</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm" style={{ color: '#374151' }}>10-day learning streak</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm" style={{ color: '#374151' }}>First AI conversation</span>
              </div>
            </div>
          </div>
        </div>

        {/* User Account Info */}
        <div className="mt-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold mb-4" style={{ color: '#111827' }}>Account Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2" style={{ color: '#111827' }}>Profile Details</h4>
                <div className="space-y-2 text-sm">
                  <p style={{ color: '#6b7280' }}>
                    <strong>Email:</strong> {user.primaryEmailAddress?.emailAddress || 'Not set'}
                  </p>
                  <p style={{ color: '#6b7280' }}>
                    <strong>Name:</strong> {user.fullName || user.firstName || 'Not set'}
                  </p>
                  <p style={{ color: '#6b7280' }}>
                    <strong>Member since:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2" style={{ color: '#111827' }}>Subscription Status</h4>
                <p className="text-sm mb-2" style={{ color: '#6b7280' }}>Free Plan - Limited access</p>
                <Link href="/subscription">
                  <button className="text-blue-600 hover:text-blue-800 text-sm">
                    Upgrade to Pro →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
