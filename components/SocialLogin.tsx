'use client';

import Image from 'next/image';

export default function SocialLogin() {
  return (
    <button className="glass-card px-6 py-3 rounded-xl flex items-center gap-3 text-sm font-semibold text-[#f6f6f9] hover:bg-white/15 transition-all">
      <Image src="/images/x-logo.svg" alt="X Logo" width={18} height={18} />
      Continue with X (Twitter)
    </button>
  );
}
