import Link from "next/link";
import { BookOpen, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="arabic-text text-6xl text-gold mb-4 opacity-30">٤٠٤</div>
        <h1 className="font-display text-4xl text-parchment mb-4">Page Not Found</h1>
        <p className="text-parchment/50 mb-8 leading-relaxed">
          "And He found you lost and guided you." — Surah Ad-Duhaa (93:7)
          <br /><br />
          The page you're looking for doesn't exist, but the Quran is always here for you.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/" className="btn-gold rounded-xl px-6 py-3 text-sm font-semibold flex items-center gap-2">
            <Home size={16} />
            Go Home
          </Link>
          <Link href="/#surahs" className="btn-ghost rounded-xl px-6 py-3 text-sm flex items-center gap-2">
            <BookOpen size={16} />
            Browse Surahs
          </Link>
        </div>
      </div>
    </div>
  );
}
