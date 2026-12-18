'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck } from 'lucide-react';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';

const MODE_COPY = {
  login: { eyebrow: 'PLAYER ACCESS', heading: 'WELCOME BACK', switchPrompt: 'New to Game Arena?', switchAction: 'Create an account' },
  register: { eyebrow: 'JOIN THE ARENA', heading: 'CREATE YOUR ACCOUNT', switchPrompt: 'Already registered?', switchAction: 'Sign in' },
};

export const AuthModal = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState('login');

  if (!isOpen) return null;

  const copy = MODE_COPY[mode];
  const toggleMode = () => setMode((previous) => (previous === 'login' ? 'register' : 'login'));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md">
        <div className="flex min-h-full items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-md bg-[#171717] rounded-3xl border border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.5)] overflow-hidden my-8 p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <header className="space-y-1 mb-6">
              <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>{copy.eyebrow}</span>
              </div>
              <h2 className="font-heading font-black text-2xl text-white uppercase">{copy.heading}</h2>
            </header>

            {mode === 'login' ? (
              <LoginForm onAuthenticated={onClose} />
            ) : (
              <RegisterForm onAuthenticated={onClose} />
            )}

            <p className="mt-5 text-center text-xs text-gray-400">
              {copy.switchPrompt}{' '}
              <button
                onClick={toggleMode}
                className="text-[#E10600] hover:text-white font-heading font-bold uppercase tracking-wider transition-colors"
              >
                {copy.switchAction}
              </button>
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
