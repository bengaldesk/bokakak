'use client';

import { motion } from 'framer-motion';
import CageDivider from './CageDivider';

export default function AboutView() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-6xl px-4 pt-8 pb-16"
    >
      <h1 className="font-display font-black text-3xl text-bokakak-ink mb-8">
        আমাদের কথা
      </h1>

      <div className="max-w-[700px] space-y-5">
        <p className="font-body text-base leading-relaxed text-bokakak-ink">
          বোকাকাক একটি বাংলা ব্যঙ্গাত্মক প্ল্যাটফর্ম যেখানে আমরা রাজনীতি, সমাজ ও সংস্কৃতির কথা বলি — কিন্তু সাধারণ ভাষায় নয়। আমরা বিশ্বাস করি যে সত্য সবচেয়ে ভালো বলা যায় যখন সেটা হাসির সাথে উপস্থাপিত হয়। হাসি মানুষকে ভাবায়, আর ভাবলেই পরিবর্তন আসে।
        </p>

        <CageDivider />

        <p className="font-body text-base leading-relaxed text-bokakak-ink">
          আমাদের লোগোতে একটি খাঁচা ও একটি কাক আছে। খাঁচা প্রতীক সীমাবদ্ধতার — সমাজ, রাজনীতি ও সংস্কৃতির সেই অদৃশ্য খাঁচা যার ভেতরে আমরা বাস করি। আর কাক প্রতীক স্বাধীনতার — সেই পাখি যে খাঁচার শিক দিয়ে বেরিয়ে আসে, সত্য বলে কাঁক কাঁক করে। মানুষ তাকে বোকা বলে, কিন্তু কাক জানে — সে সত্যই বলছে।
        </p>

        <p className="font-body text-base leading-relaxed text-bokakak-ink">
          বাংলার সাহিত্যিক ঐতিহ্যে ব্যঙ্গের দীর্ঘ ইতিহাস আছে। কালিদাস রায়ের কাগজ থেকে শুরু করে আজকের সোশ্যাল মিডিয়া — ব্যঙ্গ সবসময় সত্তার কাছে ছিল। বোকাকাক সেই ঐতিহ্যের ধারাবাহিকতা — একটি ডিজিটাল সম্পাদকীয় পত্রিকা যেখানে প্রতিটি লেখা একটি কাকের ডাক — তীক্ষ্ণ, সত্য ও ভয়হীন।
        </p>
      </div>
    </motion.div>
  );
}
