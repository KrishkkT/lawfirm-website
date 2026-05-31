import { IoLogoWhatsapp } from 'react-icons/io5';
import { FIRM_DATA } from '../utils/constants';

export default function WhatsAppButton() {
  const whatsappNumber = FIRM_DATA.whatsapp.replace(/[^0-9]/g, '');

  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 z-[60] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:bg-[#128C7E] transition-all duration-300 hover:scale-110 group animate-bounce-slow"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute -top-12 right-0 bg-white dark:bg-dark-surface text-gray-900 dark:text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us!
        <div className="absolute -bottom-1 right-4 w-2 h-2 bg-white dark:bg-dark-surface rotate-45"></div>
      </div>
      <IoLogoWhatsapp className="w-8 h-8" />
    </a>
  );
}
