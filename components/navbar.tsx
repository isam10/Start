'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton, useUser } from '@clerk/nextjs'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/companions', label: 'Learning Companions' },
  { href: '/bookmarks', label: 'Bookmarks' },
  { href: '/profile', label: 'My Journey' },
  { href: '/subscription', label: 'Subscription' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { isSignedIn } = useUser()

  return (
    <nav className="sidebar">
      <div className="flex flex-col h-full">
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg"></div>
            <span className="font-bold text-xl" style={{ color: '#111827' }}>Converso</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              
              return (
                <li key={item.href}>
                  <Link 
                    href={item.href}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'hover:bg-gray-100'
                    }`}
                    style={{ color: isActive ? '#2563eb' : '#374151' }}
                  >
                    <span>{item.label}</span>
                    {item.label === 'Subscription' && (
                      <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                        Soon
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* User Section */}
        <div className="p-4 border-t border-gray-200">
          {isSignedIn ? (
            <div className="flex items-center gap-3">
              <UserButton afterSignOutUrl="/" />
              <span style={{ color: '#374151' }}>Profile</span>
            </div>
          ) : (
            <Link href="/sign-in" className="flex items-center gap-3 px-4 py-3 rounded-lg text-blue-600 hover:bg-blue-50 w-full transition-colors">
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
