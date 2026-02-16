import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? window.location.hostname 
    : 'optical-shop';

  return (
    <footer className="bg-black text-white py-8 border-t border-gold/20">
      <div className="container mx-auto px-4 text-center">
        <p className="text-gray-400 flex items-center justify-center gap-2 flex-wrap">
          <span>© {currentYear} Premium Optical Shop. All rights reserved.</span>
          <span className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1">
            Built with <Heart className="w-4 h-4 text-gold fill-gold inline" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(appIdentifier)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-light transition-colors duration-200 font-medium"
            >
              caffeine.ai
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
}
