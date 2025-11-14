import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 bg-white">
      <div className="max-w-3xl mx-auto text-center space-y-8 sm:space-y-12">
        <h1 className="text-5xl sm:text-7xl md:text-9xl font-black text-black tracking-tighter leading-none">REELAX</h1>

        <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-800 font-light text-balance px-2" style={{letterSpacing: '-0.06rem'}}>
          Take mindful breaks. Scroll less. Live more.
        </h2>

        <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto text-pretty font-light px-2">
          REELAX is a privacy-focused Chrome extension that prompts you to pause and reset after too much scrolling.
          Customizable, minimalist, and distraction-free.
        </p>

        <div className="pt-4 sm:pt-6">
          <button className="group px-8 sm:px-12 py-3 sm:py-4 border border-black text-black bg-white hover:bg-black hover:text-white transition-all duration-300 text-base sm:text-lg font-medium tracking-wide rounded-none relative overflow-hidden cursor-pointer">
            <span className="relative z-10">Install on Chrome</span>
            <div className="absolute inset-0 bg-black transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>
      </div>

      <div className="fixed bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2">
        <Link
          href="/privacy"
          className="text-xs sm:text-sm text-gray-500 hover:text-black transition-colors duration-200 tracking-wide"
        >
          Privacy Policy
        </Link>
      </div>
    </main>
  )
}
