import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

const WHATSAPP_NUMBER = '919063062280';
const ENQUIRY_MESSAGE =
  'Hello, I would like to enquire about Gurukula Samskriti Shibir at Ekacharya Foundation. Please share more details.';

export const WhatsAppButton: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(ENQUIRY_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send an enquiry to Ekacharya Foundation on WhatsApp"
      title="Chat with us on WhatsApp"
      className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-105 hover:bg-[#20BD5A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <span className="relative inline-flex items-center justify-center" aria-hidden="true">
        <MessageCircle className="h-8 w-8" strokeWidth={2} />
        <Phone className="absolute h-3.5 w-3.5" strokeWidth={2.5} />
      </span>
    </a>
  );
};
