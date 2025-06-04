
import { SignIn } from '@clerk/nextjs';
import Image from 'next/image';


export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 min-h-screen">

      {/* Left Side: Image */}
      <div className="flex justify-center items-center">
        <Image 
          src={'/login.jpg'} 
          alt="Semplr login Image" 
          width={700} 
          height={500} 
          className="w-full object-cover" 
        />
      </div>

      {/* Right Side: Sign-In Form */}
      <div className="flex justify-center items-center h-full px-6 md:px-0">
        <SignIn />
      </div>

    </div>
  )
}

