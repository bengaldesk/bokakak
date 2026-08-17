'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Lock, User } from 'lucide-react';
import { useStore } from '@/store/use-store';

export default function RegisterView() {
  const { goLogin } = useStore();
  const [penName, setPenName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'register', penName, email, password, bio }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'নিবন্ধন ব্যর্থ হয়েছে');
        return;
      }

      goLogin();
    } catch {
      setError('নেটওয়ার্ক ত্রুটি। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 pt-8 pb-16"
    >
      <h1 className="font-display font-black text-3xl text-bokakak-ink mb-8">
        লেখক নিবন্ধন
      </h1>

      <form onSubmit={handleSubmit} className="max-w-[400px] space-y-5">
        <div>
          <label className="font-label text-xs text-bokakak-muted block mb-1.5">
            <User size={12} className="inline mr-1" />
            ছদ্মনাম
          </label>
          <input
            type="text"
            value={penName}
            onChange={(e) => setPenName(e.target.value)}
            required
            className="w-full border border-bokakak-border bg-bokakak-cream px-3 py-2 font-body text-sm text-bokakak-ink focus:outline-none focus:border-bokakak-rust transition-colors"
          />
        </div>

        <div>
          <label className="font-label text-xs text-bokakak-muted block mb-1.5">
            <Mail size={12} className="inline mr-1" />
            ইমেইল
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-bokakak-border bg-bokakak-cream px-3 py-2 font-body text-sm text-bokakak-ink focus:outline-none focus:border-bokakak-rust transition-colors"
          />
        </div>

        <div>
          <label className="font-label text-xs text-bokakak-muted block mb-1.5">
            <Lock size={12} className="inline mr-1" />
            পাসওয়ার্ড
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-bokakak-border bg-bokakak-cream px-3 py-2 font-body text-sm text-bokakak-ink focus:outline-none focus:border-bokakak-rust transition-colors"
          />
        </div>

        <div>
          <label className="font-label text-xs text-bokakak-muted block mb-1.5">
            সংক্ষিপ্ত পরিচয়
          </label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="w-full border border-bokakak-border bg-bokakak-cream px-3 py-2 font-body text-sm text-bokakak-ink focus:outline-none focus:border-bokakak-rust transition-colors resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="font-label text-xs bg-bokakak-ink text-bokakak-cream px-4 py-2 hover:bg-bokakak-rust transition-colors disabled:opacity-50"
        >
          {loading ? 'প্রক্রিয়াকরণ...' : 'নিবন্ধন করুন'}
        </button>

        {error && <p className="font-body text-sm text-bokakak-rust">{error}</p>}

        <p className="font-body text-sm text-bokakak-muted">
          অ্যাকাউন্ট আছে?{' '}
          <button type="button" onClick={goLogin} className="text-bokakak-rust hover:underline">
            লগইন করুন
          </button>
        </p>
      </form>
    </motion.div>
  );
}
