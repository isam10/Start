import { SignIn } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className="main-content flex items-center justify-center">
      <SignIn />
    </div>
  )
}
