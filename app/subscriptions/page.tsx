'use client'
import { useUser } from '@clerk/nextjs'

export default function SubscriptionPage() {
  const { isSignedIn } = useUser()
  
  if (!isSignedIn) {
    return (
      <div className="main-content">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Sign In Required</h2>
          <p>Please sign in to view subscription options.</p>
        </div>
      </div>
    )
  }

  const plans = [
    {
      name: "Basic",
      price: "₹699",
      features: ["5 AI Sessions/month", "Basic Subjects", "Email Support"],
      popular: false
    },
    {
      name: "Pro", 
      price: "₹1,499",
      features: ["Unlimited Sessions", "All Subjects", "Priority Support"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "₹3,999",
      features: ["Everything in Pro", "Team Management", "Analytics Dashboard"],
      popular: false
    }
  ]

  return (
    <div className="main-content" style={{ color: '#111827' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#111827' }}>
            Choose Your Plan
          </h1>
          <p className="text-xl mb-8" style={{ color: '#4b5563' }}>
            Unlock the full potential of AI-powered learning
          </p>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-8">
            <p className="text-yellow-800">
              🚧 Payments coming soon! Building awesome features first.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative bg-white p-8 rounded-lg shadow-sm border-2 ${
                plan.popular ? 'border-blue-500' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold mb-2" style={{ color: '#111827' }}>{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold" style={{ color: '#111827' }}>{plan.price}</span>
                <span className="text-gray-500">/month</span>
              </div>
              
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span style={{ color: '#4b5563' }}>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full bg-gray-300 text-gray-600 py-3 px-6 rounded-lg cursor-not-allowed">
                Coming Soon
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
