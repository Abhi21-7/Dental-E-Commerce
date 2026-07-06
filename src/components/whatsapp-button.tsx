"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  productName: string;
  phone?: string;
}

export default function WhatsAppButton({
  productName,
  phone = "6281234567890",
}: WhatsAppButtonProps) {
  const message = encodeURIComponent(
    `Hello Dental Equipments, I'm interested in ${productName}. Please provide more details about pricing and availability. Thank you.`
  );

  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#20bd5a] transition-all hover:scale-105 active:scale-95"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium hidden sm:inline">
        Ask via WhatsApp
      </span>
    </a>
  );
}
