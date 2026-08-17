'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Send } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 pt-8 pb-16"
    >
      <h1 className="font-display font-black text-3xl text-bokakak-ink mb-8">
        যোগাযোগ
      </h1>

      <form onSubmit={handleSubmit} className="max-w-[500px] space-y-5">
        <div>
          <label className="font-label text-xs text-bokakak-muted block mb-1.5">
            <User size={12} className="inline mr-1" />
            নাম
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            বার্তা
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={5}
            className="w-full border border-bokakak-border bg-bokakak-cream px-3 py-2 font-body text-sm text-bokakak-ink focus:outline-none focus:border-bokakak-rust transition-colors resize-y"
          />
        </div>

        <button
          type="submit"
          className="font-label text-xs bg-bokakak-ink text-bokakak-cream px-4 py-2 hover:bg-bokakak-rust transition-colors flex items-center gap-2"
        >
          <Send size={14} />
          পাঠান
        </button>

        {submitted && (
          <p className="font-body text-sm text-bokakak-muted">
            আপনার বার্তা পাওয়া গেছে। ধন্যবাদ!
          </p>
        )}
      </form>
    </motion.div>
  );
}
