import { Button } from '@/components/ui/button';
import { SiWhatsapp } from 'react-icons/si';
import { siteConfig } from '../config/siteConfig';

export function FloatingWhatsAppButton() {
  const handleClick = () => {
    const { whatsappNumber, whatsappMessage } = siteConfig.contact;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <Button
      onClick={handleClick}
      size="lg"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 p-0 glass-shine"
      aria-label="Contact us on WhatsApp"
    >
      <SiWhatsapp className="w-8 h-8" />
    </Button>
  );
}
