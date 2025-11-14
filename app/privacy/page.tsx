import Link from "next/link"

export default function Privacy() {
  return (
    <main className="min-h-screen bg-white py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black text-black mb-12 tracking-tight">Privacy Policy</h1>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <p className="text-xl font-light text-black">
            <strong>REELAX Chrome Extension Privacy Policy</strong>
          </p>

          <p className="text-lg font-light">
            REELAX is designed with privacy as a core principle. We believe in transparency about how our extension
            works and what data it accesses.
          </p>

          <h2 className="text-2xl font-bold text-black mt-12 mb-6 tracking-wide">Data Collection</h2>
          <p className="text-lg font-light">
            REELAX does not collect, store, or transmit any personal data. All settings and scroll tracking occur
            locally on your device.
          </p>

          <h2 className="text-2xl font-bold text-black mt-12 mb-6 tracking-wide">Permissions</h2>
          <p className="text-lg font-light">
            The extension only requires permissions to monitor scrolling behavior on web pages to provide break
            reminders. No browsing history or personal information is accessed.
          </p>

          <h2 className="text-2xl font-bold text-black mt-12 mb-6 tracking-wide">Local Storage</h2>
          <p className="text-lg font-light">
            Your preferences and settings are stored locally in your browser and never leave your device.
          </p>

          <h2 className="text-2xl font-bold text-black mt-12 mb-6 tracking-wide">Contact</h2>
          <p className="text-lg font-light">
            If you have questions about this privacy policy, please contact us through the Chrome Web Store.
          </p>

          <p className="text-sm text-gray-500 mt-12 font-light">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center text-black hover:text-gray-600 transition-colors duration-200 text-lg font-medium tracking-wide"
          >
            ← Back to REELAX
          </Link>
        </div>
      </div>
    </main>
  )
}
