'use client';

import CageDivider from './CageDivider';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-bokakak-border bg-bokakak-cream">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="font-display font-black text-xl text-bokakak-ink mb-2">বোকাকাক</p>
        <p className="font-body text-sm text-bokakak-muted mb-4">
          খাঁচার শিক থেকে বেরিয়ে, সত্য বলে কাক — ব্যঙ্গের ভাষায় বাস্তবতার আয়না।
        </p>
        <CageDivider />
        <p className="font-label text-xs text-bokakak-muted mt-4">
          © {new Date().getFullYear()} বোকাকাক। সর্বস্বত্ব সংরক্ষিত।
        </p>
      </div>
    </footer>
  );
}
