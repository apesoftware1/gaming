import { LogIn } from 'lucide-react';

/**
 * Shown when an account endpoint rejects an anonymous visitor. The profile and the notification
 * feed are account-scoped, so the caller asks for a session rather than showing an empty view,
 * which would wrongly imply the customer has nothing on file.
 */
export const AccountSignInPrompt = ({ onRequireAuth, message }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-14 px-6 text-center bg-[#171717]/60 rounded-2xl border border-white/10">
    <LogIn className="w-8 h-8 text-[#E10600]" />
    <h3 className="font-heading font-extrabold text-sm text-white uppercase tracking-widest">
      Sign in required
    </h3>
    <p className="max-w-md text-xs sm:text-sm text-gray-400 leading-relaxed">{message}</p>
    <button
      type="button"
      onClick={onRequireAuth}
      className="mt-2 px-6 py-2.5 bg-[#E10600] hover:bg-red-700 text-white rounded-xl font-heading font-extrabold text-xs tracking-widest uppercase transition-all"
    >
      Sign in
    </button>
  </div>
);
