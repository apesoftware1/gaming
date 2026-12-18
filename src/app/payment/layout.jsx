import Link from 'next/link';

/**
 * Shared shell for the PayFast redirect landing pages. These are the only
 * screens reached from outside the app, so they carry their own minimal
 * branding instead of the full navbar/footer chrome.
 */
export default function PaymentLayout({ children }) {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-center px-4 py-16">
      <Link href="/" className="inline-flex items-center gap-2 mb-10">
        <span className="w-3 h-3 bg-[#E10600] rounded-full animate-pulse shadow-[0_0_10px_#E10600]" />
        <span className="font-heading font-extrabold text-xl tracking-wider text-white">
          NEXUS <span className="text-[#E10600]">ARENA</span>
        </span>
      </Link>

      <div className="w-full max-w-2xl bg-[#171717] rounded-3xl border border-white/10 p-8 sm:p-10">
        {children}
      </div>

      <Link
        href="/"
        className="mt-8 text-xs text-gray-500 hover:text-white transition-colors font-heading font-bold tracking-widest uppercase"
      >
        Back to NEXUS Arena
      </Link>
    </main>
  );
}
