import React from 'react';
import { MessageSquare } from 'lucide-react';

interface WhatsAppWidgetProps {
  service?: string;
}

export const WhatsAppWidget: React.FC<WhatsAppWidgetProps> = ({ service = 'services' }) => {
  const whatsappNumber = '916385205126'; // Sangamithran / SM DIGITAL STUDIO Tamil Nadu
  const messageText = `Hi SM DIGITAL STUDIO, I'm interested in your ${service}. I'd like to discuss my requirements.`;
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;

  return (
    <a
      id="whatsapp-widget-btn"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-2xl transition-all duration-300 font-bold text-xs group hover:scale-105 border border-white/20"
    >
      <div className="relative">
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full animate-ping" />
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-white rounded-full" />
      </div>
      <span className="font-bold tracking-wide">Chat on WhatsApp</span>
    </a>
  );
};
