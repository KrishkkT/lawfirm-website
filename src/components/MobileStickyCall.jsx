import { IoCall, IoLogoWhatsapp } from 'react-icons/io5';
import { FIRM_DATA } from '../utils/constants';

export default function MobileStickyCall() {
  const phone = FIRM_DATA.phone.replace(/\s+/g, '');
  const whatsapp = FIRM_DATA.whatsapp.replace(/[^0-9]/g, '');

  return (
    <div className="lg:hidden fixed bottom-0 left-0 w-full z-50 bg-white/95 dark:bg-dark-bg/95 backdrop-blur-md border-t border-light-gold/20 flex shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
      <a
        href={`tel:${phone}`}
        className="flex-1 flex items-center justify-center gap-2 py-4 text-primary font-bold border-r border-light-gold/10 active:bg-light-gold/10"
      >
        <IoCall className="text-light-gold w-5 h-5" />
        CALL NOW
      </a>
      <a
        href={`https://wa.me/${whatsapp}`}
        className="flex-1 flex items-center justify-center gap-2 py-4 text-[#25D366] font-bold active:bg-green-50"
      >
        <IoLogoWhatsapp className="w-5 h-5" />
        WHATSAPP
      </a>
    </div>
  );
}
