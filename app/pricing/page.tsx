//import {PricingCards} from "@components/ui/PricingCards"; 
import { PricingCards } from "../../components/ui/PricingCards";


import Link from 'next/link';

function PricingPage() {
  return (
    <div className="isolate overflow-hidden bg-gray-900">
      <div className="max-auto max-w-7xl px-6 pb-96 pt-24 text-center sm:pt-32 lg:px-8">
        <h2 className="text-base font-semibold leading-7 text-indigo-400">Pricing</h2>
        <p className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          The right price for you, <br className="hidden sm:inline lg:hidden" /> wherever you are
        </p>
      </div>

      {/* Add the message and button here */}
      <div className="text-center mt-10 px-6">
        <p className="text-lg text-white/60">
          You can always start for free, but upgrade for more credits!
        </p>
        <Link href="/" passHref>
          <button className="mt-4 px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
            Start for Free
          </button>
        </Link>
      </div>

      <div className="relative mx-6">
        
        <svg
          viewBox="0 0 1208 1024"
          className="absolute -top-10 left-1/2 -z-10 h-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)] sm:-top-12 md:top-20 lg:-top-12 xl:top-0"
        >
          <ellipse
            cx={604}
            cy={512}
            fill="url(#radial-gradient-pricing)"
            rx={604}
            ry={512}
          />
          <defs>
            <radialGradient id="radial-gradient-pricing">
              <stop stopColor="#7775D6" />
              <stop offset={1} stopColor="#E935C1" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="flow-root bg-white pb-24 sm:pb-32">
        <div className="mt-80">
          <PricingCards /> {/* Removed the `redirect` prop */}
        </div>
      </div>
    </div>
  );
}

export default PricingPage;
